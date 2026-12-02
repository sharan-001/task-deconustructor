const corners = [[94, -180], [27, -54], [129, -59], [-91, 179], [-19, 47], [-124, 52]]

function roundedOutline(points) {
  return points.flatMap(([x, y], index) => {
    const before = points.at(index - 1)
    const after = points[(index + 1) % points.length]
    const start = [x + (before[0] - x) * 0.17, y + (before[1] - y) * 0.17]
    const end = [x + (after[0] - x) * 0.17, y + (after[1] - y) * 0.17]

    return Array.from({ length: 9 }, (_, step) => {
      const progress = step / 8
      const remaining = 1 - progress
      return [
        remaining ** 2 * start[0] + 2 * remaining * progress * x + progress ** 2 * end[0],
        remaining ** 2 * start[1] + 2 * remaining * progress * y + progress ** 2 * end[1],
      ]
    })
  })
}

const outline = roundedOutline(corners)
const layers = [
  { scale: 0.93, depth: -41, color: [150, 68, 25] },
  { scale: 0.98, depth: -36, color: [193, 86, 26] },
  { scale: 1, depth: -25, color: [232, 113, 37] },
  { scale: 1, depth: 15, color: [251, 143, 55] },
  { scale: 0.986, depth: 26, color: [248, 179, 112] },
  { scale: 0.953, depth: 34, color: [255, 215, 165] },
  { scale: 0.91, depth: 38, color: [255, 234, 204] },
]

const rings = layers.map(({ scale, depth }) => outline.map(([x, y]) => [x * scale, y * scale, depth]))

function trace(context, points) {
  context.beginPath()
  context.moveTo(points[0].x, points[0].y)
  for (const point of points.slice(1)) context.lineTo(point.x, point.y)
  context.closePath()
}

export function paintBolt(context, width, height, pointer) {
  const scale = Math.min(width / 355, height / (width < 340 ? 435 : 395))
  const pitch = 0.23 - 0.31 * pointer.y
  const yaw = -0.47 + 0.55 * pointer.x
  const roll = -0.13 + 0.10 * pointer.x
  const sinX = Math.sin(pitch), cosX = Math.cos(pitch)
  const sinY = Math.sin(yaw), cosY = Math.cos(yaw)
  const sinZ = Math.sin(roll), cosZ = Math.cos(roll)

  const rotate = ([x, y, z]) => {
    const horizontal = x * cosY + z * sinY
    const depth = z * cosY - x * sinY
    const vertical = y * cosX - depth * sinX
    return [horizontal * cosZ - vertical * sinZ, horizontal * sinZ + vertical * cosZ, y * sinX + depth * cosX]
  }

  const project = ([x, y, z]) => {
    const perspective = 850 / (850 - z) * scale
    return {
      x: width * 0.51 + pointer.x * 12 + x * perspective,
      y: height * 0.47 + pointer.y * 9 + y * perspective,
      depth: z,
    }
  }

  const rotated = rings.map((ring) => ring.map(rotate))
  const projected = rotated.map((ring) => ring.map(project))
  const faces = []

  for (let layer = 1; layer < rings.length; layer++) {
    for (let index = 0; index < outline.length; index++) {
      const next = (index + 1) % outline.length
      const points = [projected[layer - 1][index], projected[layer - 1][next], projected[layer][next], projected[layer][index]]
      const area = points.reduce((sum, point, position) => {
        const following = points[(position + 1) % points.length]
        return sum + point.x * following.y - following.x * point.y
      }, 0)
      if (area <= 0) continue

      const origin = rotated[layer - 1][index]
      const edge = rotated[layer - 1][next].map((coordinate, axis) => coordinate - origin[axis])
      const rib = rotated[layer][index].map((coordinate, axis) => coordinate - origin[axis])
      const normal = [edge[1] * rib[2] - edge[2] * rib[1], edge[2] * rib[0] - edge[0] * rib[2], edge[0] * rib[1] - edge[1] * rib[0]]
      const light = Math.max(0, (-normal[0] * 0.42 - normal[1] * 0.55 + normal[2] * 0.72) / Math.hypot(...normal))
      const color = layers[layer].color.map((channel) => Math.round(channel * (0.66 + 0.34 * light)))
      faces.push({ points, color: `rgb(${color.join(' ')})`, depth: points.reduce((sum, point) => sum + point.depth, 0) / 4 })
    }
  }

  context.clearRect(0, 0, width, height)
  context.lineJoin = 'round'
  context.lineWidth = 0.7

  for (const { points, color } of faces.sort((first, second) => first.depth - second.depth)) {
    trace(context, points)
    context.fillStyle = color
    context.strokeStyle = color
    context.fill()
    context.stroke()
  }

  const faceLight = context.createLinearGradient(width * 0.28, height * 0.13, width * 0.66, height * 0.88)
  faceLight.addColorStop(0, '#fffdf4')
  faceLight.addColorStop(0.47, '#fff1d8')
  faceLight.addColorStop(1, '#f4c78a')
  trace(context, projected.at(-1))
  context.fillStyle = faceLight
  context.strokeStyle = '#ffefcf'
  context.lineWidth = 1.25
  context.fill()
  context.stroke()
}
