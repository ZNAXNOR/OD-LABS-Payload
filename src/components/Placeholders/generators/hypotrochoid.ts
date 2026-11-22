import { createPRNG } from './prng'

export interface GuillochePath {
  d: string
  strokeWidth: number
  strokeClass: string
  fillClass?: string
  dashArray?: string
}

/**
 * Mathematical Hypotrochoid & Guilloche Rosette Generator
 * Parametric equations creating intricate geometric banknote and lotus curve art.
 */
export function generateGuilloche(
  width: number,
  height: number,
  seed = 55,
): GuillochePath[] {
  const prng = createPRNG(seed)
  const paths: GuillochePath[] = []
  const cx = width / 2
  const cy = height / 2

  const configs = [
    { R: 110, r: 42 + Math.floor(prng() * 4), d: 65, steps: 360, stroke: 'stroke-zinc-800', width: 0.8 },
    { R: 100, r: 35 + Math.floor(prng() * 3), d: 50, steps: 420, stroke: 'stroke-zinc-700/80', width: 1 },
    { R: 85, r: 25 + Math.floor(prng() * 3), d: 45, steps: 300, stroke: 'stroke-red-500/80', width: 1.2 },
  ]

  configs.forEach((cfg) => {
    let dStr = ''
    const { R, r, d, steps, stroke, width: sw } = cfg
    const maxT = Math.PI * 12

    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * maxT
      const k = (R - r) / r
      const x = cx + (R - r) * Math.cos(t) + d * Math.cos(k * t)
      const y = cy + (R - r) * Math.sin(t) - d * Math.sin(k * t)

      if (i === 0) {
        dStr += `M ${x.toFixed(2)} ${y.toFixed(2)} `
      } else {
        dStr += `L ${x.toFixed(2)} ${y.toFixed(2)} `
      }
    }

    paths.push({
      d: dStr,
      strokeWidth: sw,
      strokeClass: stroke,
    })
  })

  return paths
}
