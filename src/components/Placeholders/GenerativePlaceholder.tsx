import React, { useMemo } from 'react'
import { cn } from '@/utilities/ui'
import { hashStringToSeed } from './generators/prng'
import { generateJapaneseClouds } from './generators/japaneseCloud'
import { generateShanShui } from './generators/shanShui'
import { generateSeigaihaWaves } from './generators/seigaihaWave'
import { generateFlowField } from './generators/flowField'
import { generateGuilloche } from './generators/hypotrochoid'
import { generateCyberGrid } from './generators/cyberGrid'

export type GenerativeVariant =
  | 'japanese-cloud'
  | 'shan-shui'
  | 'seigaiha-wave'
  | 'flow-field'
  | 'harmonic-guilloche'
  | 'matrix-grid'
  | 'overview'

export interface GenerativePlaceholderProps {
  variant?: GenerativeVariant
  label?: string
  seed?: number | string
  className?: string
  compact?: boolean
}

export interface GeneratorMetadata {
  algorithm: string
  creator: string
  license?: string
  tradition?: string
  title: string
  description: string
}

export const GENERATOR_META: Record<GenerativeVariant, GeneratorMetadata> = {
  'japanese-cloud': {
    algorithm: 'KUMO // PROCEDURAL',
    creator: 'EDO UKIYO-E ARCHIVE',
    tradition: 'Edo Period Kumogata',
    title: 'Japanese Kumogata Clouds',
    description:
      'Traditional Japanese cloud forms generated procedurally using chained cubic Bézier curves and logarithmic spiral trailing flourishes.',
  },
  'shan-shui': {
    algorithm: 'SHAN-SHUI // HARMONIC',
    creator: 'LINGDONG HUANG',
    license: 'CC-BY',
    tradition: 'Chinese Landscape Mountain Ink',
    title: 'Shan Shui Mountain Ranges',
    description:
      'Harmonic mountain range synthesis inspired by Lingdong Huang’s {Shan, Shui}* algorithm, combining multi-octave cosine Fourier series with vertical cun ink texture hatching.',
  },
  'seigaiha-wave': {
    algorithm: 'SEIGAIHA // TROCHOID',
    creator: 'EDO ARCHIVE & TROCHOID MATH',
    tradition: 'Traditional Seigaiha Geometry',
    title: 'Seigaiha & Trochoid Ocean Waves',
    description:
      'Oceanic wave formations combining traditional Edo concentric Seigaiha wave arcs with dynamic parametric trochoid cycloid curling crests.',
  },
  'flow-field': {
    algorithm: 'FLOW // VECTOR-FIELD',
    creator: 'POTENTIAL FIELD MATH',
    tradition: 'Differential Vector Calculus',
    title: 'Trigonometric Potential Flow Streamlines',
    description:
      'Zen wind streamline simulations integrated across a continuous trigonometric vector potential field.',
  },
  'harmonic-guilloche': {
    algorithm: 'GUILLOCHE // LOTUS',
    creator: 'BANKNOTE ENGINE MATH',
    tradition: 'Geometric Lathe Mechanics',
    title: 'Parametric Hypotrochoid Guilloche',
    description:
      'Complex geometric security rosette curves generated via parametric hypotrochoid equations simulating banknote lathe engraving engines.',
  },
  'matrix-grid': {
    algorithm: 'MATRIX // HUD-SYS',
    creator: 'OD LABS SYSTEMS',
    tradition: 'Computational Architecture',
    title: 'Cartesian Coordinate Telemetry Grid',
    description:
      'Cartesian dot matrix grid representing spatial coordinates and architectural telemetry.',
  },
  'overview': {
    algorithm: 'OD LABS // CAPABILITIES',
    creator: 'OD LABS PRACTICE',
    tradition: 'Engineering & Design System',
    title: 'Specialized Capabilities Overview',
    description:
      'Editorial practice overview canvas representing engineering, design, and systems architecture.',
  },
}

export const GENERATIVE_VARIANTS: GenerativeVariant[] = [
  'japanese-cloud',
  'shan-shui',
  'seigaiha-wave',
  'flow-field',
  'harmonic-guilloche',
  'matrix-grid',
]

const ANIMATION_STYLES = `
  @keyframes odlKumoFloat {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-4px); }
  }
  @keyframes odlKumoStream {
    0% { stroke-dashoffset: 0; }
    100% { stroke-dashoffset: -48; }
  }
  @keyframes odlSunPulse {
    0%, 100% { transform: scale(1); opacity: 0.85; }
    50% { transform: scale(1.08); opacity: 1; }
  }
  @keyframes odlMistBreath {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-2.5px); }
  }
  @keyframes odlWaveRoll {
    0%, 100% { transform: translateX(0px) scaleY(1); }
    50% { transform: translateX(3px) scaleY(1.02); }
  }
  @keyframes odlFanBreathe {
    0%, 100% { opacity: 0.7; }
    50% { opacity: 1; }
  }
  @keyframes odlStreamFlow {
    0% { stroke-dashoffset: 0; }
    100% { stroke-dashoffset: -36; }
  }
  @keyframes odlGuillocheRotate {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  @keyframes odlGuillocheRotateRev {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(-360deg); }
  }
  @keyframes odlMatrixPulse {
    0%, 100% { opacity: 0.35; }
    50% { opacity: 0.9; }
  }
  @keyframes odlRadarSweep {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(200%); }
  }

  .odl-anim-kumo-float {
    animation: odlKumoFloat 5s ease-in-out infinite;
    transform-box: fill-box;
    transform-origin: center;
  }
  .odl-anim-kumo-stream {
    animation: odlKumoStream 8s linear infinite;
  }
  .odl-anim-sun {
    animation: odlSunPulse 4.5s ease-in-out infinite;
    transform-box: fill-box;
    transform-origin: center;
  }
  .odl-anim-mountain-layer {
    animation: odlMistBreath 6s ease-in-out infinite;
    transform-box: fill-box;
    transform-origin: bottom center;
  }
  .odl-anim-wave-crest {
    animation: odlWaveRoll 4.5s ease-in-out infinite;
    transform-box: fill-box;
    transform-origin: bottom center;
  }
  .odl-anim-fan {
    animation: odlFanBreathe 3.5s ease-in-out infinite;
  }
  .odl-anim-flow-stream {
    stroke-dasharray: 12 6;
    animation: odlStreamFlow 3.5s linear infinite;
  }
  .odl-anim-guilloche {
    animation: odlGuillocheRotate 50s linear infinite;
    transform-box: fill-box;
    transform-origin: center;
  }
  .odl-anim-guilloche-rev {
    animation: odlGuillocheRotateRev 40s linear infinite;
    transform-box: fill-box;
    transform-origin: center;
  }
  .odl-anim-matrix-dot {
    animation: odlMatrixPulse 3s ease-in-out infinite;
  }
  .odl-anim-radar {
    animation: odlRadarSweep 4s linear infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .odl-anim-kumo-float,
    .odl-anim-kumo-stream,
    .odl-anim-sun,
    .odl-anim-mountain-layer,
    .odl-anim-wave-crest,
    .odl-anim-fan,
    .odl-anim-flow-stream,
    .odl-anim-guilloche,
    .odl-anim-guilloche-rev,
    .odl-anim-matrix-dot,
    .odl-anim-radar {
      animation: none !important;
    }
  }
`

export const GenerativePlaceholder: React.FC<GenerativePlaceholderProps> = ({
  variant = 'japanese-cloud',
  label,
  seed = 42,
  className,
  compact: _compact = false,
}) => {
  const numericSeed = typeof seed === 'string' ? hashStringToSeed(seed) : seed
  const meta = GENERATOR_META[variant] ?? GENERATOR_META['japanese-cloud']

  // Dimensions for SVG viewBox
  const viewBoxWidth = 320
  const viewBoxHeight = 360

  // Compute procedural drawing data based on variant
  const drawingData = useMemo(() => {
    switch (variant) {
      case 'japanese-cloud':
        return {
          type: 'clouds',
          code: meta.algorithm,
          paths: generateJapaneseClouds(viewBoxWidth, viewBoxHeight, numericSeed),
        }

      case 'shan-shui': {
        const { paths, sun } = generateShanShui(viewBoxWidth, viewBoxHeight, numericSeed)
        return {
          type: 'mountain',
          code: meta.algorithm,
          paths,
          sun,
        }
      }

      case 'seigaiha-wave':
        return {
          type: 'wave',
          code: meta.algorithm,
          paths: generateSeigaihaWaves(viewBoxWidth, viewBoxHeight, numericSeed),
        }

      case 'flow-field':
        return {
          type: 'flow',
          code: meta.algorithm,
          paths: generateFlowField(viewBoxWidth, viewBoxHeight, numericSeed),
        }

      case 'harmonic-guilloche':
        return {
          type: 'guilloche',
          code: meta.algorithm,
          paths: generateGuilloche(viewBoxWidth, viewBoxHeight, numericSeed),
        }

      case 'matrix-grid':
      default:
        return {
          type: 'grid',
          code: meta.algorithm,
          grid: generateCyberGrid(viewBoxWidth, viewBoxHeight),
        }
    }
  }, [variant, numericSeed, meta.algorithm])

  if (variant === 'overview') {
    return (
      <div
        role="img"
        aria-label={`${meta.title}: ${meta.description}`}
        className={cn(
          'relative flex h-full w-full flex-col justify-between overflow-hidden bg-zinc-950 p-6 font-mono text-zinc-400 select-none dark:bg-zinc-950',
          className,
        )}
      >
        <style>{ANIMATION_STYLES}</style>

        {/* Background Grid Pattern */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <title>{meta.title}</title>
          <desc>{meta.description}</desc>
          <defs>
            <pattern id="overview-grid-gen" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#overview-grid-gen)" />
        </svg>

        {/* Subtle Horizontal Radar Sweep Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent odl-anim-radar"
        />

        {/* Top Header */}
        <div className="relative z-10 flex items-center justify-between text-[10px] tracking-widest text-zinc-400">
          <span className="flex items-center gap-1.5">
            <span className="size-2 bg-red-500" />
            <span className="text-zinc-200 font-semibold">{meta.algorithm}</span>
          </span>
          <span className="text-zinc-400">EST. 2026</span>
        </div>

        {/* Center Emblem */}
        <div className="relative z-10 my-auto text-center space-y-3">
          <div className="mx-auto flex size-16 items-center justify-center border border-zinc-700/80 bg-zinc-900/90 text-zinc-200 shadow-[0_0_20px_-5px_rgba(239,68,68,0.2)]">
            <span className="text-lg font-bold tracking-tight text-red-500">&#123;OD&#125;</span>
          </div>
          <div>
            <div className="text-xs font-semibold tracking-wider text-zinc-200 uppercase">
              Specialized Practice
            </div>
            <div className="text-[10px] tracking-widest text-zinc-400 uppercase mt-0.5">
              Engineering &bull; Design &bull; Architecture
            </div>
          </div>
        </div>

        {/* Bottom Status & Attribution */}
        <div className="relative z-10 flex items-center justify-between text-[9px] tracking-wider text-zinc-400">
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>READY</span>
          </span>
          <span className="text-zinc-400 tracking-widest">[ HOVER DOMAIN TO INSPECT ]</span>
        </div>
      </div>
    )
  }

  const accessibleAlt = label
    ? `${label} - ${meta.title} (${meta.algorithm}). ${meta.description} Algorithmic origin: ${meta.creator}.`
    : `${meta.title} (${meta.algorithm}). ${meta.description} Algorithmic origin: ${meta.creator}.`

  return (
    <div
      role="img"
      aria-label={accessibleAlt}
      className={cn(
        'relative flex h-full w-full flex-col justify-between overflow-hidden bg-zinc-950 p-6 font-mono text-zinc-400 select-none dark:bg-zinc-950',
        className,
      )}
    >
      <style>{ANIMATION_STYLES}</style>

      {/* Background procedural SVG */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <title>{label ? `${label} - ${meta.title}` : meta.title}</title>
        <desc>{meta.description}</desc>

        {/* Render paths if available */}
        {'paths' in drawingData &&
          drawingData.paths?.map((p, idx) => {
            let animClass = ''
            let animStyle: React.CSSProperties | undefined = undefined

            if (variant === 'japanese-cloud') {
              if (p.dashArray === '8 4') {
                animClass = 'odl-anim-kumo-stream'
              } else {
                animClass = 'odl-anim-kumo-float'
                animStyle = { animationDelay: `${(idx * 0.4).toFixed(2)}s` }
              }
            } else if (variant === 'shan-shui') {
              animClass = 'odl-anim-mountain-layer'
              animStyle = { animationDelay: `${(idx * 0.08).toFixed(2)}s` }
            } else if (variant === 'seigaiha-wave') {
              if (p.fillClass) {
                animClass = 'odl-anim-wave-crest'
              } else {
                animClass = 'odl-anim-fan'
                animStyle = { animationDelay: `${((idx % 6) * 0.35).toFixed(2)}s` }
              }
            } else if (variant === 'flow-field') {
              animClass = 'odl-anim-flow-stream'
              animStyle = { animationDelay: `${((idx % 7) * 0.25).toFixed(2)}s` }
            } else if (variant === 'harmonic-guilloche') {
              animClass = idx % 2 === 0 ? 'odl-anim-guilloche' : 'odl-anim-guilloche-rev'
              animStyle = { animationDuration: `${45 + idx * 15}s` }
            }

            return (
              <path
                key={idx}
                d={p.d}
                strokeWidth={p.strokeWidth}
                className={cn(p.strokeClass, p.fillClass, animClass)}
                strokeDasharray={p.dashArray}
                style={animStyle}
              />
            )
          })}

        {/* Render Sun for Shan Shui */}
        {'sun' in drawingData && drawingData.sun && (
          <circle
            cx={drawingData.sun.cx}
            cy={drawingData.sun.cy}
            r={drawingData.sun.r}
            className="fill-red-500/80 odl-anim-sun"
          />
        )}

        {/* Render Matrix Dots if grid */}
        {'grid' in drawingData &&
          drawingData.grid &&
          drawingData.grid.dots.map((d, idx) => (
            <circle
              key={idx}
              cx={d.cx}
              cy={d.cy}
              r={1.5}
              className="fill-zinc-800 odl-anim-matrix-dot"
              style={{ animationDelay: `${(((d.cx + d.cy) % 96) * 0.035).toFixed(2)}s` }}
            />
          ))}
      </svg>

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between text-[10px] tracking-widest text-zinc-400">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-red-500 animate-pulse" />
          <span>{meta.algorithm}</span>
        </span>
        <span className="text-zinc-400 font-mono">#{String(numericSeed % 1000).padStart(3, '0')}</span>
      </div>

      {/* Center Label Badge */}
      {label && (
        <div className="relative z-10 my-auto text-center pointer-events-none">
          <div className="inline-block border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-zinc-200 uppercase backdrop-blur-sm shadow-lg">
            {label}
          </div>
        </div>
      )}

      {/* Bottom Technical & Creator Specs */}
      <div className="relative z-10 flex items-center justify-between text-[9px] tracking-wider text-zinc-400">
        <span className="truncate pr-2 uppercase">
          BY <span className="text-zinc-300 font-semibold">{meta.creator}</span>
        </span>
        <span className="shrink-0 text-red-500 font-mono font-medium">[OD // GEN]</span>
      </div>
    </div>
  )
}
