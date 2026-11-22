import { createPRNG } from './prng'

export interface FlowPath {
  d: string
  strokeWidth: number
  strokeClass: string
  fillClass?: string
  dashArray?: string
}

/**
 * Zen Wind Flow Field Streamlines
 * Integrates mathematical vector field flow lines based on trigonometric potential fields.
 */
export function generateFlowField(
  width: number,
  height: number,
  seed = 99,
): FlowPath[] {
  const prng = createPRNG(seed)
  const paths: FlowPath[] = []

  const streamCount = 28
  const steps = 40
  const stepSize = 8

  for (let s = 0; s < streamCount; s++) {
    let px = prng() * width
    let py = prng() * height
    let linePath = `M ${px.toFixed(1)} ${py.toFixed(1)} `

    for (let step = 0; step < steps; step++) {
      // Angle from trigonometric potential function
      const angle =
        Math.sin(px * 0.008) * Math.cos(py * 0.008) * Math.PI * 2 +
        Math.PI * 0.25

      px += Math.cos(angle) * stepSize
      py += Math.sin(angle) * stepSize

      if (px < 0 || px > width || py < 0 || py > height) break
      linePath += `L ${px.toFixed(1)} ${py.toFixed(1)} `
    }

    const isAccent = s % 6 === 0
    paths.push({
      d: linePath,
      strokeWidth: isAccent ? 1.5 : 0.75,
      strokeClass: isAccent ? 'stroke-red-500/80' : 'stroke-zinc-700/60',
      dashArray: s % 4 === 0 ? '4 4' : undefined,
    })
  }

  return paths
}
