<template>
  <div ref="root" class="relative select-language">
    <button
      ref="trigger"
      type="button"
      class="hdr-btn hdr-nav font-sans g-link-hover gap-1"
      aria-haspopup="dialog"
      :aria-label="t('language') + ' · ' + langName"
      :aria-expanded="open"
      @click="open = !open"
    >
      <svg class="hdr-icon pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 3.6 9A14 14 0 0 1 12 21a14 14 0 0 1-3.6-9A14 14 0 0 1 12 3z" />
      </svg>
      <span translate="no" class="hdr-label">{{ langName }}</span>
    </button>

    <div
      v-if="open"
      role="dialog"
      :aria-label="t('language')"
      class="lang-menu absolute top-full z-50 mt-1 w-[10rem] py-1.5 text-center"
    >
      <input
        ref="searchInput"
        :value="query"
        type="text"
        class="lang-search block w-full shrink-0 px-0! py-1.5 text-center font-sans!"
        :placeholder="t('language')"
        :aria-label="t('language')"
        @compositionstart="composing = true"
        @compositionend="onCompositionEnd"
        @input="onInput"
        @keydown="onSearchKeyDown"
      />
      <div ref="results" class="lang-results">
        <button
          v-for="([code, name], index) in filteredLanguages"
          :key="code"
          type="button"
          translate="no"
          class="lang-item flex w-full items-center justify-center font-sans g-link-hover"
          :class="{ 'font-semibold lang-item-active': index === activeIndex }"
          @click="pick(code)"
        >
          {{ name }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useData } from 'vitepress'
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { applyLanguage, languageList, languageMatches, languageRandom, useTranslate } from '../src/langs'

const { lang } = useData()
const { t } = useTranslate()
const languages = languageRandom()
const langName = computed(() => languageList[lang.value as keyof typeof languageList] || lang.value)
const query = ref('')
const activeIndex = ref(-1)
const composing = ref(false)
const filteredLanguages = computed(() => languages.filter(([code, name]) => code !== lang.value && languageMatches(code, name, query.value)))
const root = ref<HTMLElement | null>(null)
const trigger = ref<HTMLButtonElement | null>(null)
const searchInput = ref<HTMLInputElement | null>(null)
const results = ref<HTMLDivElement | null>(null)
const open = ref(false)

watch(query, () => {
  activeIndex.value = open.value && filteredLanguages.value.length ? 0 : -1
})

watch([activeIndex, query], () => {
  const list = results.value
  const item = list?.children.item(activeIndex.value)
  if (!list || !(item instanceof HTMLElement)) return
  const top = item.offsetTop
  const bottom = top + item.offsetHeight
  if (top < list.scrollTop) list.scrollTop = top
  else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight
}, { flush: 'post' })

function onPointerDown(event: Event): void {
  const target = event.target as Node | null
  if (!target || !root.value?.contains(target)) open.value = false
}

function onKeyDown(event: Event): void {
  if ((event as KeyboardEvent).key === 'Escape') {
    open.value = false
    trigger.value?.focus()
  }
}

function onInput(event: Event): void {
  query.value = (event.target as HTMLInputElement).value
}

function onCompositionEnd(event: CompositionEvent): void {
  composing.value = false
  query.value = (event.target as HTMLInputElement).value
}

function onSearchKeyDown(event: KeyboardEvent): void {
  if (composing.value || event.isComposing) return
  const direction = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
  if (!direction && event.key !== 'Enter') return
  const items = filteredLanguages.value
  if (!items.length) return
  event.preventDefault()
  if (event.key === 'Enter') {
    if (activeIndex.value >= 0) pick(items[activeIndex.value][0])
    return
  }
  activeIndex.value = activeIndex.value < 0
    ? direction > 0 ? 0 : items.length - 1
    : (activeIndex.value + direction + items.length) % items.length
}

watch(open, async (value) => {
  const method = value ? 'addEventListener' : 'removeEventListener'
  document[method]('pointerdown', onPointerDown)
  document[method]('keydown', onKeyDown)
  if (!value) {
    query.value = ''
    activeIndex.value = -1
    return
  }
  await nextTick()
  searchInput.value?.focus()
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeyDown)
})

function pick(code: string): void {
  open.value = false
  applyLanguage(code)
}
</script>

<style scoped>
.lang-menu {
  inset-inline-end: 0;
  display: flex;
  flex-direction: column;
  max-block-size: calc(100vh - 6rem);
  max-block-size: calc(100dvh - 6rem);
  background: var(--ivory);
  border: 1px solid var(--rule);
  box-shadow: 0 6px 16px color-mix(in srgb, var(--ink) 12%, transparent);
}

.lang-results {
  position: relative;
  min-block-size: 0;
  max-block-size: 16rem;
  overflow-y: auto;
  overscroll-behavior-y: contain;
}
.lang-results:not(:empty) {
  margin-block-start: .375rem;
  border-block-start: 1px solid var(--faint);
}

.lang-menu .lang-search {
  color: inherit;
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  outline: none;
}

.lang-menu .lang-search:hover,
.lang-menu .lang-search:focus,
.lang-menu .lang-search:focus-visible,
.lang-menu .lang-search:active {
  color: inherit;
  background: transparent;
  border: 0;
  box-shadow: none;
  outline: none;
}

.lang-menu .lang-search::selection {
  color: inherit;
  background: transparent;
}

.lang-menu .lang-item {
  min-height: var(--button-height);
  padding: .375rem .875rem;
  font-size: var(--type-control);
  line-height: 1.5;
  opacity: 0.9;
}

.lang-menu .lang-item:hover,
.lang-menu .lang-item:focus-visible,
.lang-menu .lang-item-active {
  color: var(--c-link-1);
  background: var(--wash);
  font-weight: 600;
  opacity: 1;
}

@media (pointer: coarse) {
  .lang-menu .lang-item {
    min-height: 2.75rem;
  }
}
</style>
