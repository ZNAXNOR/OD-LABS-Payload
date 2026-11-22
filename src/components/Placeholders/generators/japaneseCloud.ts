import { createPRNG } from './prng'

export interface JapaneseCloudPath {
  d: string
  strokeWidth: number
  strokeClass: string
  fillClass?: string
  dashArray?: string
}

/**
 * Generate logarithmic spiral tail for Japanese clouds
 */
function generateSpiralPath(
  centerX: number,
  centerY: number,
  startRadius: number,
  turns: number,
  direction: 1 | -1 = 1,
): string {
  const steps = 30
  const maxAngle = turns * Math.PI * 2
  const b = Math.log(0.15) / maxAngle
  let path = ''

  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * maxAngle
    const r = startRadius * Math.exp(b * theta)
    const x = centerX + r * Math.cos(theta * direction)
    const y = centerY + r * Math.sin(theta * direction)

    if (i === 0) {
      path += `M ${x.toFixed(2)} ${y.toFixed(2)} `
    } else {
      path += `L ${x.toFixed(2)} ${y.toFixed(2)} `
    }
  }

  return path
}

/**
 * Generates traditional Japanese Kumogata cloud paths using chained geometric arcs
 * and parametric logarithmic spirals.
 */
export function generateJapaneseClouds(
  width: number,
  height: number,
  seed = 42,
): JapaneseCloudPath[] {
  const prng = createPRNG(seed)
  const paths: JapaneseCloudPath[] = []

  // Number of tiered cloud clusters
  const tiers = 3

  for (let t = 0; t < tiers; t++) {
    const baseY = height * 0.28 + t * (height * 0.24) + (prng() - 0.5) * 20
    const startX = width * 0.12 + (prng() - 0.5) * 30
    const endX = width * 0.88 + (prng() - 0.5) * 30
    const totalWidth = endX - startX

    const lobeCount = 4 + Math.floor(prng() * 3)
    const lobeWidth = totalWidth / lobeCount

    let cloudPath = `M ${startX.toFixed(1)} ${baseY.toFixed(1)} `

    // Upward scalloped cloud lobes using cubic Béziers
    let currentX = startX
    for (let i = 0; i < lobeCount; i++) {
      const nextX = currentX + lobeWidth
      const lobeHeight = (24 + prng() * 28) * (1 - Math.abs(i - lobeCount / 2) / (lobeCount / 1.5))
      const cp1X = currentX + lobeWidth * 0.25
      const cp1Y = baseY - lobeHeight * 1.15
      const cp2X = currentX + lobeWidth * 0.75
      const cp2Y = baseY - lobeHeight * 1.15

      cloudPath += `C ${cp1X.toFixed(1)} ${cp1Y.toFixed(1)}, ${cp2X.toFixed(1)} ${cp2Y.toFixed(1)}, ${nextX.toFixed(1)} ${baseY.toFixed(1)} `
      currentX = nextX
    }

    // Flat under-shelf with subtle undulation
    cloudPath += `L ${endX.toFixed(1)} ${(baseY + 14).toFixed(1)} `
    cloudPath += `C ${(endX - totalWidth * 0.5).toFixed(1)} ${(baseY + 18).toFixed(1)}, ${(startX + totalWidth * 0.3).toFixed(1)} ${(baseY + 12).toFixed(1)}, ${startX.toFixed(1)} ${baseY.toFixed(1)} Z`

    const isAccent = t === 1
    paths.push({
      d: cloudPath,
      strokeWidth: isAccent ? 1.5 : 1,
      strokeClass: isAccent ? 'stroke-red-500/80' : 'stroke-zinc-700/80',
      fillClass: 'fill-zinc-900/40',
      dashArray: t === 2 ? '3 3' : undefined,
    })

    // Add traditional spiral flourish on the outer trailing edge
    const spiralX = endX - 6
    const spiralY = baseY + 6
    const spiralPath = generateSpiralPath(spiralX, spiralY, 14, 1.25, -1)
    paths.push({
      d: spiralPath,
      strokeWidth: 1.2,
      strokeClass: isAccent ? 'stroke-red-500/90' : 'stroke-zinc-600',
    })
  }

  // Add decorative Japanese horizontal cloud bands (Kasumi streamers)
  for (let s = 0; s < 2; s++) {
    const streamY = height * 0.2 + s * (height * 0.5)
    const streamX = width * 0.08 + s * 40
    const streamLen = width * 0.45
    const streamerPath = `M ${streamX} ${streamY} Q ${streamX + streamLen * 0.5} ${streamY - 4}, ${streamX + streamLen} ${streamY}`

    paths.push({
      d: streamerPath,
      strokeWidth: 1,
      strokeClass: 'stroke-zinc-800',
      dashArray: '8 4',
    })
  }

  return paths
}
