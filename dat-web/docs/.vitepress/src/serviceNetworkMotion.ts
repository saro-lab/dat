export type NetworkView = 'overview' | 'login' | 'order' | 'sync'
export type NetworkPhase = 'request' | 'verified' | 'return'
export type NetworkState = {
  view: NetworkView
  phase: NetworkPhase | null
  complete: boolean
}

type Step = { phase: NetworkPhase; edges: string[]; pause?: number }
type PacketKind = 'arrow' | 'token' | 'certificate'
type Connection = {
  path: SVGPathElement
  stream: SVGPathElement | null
  packet: SVGGElement | null
  length: number
  screenLength: number
}
type Leg = { edge: Connection; progress: number }

const steps: Record<'login' | 'order', Step[]> = {
  login: [
    { phase: 'request', edges: ['user-gateway'] },
    { phase: 'request', edges: ['gateway-auth'] },
    { phase: 'return', edges: ['gateway-auth'], pause: 350 },
    { phase: 'return', edges: ['user-gateway'] },
  ],
  order: [
    { phase: 'request', edges: ['user-gateway'] },
    { phase: 'request', edges: ['gateway-orders'] },
    { phase: 'verified', edges: ['orders-catalog', 'orders-notify'], pause: 350 },
    { phase: 'return', edges: ['gateway-orders'] },
    { phase: 'return', edges: ['user-gateway'] },
  ],
}

const desktopPixelsPerMs = 266.61 / 1000
const compactMaxPixelsPerMs = 120 / 1000
const compactUserGatewayMs = 400
const syncPhaseMs = 1250

export function networkUsesEdge(view: NetworkView, edgeId: string) {
  if (view === 'overview') return true
  if (view === 'sync') return edgeId.startsWith('cms-')
  return steps[view].some(step => step.edges.includes(edgeId))
}

export function createServiceNetworkMotion(svg: SVGSVGElement, onState: (state: NetworkState) => void) {
  const edges = new Map<string, Connection>()
  for (const path of svg.querySelectorAll<SVGPathElement>('path[data-network-edge]')) {
    const id = path.dataset.networkEdge!
    edges.set(id, {
      path,
      stream: svg.querySelector<SVGPathElement>(`[data-network-stream="${id}"]`),
      packet: svg.querySelector<SVGGElement>(`[data-network-packet="${id}"]`),
      length: 0,
      screenLength: 0,
    })
  }
  const certificateEdges = [...edges].filter(([id]) => networkUsesEdge('sync', id)).map(([, edge]) => edge)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let state: NetworkState = { view: 'overview', phase: null, complete: false }
  let scale = 1
  let routePixelsPerMs = desktopPixelsPerMs
  let disposed = false
  let frame = 0
  let lastFrame = 0
  let syncElapsed = 0
  let sequence: Step[] = []
  let stepIndex = 0
  let legs: Leg[] = []
  let pause = 0
  let forward = true
  let routeKind: PacketKind = 'arrow'

  function publish(view: NetworkView, phase: NetworkPhase | null, complete = false) {
    if (state.view === view && state.phase === phase && state.complete === complete) return
    state = { view, phase, complete }
    onState(state)
  }

  function drawPacket(edge: Connection, progress: number, outgoing: boolean, kind: PacketKind) {
    if (!edge.packet) return
    if (edge.packet.dataset.kind !== kind) edge.packet.dataset.kind = kind
    const distance = edge.length * (outgoing ? progress : 1 - progress)
    const point = edge.path.getPointAtLength(distance)
    let rotation = 0
    if (kind === 'arrow') {
      const a = edge.path.getPointAtLength(Math.max(0, distance - 1))
      const b = edge.path.getPointAtLength(Math.min(edge.length, distance + 1))
      rotation = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI + (outgoing ? 0 : 180)
    }
    edge.packet.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${rotation}) scale(${1 / scale})`)
  }

  function startStep(index: number) {
    for (const leg of legs) leg.edge.packet?.setAttribute('visibility', 'hidden')
    const step = sequence[index]
    stepIndex = index
    pause = step.pause ?? 0
    forward = step.phase !== 'return'
    const carriesToken = state.view === 'login' ? !forward : step.phase === 'request'
    routeKind = carriesToken ? 'token' : 'arrow'
    legs = step.edges.map(id => ({ edge: edges.get(id)!, progress: 0 }))
    for (const leg of legs) leg.edge.packet?.setAttribute('visibility', 'visible')
    publish(state.view, step.phase)
  }

  function drawSync() {
    const elapsed = syncElapsed / syncPhaseMs
    const requesting = Math.floor(elapsed) % 2 === 0
    const progress = Math.max(0, Math.min(1, (elapsed % 1 - .05) / .9))
    publish('sync', requesting ? 'request' : 'return')
    for (const edge of certificateEdges) drawPacket(edge, progress, !requesting, requesting ? 'arrow' : 'certificate')
  }

  function advanceRoute(elapsed: number) {
    while (true) {
      const waiting = Math.min(pause, elapsed)
      elapsed -= waiting
      pause -= waiting
      const remaining = Math.max(...legs.map(({ edge, progress }) => edge.screenLength * (1 - progress)))
      const distance = Math.min(elapsed * routePixelsPerMs, remaining)
      for (const leg of legs) {
        const length = leg.edge.screenLength
        leg.progress = distance >= (1 - leg.progress) * length ? 1 : leg.progress + distance / length
      }
      if (pause > 0 || distance < remaining) break
      if (stepIndex === sequence.length - 1) {
        publish(state.view, state.phase, true)
        break
      }
      elapsed = Math.max(0, elapsed - distance / routePixelsPerMs)
      startStep(stepIndex + 1)
    }
    for (const leg of legs) drawPacket(leg.edge, leg.progress, forward, routeKind)
  }

  function tick(now: number) {
    if (disposed) return
    const elapsed = Math.max(0, now - lastFrame) / (reducedMotion.matches ? 1.3 : 1)
    lastFrame = Math.max(now, lastFrame)
    if (state.view === 'sync') {
      syncElapsed += elapsed
      drawSync()
    } else {
      advanceRoute(elapsed)
    }
    if (!state.complete) frame = window.requestAnimationFrame(tick)
  }

  function select(view: NetworkView) {
    if (disposed || (view === state.view && !state.complete)) return
    window.cancelAnimationFrame(frame)
    for (const edge of edges.values()) edge.packet?.setAttribute('visibility', 'hidden')
    legs = []
    publish(view, view === 'overview' ? null : 'request')
    if (view === 'overview') return
    if (view === 'sync') {
      syncElapsed = 0
      for (const edge of certificateEdges) edge.packet?.setAttribute('visibility', 'visible')
    } else {
      sequence = steps[view]
      startStep(0)
    }
    lastFrame = performance.now()
    tick(lastFrame)
  }

  function layout(compact = false) {
    if (disposed) return
    const matrix = svg.getScreenCTM()
    if (!matrix) return
    const nextScale = Math.hypot(matrix.a, matrix.b)
    if (!nextScale) return
    scale = nextScale
    let index = 0
    for (const edge of edges.values()) {
      edge.length = edge.path.getTotalLength()
      edge.screenLength = edge.length * scale
      const dash = Math.min(6, edge.screenLength * .2)
      const travel = Math.max(1, edge.screenLength - dash)
      const period = 2 * travel / 22
      const gentlePeriod = 2 * travel / 14
      const offset = (++index * .61803398875) % 1
      const style = edge.stream?.style
      if (style) {
        style.setProperty('--flow-pattern', `${dash}px ${edge.screenLength + dash + 2}px`)
        style.setProperty('--far-end', `${-travel}px`)
        style.setProperty('--flow-period', `${period}s`)
        style.setProperty('--flow-delay', `${-period * offset}s`)
        style.setProperty('--gentle-period', `${gentlePeriod}s`)
        style.setProperty('--gentle-delay', `${-gentlePeriod * offset}s`)
      }
    }
    const userGatewayLength = edges.get('user-gateway')!.screenLength
    routePixelsPerMs = compact && userGatewayLength > 0
      ? Math.min(compactMaxPixelsPerMs, userGatewayLength / compactUserGatewayMs)
      : desktopPixelsPerMs
    if (state.view === 'sync') drawSync()
    else for (const leg of legs) drawPacket(leg.edge, leg.progress, forward, routeKind)
  }

  function dispose() {
    disposed = true
    window.cancelAnimationFrame(frame)
  }

  for (const edge of edges.values()) edge.packet?.setAttribute('visibility', 'hidden')
  layout()
  return { select, layout, dispose }
}
