import { createPRNG } from './prng'

export interface ShanShuiPath {
  d: string
  strokeWidth: number
  strokeClass: string
  fillClass?: string
  dashArray?: string
}

/**
 * Chinese Landscape Mountain Scroll Generator (Shan Shui)
 * Inspired by Lingdong Huang's {Shan, Shui}* algorithm.
 * Uses harmonic Fourier/cosine series combined with vertical cun (皴) texture hatching.
 */
export function generateShanShui(
  width: number,
  height: number,
  seed = 108,
): { paths: ShanShuiPath[]; sun?: { cx: number; cy: number; r: number } } {
  const prng = createPRNG(seed)
  const paths: ShanShuiPath[] = []

  const layers = [
    { baseY: height * 0.45, amp: 40, octaves: 4, stroke: 'stroke-zinc-800/60', fill: 'fill-zinc-950/60', width: 1 },
    { baseY: height * 0.62, amp: 65, octaves: 5, stroke: 'stroke-zinc-700/80', fill: 'fill-zinc-900/60', width: 1.2 },
    { baseY: height * 0.82, amp: 85, octaves: 6, stroke: 'stroke-zinc-600', fill: 'fill-zinc-900/90', width: 1.5, isAccent: true },
  ]

  layers.forEach((layer, layerIndex) => {
    const steps = 60
    const stepX = width / steps
    const heights: number[] = []

    // Build mountain profile via multi-octave harmonic cosine synthesis
    for (let i = 0; i <= steps; i++) {
      const x = i * stepX
      let y = layer.baseY

      for (let o = 1; o <= layer.octaves; o++) {
        const freq = (0.008 * o) + (prng() * 0.002)
        const phase = layerIndex * 1.5 + o
        y -= (layer.amp / Math.pow(o, 0.75)) * Math.abs(Math.cos(x * freq + phase))
      }

      heights.push(Math.max(30, y))
    }

    // Build outline polygon
    let polyPath = `M 0 ${height} L 0 ${heights[0].toFixed(1)} `
    for (let i = 1; i <= steps; i++) {
      const x = i * stepX
      polyPath += `L ${x.toFixed(1)} ${heights[i].toFixed(1)} `
    }
    polyPath += `L ${width} ${height} Z`

    paths.push({
      d: polyPath,
      strokeWidth: layer.width,
      strokeClass: layer.stroke,
      fillClass: layer.fill,
    })

    // Add vertical Chinese ink "cun" (皴) texture strokes along the slopes
    const hatchCount = 18 + layerIndex * 8
    for (let h = 0; h < hatchCount; h++) {
      const idx = Math.floor(prng() * (steps - 2)) + 1
      const hx = idx * stepX + (prng() - 0.5) * 8
      const topY = heights[idx] + 8 + prng() * 12
      const strokeLen = 12 + prng() * 24
      const bottomY = Math.min(height - 10, topY + strokeLen)

      paths.push({
        d: `M ${hx.toFixed(1)} ${topY.toFixed(1)} L ${(hx + (prng() - 0.5) * 4).toFixed(1)} ${bottomY.toFixed(1)}`,
        strokeWidth: 0.8,
        strokeClass: layer.isAccent ? 'stroke-red-500/50' : 'stroke-zinc-700/50',
      })
    }
  })

  // Distant minimalist ink sun / disc
  const sun = {
    cx: width * 0.76,
    cy: height * 0.22,
    r: 16,
  }

  return { paths, sun }
}
