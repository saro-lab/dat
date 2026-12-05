type Point = readonly [number, number]

const nodes = [
  { id: 'cms', desktop: [408, 111], mobile: [327, 142] },
  { id: 'user', desktop: [156, 260], mobile: [65, 35] },
  { id: 'gateway', desktop: [302, 260], mobile: [65, 111] },
  { id: 'auth', desktop: [595, 111], mobile: [188, 165] },
  { id: 'profile', desktop: [890, 117], mobile: [338, 225] },
  { id: 'orders', desktop: [729, 278], mobile: [127, 258] },
  { id: 'catalog', desktop: [973, 274], mobile: [301, 312] },
  { id: 'search', desktop: [565, 410], mobile: [62, 366] },
  { id: 'notify', desktop: [1050, 411], mobile: [210, 392] },
] as const

type NodeId = typeof nodes[number]['id']
type EdgeKind = 'cert' | 'api' | 'internal'
type Connection = readonly [NodeId, NodeId, EdgeKind, number, number]

const connections: Connection[] = [
  ['user', 'gateway', 'api', 0, 0],
  ['gateway', 'auth', 'api', -16, -12],
  ['gateway', 'profile', 'api', 2, 91],
  ['gateway', 'orders', 'api', 25, 15],
  ['gateway', 'catalog', 'api', -97, 175],
  ['gateway', 'search', 'api', 13, 25],
  ['cms', 'auth', 'cert', -24, 5],
  ['cms', 'profile', 'cert', -112, -23],
  ['cms', 'orders', 'cert', 38, 12],
  ['cms', 'catalog', 'cert', 30, 86],
  ['auth', 'profile', 'internal', -16, -12],
  ['orders', 'catalog', 'internal', 16, -15],
  ['orders', 'notify', 'internal', 77, 24],
  ['search', 'catalog', 'internal', 22, 24],
  ['catalog', 'notify', 'internal', -18, -17],
]

function outline([x, y]: Point, [cx, cy]: Point, width: number, height: number) {
  const dx = cx - x
  const dy = cy - y
  const ratio = 1 / Math.max(Math.abs(dx) / (width / 2 + 2), Math.abs(dy) / (height / 2 + 2))
  return [x + dx * ratio, y + dy * ratio]
}

export function serviceNetworkLayout(compact: boolean) {
  const viewport = compact ? { x: 0, width: 400, height: 432 } : { x: 76, width: 1124, height: 474 }
  const width = compact ? 97 : 120
  const height = compact ? 52 : 67
  const layoutNodes = nodes.map(node => ({
    id: node.id,
    position: compact ? node.mobile : node.desktop,
  }))
  const positions = new Map(layoutNodes.map(node => [node.id, node.position]))
  const edges = connections.map(([from, to, kind, desktopBend, mobileBend]) => {
    const a = positions.get(from)!
    const b = positions.get(to)!
    const dx = b[0] - a[0]
    const dy = b[1] - a[1]
    const bend = (compact ? mobileBend : desktopBend) / Math.hypot(dx, dy)
    const control: Point = [(a[0] + b[0]) / 2 - dy * bend, (a[1] + b[1]) / 2 + dx * bend]
    const start = outline(a, control, width, height)
    const end = outline(b, control, width, height)
    return { id: from + '-' + to, from, to, kind, d: `M${start} Q${control} ${end}` }
  })
  return {
    nodes: layoutNodes, edges, width, height,
    viewport,
    viewBox: `${viewport.x} 0 ${viewport.width} ${viewport.height}`,
    zone: compact ? { x: 6, y: 111, width: 388, height: 314 } : { x: 302, y: 40, width: 877, height: 420 },
  }
}
