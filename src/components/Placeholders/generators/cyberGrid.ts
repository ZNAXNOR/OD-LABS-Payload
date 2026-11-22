export interface GridMarker {
  x: number
  y: number
  label: string
}

export function generateCyberGrid(width: number, height: number) {
  const step = 32
  const cols = Math.floor(width / step)
  const rows = Math.floor(height / step)
  const dots: { cx: number; cy: number }[] = []

  for (let c = 1; c < cols; c++) {
    for (let r = 1; r < rows; r++) {
      dots.push({ cx: c * step, cy: r * step })
    }
  }

  return { dots, cols, rows, step }
}
