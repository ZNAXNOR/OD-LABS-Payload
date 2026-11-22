import { createPRNG } from './prng'

export interface WavePath {
  d: string
  strokeWidth: number
  strokeClass: string
  fillClass?: string
  dashArray?: string
}

/**
 * Japanese Wave Generator (Seigaiha & Trochoid Rolling Crests)
 * Combines traditional Edo geometric wave arcs with trochoid cycloid wave mechanics.
 */
export function generateSeigaihaWaves(
  width: number,
  height: number,
  seed = 77,
): WavePath[] {
  const prng = createPRNG(seed)
  const paths: WavePath[] = []

  // 1. Classical Seigaiha Concentric Fan Arcs
  const cols = 5
  const rows = 4
  const radius = width / (cols * 1.5)
  const rings = 4

  for (let r = 0; r < rows; r++) {
    const isOdd = r % 2 === 1
    const y = height * 0.15 + r * (radius * 0.7)

    for (let c = -1; c <= cols + 1; c++) {
      const x = (c + (isOdd ? 0.5 : 0)) * (radius * 1.6)

      // Draw concentric arcs
      for (let ring = 1; ring <= rings; ring++) {
        const currentR = (radius / rings) * ring

        const p1X = x - currentR
        const p1Y = y
        const p2X = x + currentR
        const p2Y = y

        const isOuter = ring === rings
        const arcPath = `M ${p1X.toFixed(1)} ${p1Y.toFixed(1)} A ${currentR.toFixed(1)} ${currentR.toFixed(1)} 0 0 1 ${p2X.toFixed(1)} ${p2Y.toFixed(1)}`

        paths.push({
          d: arcPath,
          strokeWidth: isOuter ? 1.2 : 0.75,
          strokeClass: isOuter && (c + r) % 3 === 0 ? 'stroke-red-500/70' : 'stroke-zinc-800/80',
        })
      }
    }
  }

  // 2. Dynamic Trochoid Cresting Wave Profile across the lower third
  const waveBaseY = height * 0.72
  const wavePoints = 50
  let crestPath = `M 0 ${height} `

  // Trochoid amplitude parameters (d > R produces iconic curling looping crests)
  const d = 34
  const stepTheta = (Math.PI * 4.5) / wavePoints

  for (let i = 0; i <= wavePoints; i++) {
    const theta = i * stepTheta
    const wx = (theta / (Math.PI * 4.5)) * width
    const wy = waveBaseY - (d * Math.cos(theta) - (prng() - 0.5) * 4)

    if (i === 0) {
      crestPath += `L ${wx.toFixed(1)} ${wy.toFixed(1)} `
    } else {
      crestPath += `L ${wx.toFixed(1)} ${wy.toFixed(1)} `
    }
  }

  crestPath += `L ${width} ${height} Z`

  paths.push({
    d: crestPath,
    strokeWidth: 1.5,
    strokeClass: 'stroke-red-500/90',
    fillClass: 'fill-zinc-900/60',
  })

  return paths
}
