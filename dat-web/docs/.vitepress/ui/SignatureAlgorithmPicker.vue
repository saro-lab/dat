<template>
  <div class="g-radio-group">
    <div v-for="{ algorithm, postQuantum } in options" :key="algorithm" :class="{ 'with-help': postQuantum }">
      <input type="radio" :id="`${name}-${algorithm}`" :name="name" :value="algorithm" v-model="selected"
             :aria-describedby="postQuantum ? `${name}-help-${algorithm}` : undefined">
      <label :for="`${name}-${algorithm}`">{{ algorithm }}</label>
      <span v-if="postQuantum" class="algorithm-help"
            @pointerenter="showHelp(algorithm)" @pointerleave="leaveHelp($event)">
        <button type="button" :aria-label="t('algorithm_help').replace('{algorithm}', algorithm)"
                :aria-describedby="`${name}-help-${algorithm}`"
                @focus="showHelp(algorithm)" @blur="closeHelp" @click="toggleHelp(algorithm)">
          <span aria-hidden="true">?</span>
        </button>
        <span v-show="active === algorithm" :id="`${name}-help-${algorithm}`" role="tooltip">
          {{ t('quantum_resistant') }}
        </span>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { DatSignatureAlgorithms, type DatSignatureAlgorithm } from 'saro-dat'
import { useTranslate } from '../src/langs'

defineProps<{ name: string }>()
const selected = defineModel<DatSignatureAlgorithm>({ required: true })
const { t } = useTranslate()
const options = DatSignatureAlgorithms
  .map(algorithm => ({ algorithm, postQuantum: algorithm.startsWith('ML-DSA-') }))
  .sort((a, b) => Number(b.postQuantum) - Number(a.postQuantum))
const active = ref<DatSignatureAlgorithm>()
const pinned = ref(false)

function closeHelp() {
  active.value = undefined
  pinned.value = false
}

function showHelp(algorithm: DatSignatureAlgorithm) {
  if (active.value !== algorithm) pinned.value = false
  active.value = algorithm
}

function leaveHelp(event: PointerEvent) {
  if (!pinned.value && !(event.currentTarget as HTMLElement).matches(':focus-within')) closeHelp()
}

function toggleHelp(algorithm: DatSignatureAlgorithm) {
  if (active.value === algorithm && pinned.value) return closeHelp()
  active.value = algorithm
  pinned.value = true
}

function dismissOutside(event: PointerEvent) {
  if (!(event.target instanceof Element && event.target.closest('.algorithm-help'))) closeHelp()
}

function dismissOnEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') closeHelp()
}

onMounted(() => {
  document.addEventListener('pointerdown', dismissOutside)
  document.addEventListener('keydown', dismissOnEscape)
})
onUnmounted(() => {
  document.removeEventListener('pointerdown', dismissOutside)
  document.removeEventListener('keydown', dismissOnEscape)
})
</script>

<style scoped>
.with-help {
  position: relative;
  --help-width: 1.75rem;
}
.with-help > label {
  padding-inline-end: calc(var(--help-width) + .25rem);
}
.algorithm-help button {
  position: absolute;
  inset-block: 0;
  inset-inline-end: 0;
  display: grid;
  place-items: center;
  inline-size: var(--help-width);
  min-block-size: 1.5rem;
  color: var(--accent);
  cursor: help;
}
.algorithm-help button span {
  display: grid;
  place-items: center;
  inline-size: .875rem;
  block-size: .875rem;
  border: 1px solid currentColor;
  border-radius: 50%;
  font: 650 .625rem/1 var(--sans);
}
.algorithm-help button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
[role="tooltip"] {
  position: absolute;
  z-index: 4;
  inset-block-end: 100%;
  inset-inline-end: 0;
  inline-size: max-content;
  max-inline-size: 100%;
  padding: .3rem .5rem;
  border: 1px solid var(--field-border);
  border-radius: .25rem;
  background: var(--plate);
  color: var(--ink);
  font: 550 var(--type-meta)/1.45 var(--sans);
  overflow-wrap: anywhere;
}
@media (pointer: coarse) {
  .with-help { --help-width: 2rem; }
}
</style>
