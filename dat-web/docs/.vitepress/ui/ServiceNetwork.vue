<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import { useTranslate } from '../src/langs'
import { serviceNetworkLayout } from '../src/serviceNetworkLayout'
import { createServiceNetworkMotion, networkUsesEdge, type NetworkState, type NetworkView } from '../src/serviceNetworkMotion'
import Logo from './Logo.vue'
import ServiceNetworkGlyphs from './ServiceNetworkGlyphs.vue'

const { t } = useTranslate()
const prefix = 'dat-network-' + useId()
const views: NetworkView[] = ['overview', 'login', 'order', 'sync']
const state = ref<NetworkState>({ view: 'overview', phase: null, complete: false })
const container = ref<HTMLDivElement>()
const svg = ref<SVGSVGElement>()
const compact = ref(false)
const ambient = ref(true)
const layout = computed(() => serviceNetworkLayout(compact.value))
const activeNodes = computed(() => new Set(layout.value.edges
  .filter(edge => networkUsesEdge(state.value.view, edge.id))
  .flatMap(edge => [edge.from, edge.to])))
const packetEdges = computed(() => layout.value.edges.filter(edge =>
  views.some(view => view !== 'overview' && networkUsesEdge(view, edge.id))))
const title = computed(() => state.value.phase ? t(`network_${state.value.view}_${state.value.phase}`) : '')
const detail = computed(() => {
  if (state.value.view === 'login' && state.value.phase === 'return') return t('network_login_detail')
  if (state.value.view === 'order' && state.value.phase === 'verified') return t('network_order_detail')
  return ''
})
const captionAnchor = computed(() => {
  const { nodes, viewport, width, height } = layout.value
  const view = state.value.view
  const id = view === 'order' ? 'orders' : view === 'login' ? 'auth' : 'cms'
  const [x, y] = nodes.find(node => node.id === id)!.position
  const [gatewayX] = nodes.find(node => node.id === 'gateway')!.position
  const below = compact.value && view === 'login'
  const anchorX = compact.value && view === 'order' ? x + width / 3 : x
  const units = (distance: number) => `${100 * distance / viewport.width}cqw`
  return {
    '--pin-x': units(anchorX - viewport.x),
    '--caption-offset': units((below ? y : viewport.height - y) + height / 2),
    '--safe-left': view === 'order' ? `calc(${units(gatewayX + width / 2 - viewport.x)} + 12px)` : '6px',
    '--safe-right': view === 'sync' && !compact.value ? `calc(${units(viewport.width + viewport.x - x - width / 2)} + 12px)` : '6px',
  }
})
let motion: ReturnType<typeof createServiceNetworkMotion> | undefined
let observer: ResizeObserver | undefined
let lastWidth = 0
let resizeFrame = 0

async function resize() {
  if (!container.value) return
  const width = container.value.clientWidth
  if (width === lastWidth) return
  lastWidth = width
  compact.value = width < 590
  await nextTick()
  motion?.layout(compact.value)
}

onMounted(() => {
  ambient.value = new URLSearchParams(location.search).get('flow') !== 'off'
  motion = createServiceNetworkMotion(svg.value!, next => { state.value = next })
  observer = new ResizeObserver(() => {
    cancelAnimationFrame(resizeFrame)
    resizeFrame = requestAnimationFrame(resize)
  })
  observer.observe(container.value!)
  void resize()
})
onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(resizeFrame)
  motion?.dispose()
  motion = undefined
})
</script>

<template>
  <div ref="container" class="network" :class="{ compact }" :data-view="state.view" :data-phase="state.phase"
       :data-complete="state.complete" :data-flow="ambient ? 'on' : 'off'">
    <div class="stage-wrap">
      <div class="stage">
        <svg ref="svg" class="map" :viewBox="layout.viewBox" role="img" :aria-labelledby="prefix + '-title'" :aria-describedby="prefix + '-desc'">
          <title :id="prefix + '-title'">{{ t('network_title') }}</title>
          <desc :id="prefix + '-desc'">{{ t('network_description') }}</desc>
          <ServiceNetworkGlyphs :prefix="prefix" />
          <rect class="zone" v-bind="layout.zone" :rx="compact ? 14 : 20" />
          <text class="zone-label" :x="compact ? 377 : 318" :y="compact ? 101 : 65"
                :text-anchor="compact ? 'end' : 'start'" direction="ltr">{{ t('network_intranet') }}</text>
          <g v-for="edge in layout.edges" :key="edge.id" :class="['connection', edge.kind, { active: networkUsesEdge(state.view, edge.id) }]">
            <path class="wire" :data-network-edge="edge.id" :d="edge.d" />
            <path class="stream" :data-network-stream="edge.id" :d="edge.d" />
          </g>
          <g v-for="node in layout.nodes" :key="node.id" class="node" :data-node="node.id"
             :class="{ muted: !activeNodes.has(node.id), verified: node.id === 'orders' && state.phase === 'verified' }"
             :transform="`translate(${node.position})`">
            <rect class="node-box" :x="-layout.width / 2" :y="-layout.height / 2" :width="layout.width" :height="layout.height" rx="8" />
            <use :href="'#' + prefix + '-' + node.id" :x="node.id === 'user' ? -25 : -12"
                 :y="compact ? -22 : -28" :width="node.id === 'user' ? 50 : 24" :height="compact ? 20 : 25" />
            <foreignObject :x="-layout.width / 2 + 3" :y="compact ? -2 : 0" :width="layout.width - 6" :height="layout.height / 2">
              <div xmlns="http://www.w3.org/1999/xhtml" class="node-label" dir="auto">{{ t('network_node_' + node.id) }}</div>
            </foreignObject>
            <g v-if="node.id === 'orders' && state.phase === 'verified'" transform="translate(29 -16)">
              <circle r="6.5" class="check-dot" />
              <path d="m-3 0 2 2 4-4" class="check-mark" />
            </g>
          </g>
          <g v-for="edge in packetEdges" :key="edge.id" :data-network-packet="edge.id" visibility="hidden">
            <path class="arrow" d="M5 0 -4 -3 -2 0 -4 3 Z" />
            <g class="token"><circle r="8" fill="#f4fbf7" /><Logo x="-8" y="-8" width="16" height="16" /></g>
            <g v-if="edge.kind === 'cert'" class="certificate" stroke-width="1.4" stroke-linejoin="round">
              <path d="M-7 -8H3L6 -5V7H-7Z" class="certificate-page" />
              <path d="M2 -8V-4H6M-4 -3H0M-4 0H-1" fill="none" />
              <path d="m1 4-1 5 2.5-1.4L5 9 4 4" class="certificate-page" />
              <circle cx="2.5" cy="3.5" r="2.4" class="certificate-seal" />
            </g>
          </g>
        </svg>
        <div v-if="title" class="caption-anchor" :style="captionAnchor">
          <div class="caption" :aria-live="state.view === 'sync' ? 'off' : 'polite'" aria-atomic="true">
            <strong>{{ title }}</strong>
            <span v-if="detail">{{ detail }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="controls" role="group" :aria-label="t('network_title')">
      <button v-for="view in views" :key="view" type="button" :data-mode="view"
              :aria-pressed="state.view === view" @click="motion?.select(view)">{{ t('network_view_' + view) }}</button>
    </div>
  </div>
</template>

<style scoped>
.network {
  --packet: var(--success);
  --quiet-fill: var(--plate);
  --quiet-line: var(--indicator-border);
  --mesh-paper: var(--ivory);
  --node-accent: var(--accent);
  border: 1px solid var(--field-border);
  border-radius: .5rem;
  overflow: hidden;
  background: var(--mesh-paper);
}
.network[data-phase="return"] { --packet: var(--warning) }
.stage-wrap {
  background: radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--sub) 20%, transparent) .75px, transparent 1px) 0 0 / 15px 15px, var(--mesh-paper);
}
.stage { display: grid; margin-inline: auto; container-type: inline-size }
.map, .caption-anchor { grid-area: 1 / 1; align-self: end }
.compact[data-view="login"] :is(.map, .caption-anchor) { align-self: start }
.compact .stage { max-inline-size: 27rem }
.map { display: block; width: 100%; height: auto; pointer-events: none; user-select: none }
.zone { fill: var(--wash); fill-opacity: .45; stroke: var(--indicator-border); stroke-dasharray: 5 4; stroke-width: 1; vector-effect: non-scaling-stroke }
.zone-label { fill: var(--sub); font: 600 15px var(--sans) }
.compact .zone-label { font-size: 12px }
.connection { --line: var(--accent); --out: var(--success); --back: var(--accent) }
.connection.cert { --line: var(--warning); --out: var(--warning); --back: var(--success) }
.connection.internal { --line: var(--sub); --out: var(--sub) }
.wire, .stream { fill: none; vector-effect: non-scaling-stroke; stroke-linecap: round }
.wire { stroke: var(--line); stroke-width: 1; opacity: .59 }
.stream {
  stroke: var(--out); stroke-width: 2.35;
  stroke-dasharray: var(--flow-pattern, 0 10000);
  animation: network-stream var(--flow-period, 20s) linear var(--flow-delay, 0s) infinite;
}
@keyframes network-stream {
  0% { stroke-dashoffset: 0; stroke: var(--out) }
  49.999% { stroke: var(--out) }
  50% { stroke-dashoffset: var(--far-end); stroke: var(--back) }
  99.999% { stroke: var(--back) }
  100% { stroke-dashoffset: 0; stroke: var(--out) }
}
@media (prefers-reduced-motion: reduce) {
  .network[data-view="overview"][data-flow="on"] .stream {
    animation-duration: var(--gentle-period, 30s) !important;
    animation-iteration-count: infinite !important;
    animation-delay: var(--gentle-delay, 0s);
  }
}
.network:not([data-view="overview"]) .stream, .network[data-flow="off"] .stream { display: none; animation: none }
.network:not([data-view="overview"]) .wire { stroke: var(--quiet-line); opacity: .47 }
.network:is([data-view="login"],[data-view="order"]) .active .wire { stroke: var(--success); opacity: .82 }
.node { color: var(--node-accent) }
.node[data-node="cms"] { --node-accent: var(--warning) }
.node:is([data-node="gateway"],[data-node="user"]) { --node-accent: var(--success) }
.node-box {
  fill: color-mix(in srgb, var(--node-accent) 8%, var(--paper));
  stroke: color-mix(in srgb, var(--node-accent) 75%, var(--paper));
  stroke-width: 1.1; vector-effect: non-scaling-stroke;
}
.node-label {
  height: 100%; display: grid; place-items: center; overflow-wrap: anywhere;
  text-align: center; color: var(--ink); font: 650 15px/1.05 var(--sans);
}
.compact .node-label { font-size: 12px }
.node.muted[data-node] { --node-accent: var(--sub) }
.muted .node-box { fill: var(--quiet-fill); stroke: var(--quiet-line) }
.muted .node-label { color: var(--sub) }
.verified .node-box { stroke: var(--success); stroke-width: 2 }
.check-dot, .arrow { fill: var(--packet) }
.check-mark { stroke: var(--paper); stroke-width: 1.6; fill: none }
.certificate { stroke: var(--packet) }
.certificate-page { fill: var(--paper) }
.certificate-seal { fill: var(--packet) }
[data-network-packet]:not([data-kind="arrow"]) .arrow,
[data-network-packet]:not([data-kind="token"]) .token,
[data-network-packet]:not([data-kind="certificate"]) .certificate { display: none }
.caption-anchor {
  position: relative; z-index: 1; pointer-events: none;
  --caption-tail: 5px;
  margin-block: 6px calc(var(--caption-offset) + var(--caption-tail));
  --outline: color-mix(in srgb, var(--packet) 68%, var(--paper));
}
.compact[data-view="login"] .caption-anchor { margin-block: calc(var(--caption-offset) + var(--caption-tail)) 6px }
.caption-anchor::after {
  content: ''; position: absolute; z-index: 2; left: var(--pin-x); top: 100%;
  box-sizing: border-box; width: 7px; height: 7px; transform: translate(-50%, -50%) rotate(45deg);
  background: var(--paper); border-right: 1px solid var(--outline); border-bottom: 1px solid var(--outline);
}
.compact[data-view="login"] .caption-anchor::after { top: 0; transform: translate(-50%, -50%) rotate(225deg) }
.caption {
  position: relative; left: var(--pin-x); z-index: 1; box-sizing: border-box;
  width: max-content; max-width: min(23rem, calc(100cqw - var(--safe-left) - var(--safe-right))); padding: .4rem .65rem;
  margin-left: 0; margin-right: auto; overflow-wrap: anywhere;
  transform: translateX(clamp(calc(var(--safe-left) - var(--pin-x)), -50%, calc(100cqw - var(--safe-right) - var(--pin-x) - 100%)));
  border: 1px solid var(--outline);
  border-radius: .4rem; background: var(--paper); color: var(--packet);
  text-align: start; font: 650 .82rem/1.35 var(--sans);
}
.caption strong { font-weight: 650 }
.caption span { display: block; margin-top: .15rem; color: var(--body); font: 400 .76rem/1.4 var(--sans) }
.compact .caption { font-size: .75rem; padding: .35rem .5rem }
.compact .caption span { font-size: .7rem }
.network:lang(ko) :is(.caption, .controls button) { word-break: keep-all }
.controls { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); background: var(--field); border-block-start: 1px solid var(--field-border) }
.controls button {
  min-width: 0; min-height: 42px; padding: .4rem .45rem; color: var(--body);
  font: 600 .78rem/1.35 var(--sans); text-align: center; cursor: pointer; overflow-wrap: anywhere;
}
.controls button + button { border-inline-start: 1px solid var(--rule) }
.controls button:hover { background: var(--field-hover) }
.controls button[aria-pressed="true"] { color: var(--primary-text); background: var(--primary); box-shadow: inset 0 -2px var(--success) }
.controls button:focus-visible { outline: 2px solid var(--accent); outline-offset: -3px }
.compact .controls button { padding-inline: .2rem; font-size: .72rem }
</style>
