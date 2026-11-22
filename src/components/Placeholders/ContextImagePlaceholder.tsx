import React from 'react'
import { cn } from '@/utilities/ui'

export interface ContextImagePlaceholderProps {
  title: string
  className?: string
  eyebrow?: string
}

export const ContextImagePlaceholder: React.FC<ContextImagePlaceholderProps> = ({
  title,
  className,
  eyebrow = 'Preview / 00',
}) => {
  return (
    <div
      aria-label={`Generated preview placeholder for ${title}`}
      onDragStart={(event) => event.preventDefault()}
      className={cn(
        'relative flex aspect-[1200/630] max-h-72 w-full max-w-full select-none flex-col justify-between overflow-hidden border border-border-default bg-surface-inset p-4 sm:p-5',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 font-mono text-[9px] tracking-[0.2em] text-text-muted uppercase">
        <span>OD LABS</span>
        <span>{eyebrow}</span>
      </div>
      <div className="relative z-10">
        <div className="mb-2 h-px w-8 bg-odl" />
        <p className="line-clamp-4 font-mono text-base font-medium leading-snug tracking-tight text-text-primary sm:text-lg">
          {title}
        </p>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-6 size-40 rounded-full border border-border-default/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 -right-1 size-28 rounded-full border border-border-default/60"
      />
    </div>
  )
}
