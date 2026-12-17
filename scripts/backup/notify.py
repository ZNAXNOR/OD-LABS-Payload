#!/usr/bin/env python3
"""Send GitHub Actions backup/restore status alerts (pass, warning, fail) through Resend."""
import html
import json
import os
import sys
import urllib.error
import urllib.request


def read_lines(path, max_lines=100):
    if not path or not os.path.isfile(path):
        return []
    with open(path, "r", encoding="utf-8", errors="replace") as fh:
        lines = [line.rstrip("\n") for line in fh if line.strip()]
    return lines[:max_lines]


def read_json(path):
    if not path or not os.path.isfile(path):
        return {}
    try:
        with open(path, "r", encoding="utf-8", errors="replace") as fh:
            data = json.load(fh)
            return data if isinstance(data, dict) else {}
    except (OSError, json.JSONDecodeError):
        return {}


def read_jsonl(path, max_items=20):
    if not path or not os.path.isfile(path):
        return []
    items = []
    with open(path, "r", encoding="utf-8", errors="replace") as fh:
        for line in fh:
            line = line.strip()
            if not line:
                continue
            try:
                obj = json.loads(line)
                if isinstance(obj, dict):
                    items.append(obj)
            except json.JSONDecodeError:
                continue
            if len(items) >= max_items:
                break
    return items


def build_email(status, meta, failed_steps, warnings, attempts, summary_info):
    has_warnings = len(warnings) > 0
    if status != "success":
        badge_label = "FAILED"
        badge_bg = "#DC2626"
        accent_bg = "#FEF2F2"
        accent_border = "#FCA5A5"
        subject = f"[OD LABS] FAILED: {meta['workflow']} (run #{meta['run_number']})"
    elif has_warnings:
        badge_label = "PASSED WITH WARNINGS"
        badge_bg = "#D97706"
        accent_bg = "#FFFBEB"
        accent_border = "#FCD34D"
        subject = f"[OD LABS] WARNING: {meta['workflow']} passed with warnings (run #{meta['run_number']})"
    else:
        badge_label = "PASSED"
        badge_bg = "#059669"
        accent_bg = "#ECFDF5"
        accent_border = "#6EE7B7"
        subject = f"[OD LABS] PASSED: {meta['workflow']} (run #{meta['run_number']})"

    # Plain-text body
    text_parts = [
        f"Status: {badge_label}",
        f"Workflow: {meta['workflow']}",
        f"Repository: {meta['repository']}",
        f"Branch: {meta['branch']}",
        f"Run: #{meta['run_number']} (ID {meta['run_id']})",
        f"Commit: {meta['sha']}",
        f"Logs: {meta['run_url']}",
    ]

    if summary_info:
        text_parts.append("\n--- Summary ---")
        for key, value in summary_info.items():
            if value:
                text_parts.append(f"{key}: {value}")

    if failed_steps:
        text_parts.append("\n--- Failed Step(s) ---")
        text_parts.append(", ".join(failed_steps))

    if warnings:
        text_parts.append("\n--- Critical Warnings ---")
        for item in warnings:
            text_parts.append(f"- {item}")

    if attempts:
        text_parts.append("\n--- Attempt / Error Details ---")
        for idx, item in enumerate(attempts, 1):
            target = item.get("target") or item.get("step") or f"Attempt {idx}"
            stage = item.get("stage", "unknown")
            outcome = item.get("outcome", "failed")
            text_parts.append(f"[{idx}] {target} | stage={stage} | outcome={outcome}")
            if item.get("error"):
                text_parts.append(item["error"])

    text_body = "\n".join(text_parts) + "\n"

    # HTML body
    def esc(val):
        return html.escape(str(val))

    summary_rows = "".join(
        f"<tr><td style='padding:6px 10px;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:600;width:180px;'>{esc(k)}</td>"
        f"<td style='padding:6px 10px;border-bottom:1px solid #E5E7EB;color:#111827;'>{esc(v)}</td></tr>"
        for k, v in summary_info.items()
        if v
    )

    warnings_html = ""
    if warnings:
        items = "".join(f"<li style='margin:4px 0;'>{esc(w)}</li>" for w in warnings)
        warnings_html = (
            "<div style='margin-top:16px;padding:12px 14px;background:#FFFBEB;border:1px solid #FCD34D;border-radius:6px;'>"
            "<div style='font-weight:700;color:#92400E;margin-bottom:6px;'>Critical Warnings</div>"
            f"<ul style='margin:0;padding-left:18px;color:#78350F;'>{items}</ul>"
            "</div>"
        )

    attempts_html = ""
    if attempts:
        cards = []
        for idx, item in enumerate(attempts, 1):
            target = esc(item.get("target") or item.get("step") or f"Attempt {idx}")
            stage = esc(item.get("stage", "unknown"))
            outcome = esc(item.get("outcome", "failed"))
            err = item.get("error", "")
            err_block = (
                f"<pre style='margin:8px 0 0;padding:10px;background:#111827;color:#F9FAFB;border-radius:4px;"
                f"font-size:12px;line-height:1.45;white-space:pre-wrap;word-break:break-word;'>{esc(err)}</pre>"
                if err
                else ""
            )
            cards.append(
                "<div style='margin-top:10px;padding:10px 12px;background:#F9FAFB;border:1px solid #E5E7EB;border-radius:6px;'>"
                f"<div style='font-weight:600;color:#111827;'>#{idx}: {target} "
                f"<span style='color:#6B7280;font-weight:400;'>(stage: {stage}, outcome: {outcome})</span></div>"
                f"{err_block}</div>"
            )
        attempts_html = (
            "<div style='margin-top:16px;'>"
            "<div style='font-weight:700;color:#111827;margin-bottom:6px;'>Detailed Execution &amp; Error Log</div>"
            + "".join(cards)
            + "</div>"
        )

    failed_html = ""
    if failed_steps:
        failed_html = (
            "<div style='margin-top:14px;padding:10px 12px;background:#FEF2F2;border:1px solid #FCA5A5;border-radius:6px;color:#991B1B;'>"
            f"<strong>Failed Step(s):</strong> {esc(', '.join(failed_steps))}"
            "</div>"
        )

    copy_prompt_html = ""
    if status != "success" or warnings or any(item.get("error") for item in attempts):
        prompt_lines = [
            f"Workflow: {meta['workflow']} ({badge_label})",
            f"Branch: {meta['branch']} | Run: #{meta['run_number']} ({meta['run_url']})",
            f"Commit: {meta['sha']}",
        ]
        if failed_steps:
            prompt_lines.append(f"Failed Step(s): {', '.join(failed_steps)}")
        if warnings:
            prompt_lines.append("Warnings:")
            prompt_lines.extend(f"- {w}" for w in warnings)
        for idx, item in enumerate(attempts, 1):
            if item.get("error"):
                prompt_lines.append(
                    f"[{idx}] {item.get('target', 'unknown')} (stage: {item.get('stage', 'unknown')}):"
                )
                prompt_lines.append(item["error"])
        copy_prompt_html_body = "<br>".join(esc(line) for line in prompt_lines)
        copy_prompt_html = (
            "<details style='margin-top:18px;padding:10px 14px;background:#F9FAFB;border:1px solid #D1D5DB;border-radius:6px;'>"
            "<summary style='cursor:pointer;font-weight:700;color:#111827;font-size:13px;'>"
            "Plain-Text Error Prompt (click to expand &amp; copy)"
            "</summary>"
            "<div style='font-size:12px;color:#6B7280;margin:8px 0;'>"
            "Click or triple-click the box below and press Ctrl+C / Cmd+C to copy:"
            "</div>"
            "<div style='margin:0;padding:10px;background:#FFFFFF;color:#111827;border:1px solid #E5E7EB;border-radius:4px;"
            "font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:12px;line-height:1.45;"
            "word-break:break-word;user-select:all;-webkit-user-select:all;'>"
            f"{copy_prompt_html_body}</div>"
            "</details>"
        )

    html_body = f"""<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#F3F4F6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111827;">
    <div style="max-width:680px;margin:0 auto;background:#FFFFFF;border:1px solid #E5E7EB;border-radius:8px;overflow:hidden;">
      <div style="padding:16px 20px;background:{accent_bg};border-bottom:1px solid {accent_border};">
        <span style="display:inline-block;padding:4px 10px;border-radius:999px;background:{badge_bg};color:#FFFFFF;font-size:12px;font-weight:700;letter-spacing:0.04em;">
          {esc(badge_label)}
        </span>
        <h2 style="margin:10px 0 0;font-size:18px;color:#111827;">{esc(meta['workflow'])}</h2>
      </div>
      <div style="padding:20px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:6px 10px;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:600;width:180px;">Repository</td><td style="padding:6px 10px;border-bottom:1px solid #E5E7EB;">{esc(meta['repository'])}</td></tr>
          <tr><td style="padding:6px 10px;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:600;">Branch</td><td style="padding:6px 10px;border-bottom:1px solid #E5E7EB;">{esc(meta['branch'])}</td></tr>
          <tr><td style="padding:6px 10px;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:600;">Run</td><td style="padding:6px 10px;border-bottom:1px solid #E5E7EB;"><a href="{esc(meta['run_url'])}" style="color:#2563EB;text-decoration:none;">#{esc(meta['run_number'])} (ID {esc(meta['run_id'])})</a></td></tr>
          <tr><td style="padding:6px 10px;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:600;">Commit</td><td style="padding:6px 10px;border-bottom:1px solid #E5E7EB;font-family:monospace;font-size:13px;">{esc(meta['sha'])}</td></tr>
          {summary_rows}
        </table>
        {failed_html}
        {warnings_html}
        {attempts_html}
        {copy_prompt_html}
        <div style="margin-top:20px;">
          <a href="{esc(meta['run_url'])}" style="display:inline-block;padding:10px 16px;background:#111827;color:#FFFFFF;text-decoration:none;border-radius:6px;font-size:14px;font-weight:600;">
            Open Workflow Run Logs
          </a>
        </div>
      </div>
    </div>
  </body>
</html>"""

    return subject, text_body, html_body


def main():
    api_key = os.getenv("RESEND_API_KEY")
    sender = os.getenv("RESEND_FROM_EMAIL")
    recipients = [value.strip() for value in os.getenv("RESEND_TO_EMAIL", "").split(",") if value.strip()]
    missing = [
        name
        for name, value in (
            ("RESEND_API_KEY", api_key),
            ("RESEND_FROM_EMAIL", sender),
            ("RESEND_TO_EMAIL", recipients),
        )
        if not value
    ]
    if missing:
        print("::warning::Resend notification configuration is incomplete: " + ", ".join(missing))
        return 0

    meta = {
        "workflow": os.getenv("GITHUB_WORKFLOW", "GitHub Actions workflow"),
        "repository": os.getenv("GITHUB_REPOSITORY", "unknown repository"),
        "run_id": os.getenv("GITHUB_RUN_ID", ""),
        "run_number": os.getenv("GITHUB_RUN_NUMBER", ""),
        "sha": os.getenv("GITHUB_SHA", ""),
        "branch": os.getenv("GITHUB_REF_NAME", ""),
        "run_url": (
            f"{os.getenv('GITHUB_SERVER_URL', 'https://github.com')}/"
            f"{os.getenv('GITHUB_REPOSITORY', 'unknown repository')}/actions/runs/{os.getenv('GITHUB_RUN_ID', '')}"
        ),
    }

    failed_steps = []
    try:
        steps = json.loads(os.getenv("FAILED_STEPS", "{}"))
        failed_steps = [
            name.replace("_", " ")
            for name, details in steps.items()
            if isinstance(details, dict) and details.get("conclusion") == "failure"
        ]
    except (json.JSONDecodeError, TypeError):
        pass

    job_status = os.getenv("JOB_STATUS", "").lower()
    if not job_status:
        job_status = "failure" if failed_steps else "success"
    elif failed_steps:
        job_status = "failure"

    warnings = read_lines(os.getenv("CRITICAL_WARNINGS_FILE"))
    attempts = read_jsonl(os.getenv("ATTEMPTS_LOG_FILE"))
    summary_info = read_json(os.getenv("SUMMARY_INFO_FILE"))

    subject, text_body, html_body = build_email(
        job_status, meta, failed_steps, warnings, attempts, summary_info
    )

    payload = json.dumps({
        "from": sender,
        "to": recipients,
        "subject": subject,
        "text": text_body,
        "html": html_body,
    }).encode("utf-8")
    request = urllib.request.Request(
        "https://api.resend.com/emails",
        data=payload,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "od-labs-backup-alerts/2.0",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            response_body = response.read().decode("utf-8", errors="replace")
            print(f"Resend accepted status email (HTTP {response.status}).")
            if response_body:
                try:
                    message_id = json.loads(response_body).get("id")
                    if message_id:
                        print(f"Resend message ID: {message_id}")
                except json.JSONDecodeError:
                    pass
    except urllib.error.HTTPError as exc:
        print(f"::warning::Resend API returned HTTP {exc.code}: {exc.read().decode('utf-8', errors='replace')}")
    except (urllib.error.URLError, TimeoutError) as exc:
        print(f"::warning::Could not deliver Resend status email: {exc}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
