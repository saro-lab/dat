<template>
  <div class="flow-scroll g-ltr g-xscroll my-4">
    <div class="flow" :style="{ '--flow-rows': rowTemplate, '--flow-span': rowSpan, '--flow-count': servers.length || 1 }">
      <div class="flow-frame"></div>
      <div v-if="service.title" class="flow-title">
        {{ service.title }}
      </div>

      <div class="flow-side flow-user">
        <div class="flow-box tall user">
          <div class="flow-box-title">
            <svg v-if="icons[user.icon || '']" class="flow-icon" aria-hidden="true" viewBox="0 0 24 24">
              <path :d="icons[user.icon || '']" />
            </svg>
            <span v-else-if="user.icon" aria-hidden="true" translate="no" class="flow-icon material-symbols-outlined">{{ user.icon }}</span>
            <span dir="auto">{{ user.label }}</span>
          </div>
          <div v-if="user.note" class="flow-box-note">
            <div v-for="(line, i) in noteLines(user)" :key="i">{{ line }}</div>
          </div>
        </div>
      </div>

      <div class="flow-side flow-cms">
        <div class="flow-box tall cms">
          <div class="flow-box-title">
            <svg v-if="icons[cms.icon || 'workspace_premium']" class="flow-icon" aria-hidden="true" viewBox="0 0 24 24">
              <path :d="icons[cms.icon || 'workspace_premium']" />
            </svg>
            <span v-else-if="cms.icon" aria-hidden="true" translate="no" class="flow-icon material-symbols-outlined">{{ cms.icon }}</span>
            <span dir="auto">{{ cms.label }}</span>
          </div>
          <div v-if="cms.note" class="flow-box-note">
            <div v-for="(line, i) in noteLines(cms)" :key="i">{{ line }}</div>
          </div>
        </div>
      </div>

      <template v-for="(server, i) in servers" :key="i">
        <div class="flow-link exchange" :style="{ '--flow-row': i + firstRow, '--flow-lane': i + 1 }">
          <div v-if="server.request" class="flow-arrow">
            <div class="flow-label" :class="server.kind" dir="auto">{{ server.request }}</div>
            <div class="flow-line right" :class="server.kind"></div>
          </div>
          <div v-if="server.response" class="flow-arrow">
            <div class="flow-label" :class="server.kind" dir="auto">{{ server.response }}</div>
            <div class="flow-line left" :class="server.kind"></div>
          </div>
        </div>

        <div class="flow-cell" :style="{ '--flow-row': i + firstRow, '--flow-lane': i + 1 }">
          <div class="flow-box" :class="server.kind">
            <svg v-if="icons[server.icon || '']" class="flow-icon" aria-hidden="true" viewBox="0 0 24 24">
              <path :d="icons[server.icon || '']" />
            </svg>
            <span v-else-if="server.icon" aria-hidden="true" translate="no" class="flow-icon material-symbols-outlined">{{ server.icon }}</span>
            <span dir="auto">{{ server.label }}</span>
          </div>
        </div>

        <div class="flow-link distribute" :style="{ '--flow-row': i + firstRow, '--flow-lane': i + 1 }">
          <div v-if="server.sync" class="flow-arrow">
            <div class="flow-label" :class="server.kind" dir="auto">{{ server.sync }}</div>
            <div class="flow-line left sync" :class="server.kind"></div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export type FlowNode = {
  label: string
  icon?: string
  note?: string | string[]
}

export type FlowServer = {
  label: string
  icon?: string
  kind?: 'issuer' | 'verifier'
  request?: string
  response?: string
  sync?: string
}

const props = defineProps<{
  user: FlowNode
  service: { title?: string; servers: FlowServer[] }
  cms: FlowNode
}>()

const icons: Record<string, string> = {
  person: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a8 8 0 0 1 16 0v2',
  workspace_premium: 'M7 2h8l4 4v15H5V2h2Zm7 0v5h5M8 11h8m-8 4h6',
  login: 'M13 3h7v18h-7M3 12h12m-5-5 5 5-5 5',
  apps: 'M9 3h6l5 3v6c0 4-3 7-8 10-5-3-8-6-8-10V6l5-3Zm-1 9 3 3 5-6',
}

const servers = computed(() => props.service.servers)

function noteLines(node: FlowNode): string[] {
  return Array.isArray(node.note) ? node.note : node.note ? [node.note] : []
}

const firstRow = computed(() => (props.service.title ? 2 : 1))

const rowTemplate = computed(() =>
  props.service.title
    ? `auto repeat(${servers.value.length}, auto)`
    : `repeat(${servers.value.length}, auto)`,
)

const rowSpan = computed(() => `1 / ${servers.value.length + firstRow.value}`)
</script>

<style scoped>
.flow-scroll {
  container-type: inline-size;
  max-inline-size: 100%;
  border-block: 1px solid var(--rule);
  background: var(--ivory);
}
.flow {
  display: grid;
  grid-template-columns: minmax(0, .65fr) minmax(0, 1.1fr) minmax(0, 1.2fr) minmax(0, 1.1fr) minmax(0, 1fr);
  grid-template-rows: var(--flow-rows);
  align-items: center;
  gap: .65rem .55rem;
  padding: 1rem .7rem;
  font: 500 var(--type-meta)/1.45 var(--sans);
  color: var(--body);
}
.flow > div { min-inline-size: 0; }
.flow-frame {
  grid-column: 3;
  grid-row: var(--flow-span);
  align-self: stretch;
  border-inline: 1px solid var(--faint);
  pointer-events: none;
}
.flow-title {
  grid-column: 3;
  grid-row: 1;
  text-align: center;
  color: var(--ink);
  font-weight: 600;
}
.flow-side {
  display: flex;
  align-self: center;
  grid-row: var(--flow-span);
}
.flow-user { grid-column: 1; }
.flow-cms { grid-column: 5; }
.flow-link, .flow-cell { grid-row: var(--flow-row); }
.flow-link {
  display: grid;
  align-content: center;
  gap: .5rem;
}
.exchange { grid-column: 2; }
.flow-cell { grid-column: 3; padding-inline: .5rem; }
.distribute { grid-column: 4; }
.flow-arrow { display: grid; gap: .18rem; }
.flow-label, .flow-box-note {
  color: var(--sub);
  font: 400 .71875rem/1.4 var(--sans);
  text-align: center;
  overflow-wrap: anywhere;
}
.flow :where(.issuer) { --role: var(--success); }
.flow :where(.verifier) { --role: var(--accent); }
.flow-line {
  position: relative;
  border-block-start: 1px solid var(--role, var(--sub));
  color: var(--role, var(--sub));
}
.flow-line.sync { border-block-start-style: dashed; }
.flow-line::after {
  position: absolute;
  top: -3.5px;
  content: '';
  border-block: 3px solid transparent;
}
.flow-line.right::after { right: 0; border-left: 5px solid; }
.flow-line.left::after { left: 0; border-right: 5px solid; }
.flow-box {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .3rem;
  inline-size: 100%;
  min-inline-size: 0;
  padding: .4rem .45rem;
  border: 1px solid var(--rule);
  border-radius: .25rem;
  background: var(--paper);
  color: var(--ink);
  font: 600 var(--type-meta)/1.4 var(--sans);
  text-align: center;
  overflow-wrap: anywhere;
}
.flow-box.tall { flex-direction: column; }
.flow-box:is(.issuer, .verifier) {
  border-color: color-mix(in srgb, var(--role) 50%, var(--rule));
  background: color-mix(in srgb, var(--role) 5%, var(--paper));
}
.flow-box:is(.issuer, .verifier) .flow-icon { color: var(--role); }
.flow-box-title { display: flex; align-items: center; justify-content: center; gap: .3rem; }
.flow :where(.flow-label, .flow-box, .flow-box-note):lang(ko) { word-break: keep-all; }
.flow-icon {
  flex: none;
  inline-size: .875rem;
  block-size: .875rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
  font-size: .875rem;
  overflow: hidden;
}
@container (max-width: 34rem) {
  .flow {
    --service-row: 3;
    grid-template-columns: repeat(var(--flow-count), minmax(0, 1fr));
    grid-template-rows: none;
    gap: .45rem .75rem;
    padding: .75rem .55rem;
  }
  .flow:has(> .flow-title) { --service-row: 4; }
  .flow-frame { display: none; }
  .flow-user, .flow-cms, .flow-title { grid-column: 1 / -1; }
  .flow-user { grid-row: 1; }
  .flow-title { grid-row: 3; }
  .flow-cms { grid-row: calc(var(--service-row) + 2); }
  .flow-link, .flow-cell { grid-column: var(--flow-lane); }
  .exchange { grid-row: 2; }
  .flow-cell { grid-row: var(--service-row); align-self: stretch; display: flex; padding: 0; }
  .distribute { grid-row: calc(var(--service-row) + 1); }
  .flow-link { align-self: stretch; gap: .25rem; padding-inline: .25rem; }
  .flow-arrow { grid-template-columns: .55rem minmax(0, 1fr); align-items: center; gap: .18rem; }
  .flow-label { grid-column: 2; grid-row: 1; text-align: start; }
  .flow-line {
    grid-column: 1;
    grid-row: 1;
    justify-self: center;
    block-size: .9rem;
    border: 0;
    border-left: 1px solid currentColor;
  }
  .flow-line.sync { border-left-style: dashed; }
  .flow-line::after { top: auto; border: 0; }
  .flow-line.right::after, .flow-line.left::after { left: -3.5px; right: auto; border-inline: 3px solid transparent; }
  .flow-line.right::after { bottom: 0; border-top: 5px solid; }
  .flow-line.left::after { top: 0; border-bottom: 5px solid; }
  .flow-box-note { display: flex; justify-content: center; flex-wrap: wrap; gap: 0 .5rem; }
}
</style>
