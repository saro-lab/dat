<template>
  <div class="wf my-4">
    <div v-if="title" class="wf-title">{{ title }}</div>
    <div class="wf-scroll g-ltr g-xscroll">
      <div class="wf-track">
        <template v-for="(seg, i) in segments" :key="i">
          <span v-if="i > 0" class="wf-dot">.</span>
          <div
            class="wf-seg"
            :class="[seg.kind || 'meta', { on: sel === i }]"
            :style="{ flexGrow: seg.width ?? 1 }"
            @mouseover="sel = i"
            @mouseout="sel = -1"
            @focus="sel = i"
            @blur="sel = -1"
            tabindex="0"
          >
            <div class="wf-name">{{ seg.name }}</div>
            <div class="wf-type">{{ seg.type }}</div>
          </div>
        </template>
      </div>
    </div>
    <div v-if="hasNotes" class="wf-caption">{{ caption }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

export type WireSegment = {
  name: string
  type: string
  note?: string
  kind?: 'meta' | 'plain' | 'secure' | 'sig'
  width?: number
}

const props = defineProps<{
  segments: WireSegment[]
  title?: string
  hint?: string
}>()

const sel = ref(-1)

const hasNotes = computed(() => props.segments.some((s) => s.note))

const caption = computed(() => {
  const note = sel.value >= 0 ? props.segments[sel.value]?.note : ''
  return note || props.hint || ''
})
</script>

<style scoped>
@reference 'tailwindcss';

.wf-title {
    @apply text-[0.7rem] font-semibold uppercase tracking-[0.08em] mb-2;
    color: var(--c-muted);
}

.wf-scroll {
    @apply overflow-x-auto rounded-lg p-3;
    background: color-mix(in srgb, currentColor 5%, transparent);
}
.wf-track {
    @apply flex items-stretch gap-1;
    min-width: 30rem;
}

.wf-dot {
    @apply self-center font-bold shrink-0;
    color: color-mix(in srgb, var(--c-text-1) 45%, transparent);
}

.wf-seg {
    --wf-color: var(--c-muted);
    @apply flex flex-col items-center justify-center rounded-md px-2 py-2 text-center cursor-default
        basis-0 min-w-0 transition-colors duration-150;
    background: color-mix(in srgb, var(--wf-color) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--wf-color) 38%, transparent);

    &.plain { --wf-color: var(--c-accent-1); }
    &.secure { --wf-color: var(--c-chart-3); }
    &.sig { --wf-color: var(--c-link-1); }

    &:hover,
    &.on,
    &:focus-visible {
        background: color-mix(in srgb, var(--wf-color) 26%, transparent);
        border-color: color-mix(in srgb, var(--wf-color) 70%, transparent);
    }
    &:focus-visible {
        outline: 2px solid color-mix(in srgb, var(--wf-color) 70%, transparent);
        outline-offset: 1px;
    }
}
@media (prefers-reduced-motion: reduce) {
    .wf-seg {
        @apply transition-none;
    }
}

.wf-name {
    @apply text-xs font-bold break-all;
    color: var(--c-text-1);
}
.wf-type {
    @apply mt-0.5 whitespace-nowrap;
    font-size: 10px;
    color: var(--c-text-2);
}

.wf-caption {
    @apply mt-2 min-h-5 leading-relaxed;
    font-size: 11px;
    color: color-mix(in srgb, var(--c-text-1) 65%, transparent);
}
</style>
