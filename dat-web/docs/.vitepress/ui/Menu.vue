<template>
  <nav id="site-menu" class="g-menu" :aria-label="t('menu_docs')" :class="{ 'g-menu-on': onMenu }">
    <div class="g-menu-backdrop" @click="onMenu = false"></div>

    <div class="g-glass md rd-box g-menu-panel">
      <button type="button" class="g-menu-close g-link-hover" :aria-label="t('close')" @click="onMenu = false">
        <span aria-hidden="true">×</span>
      </button>

      <div class="menu-sections">
        <section
          v-for="section in navSections"
          :key="section.titleKey"
          class="menu-section"
          :class="{ flat: section.flat }"
        >
          <div class="menu-title">{{ t(section.titleKey) }}</div>
          <div class="menu-entries">
            <template v-for="entry in section.entries">
              <div v-if="isGroup(entry)" :key="entry.labelKey" class="menu-group">
                {{ t(entry.labelKey) }}
              </div>
              <div v-else-if="isExternal(entry)" :key="entry.external" class="menu-row">
                <a
                  :href="entry.external"
                  class="menu-item menu-out"
                  target="_blank"
                  rel="noreferrer"
                  :title="t('external_link')"
                >
                  <img
                    v-if="entry.icon"
                    class="menu-icon"
                    :class="{
                      'scale-[0.875]': entry.icon === '/logo/saro-lab.svg',
                      'scale-[1.375]': section.titleKey === 'menu_nabi_family',
                    }"
                    :src="entry.icon"
                    alt=""
                    width="16"
                    height="16"
                  />
                  <span class="menu-label">{{ entry.title || t(entry.titleKey!) }}</span>
                  <span translate="no" class="material-symbols-outlined menu-out-icon">open_in_new</span>
                </a>
              </div>
              <div v-else :key="entry.path" class="menu-row" :class="{ sub: entry.sub }">
                <a
                  :href="`${root}${entry.path}`"
                  class="menu-item"
                  :class="{ on: entry.path === currentPath }"
                  :aria-current="entry.path === currentPath ? 'page' : undefined"
                >
                  <img v-if="entry.icon" class="menu-icon" :src="entry.icon" alt="" width="16" height="16" />
                  <span class="menu-label">{{ entry.title || t(entry.titleKey!) }}</span>
                </a>
              </div>
            </template>
          </div>
        </section>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { isExternal, isGroup, useCurrentPath, useNavSections } from '../src/nav'
import { useRoot, useTranslate } from '../src/langs'

const onMenu = defineModel({
  type: Boolean,
  required: true,
})

const { t } = useTranslate()
const root = useRoot()
const navSections = useNavSections()
const currentPath = useCurrentPath()

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    onMenu.value = false
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<style scoped>
@reference 'tailwindcss';

.g-menu {
    .menu-title {
        @apply px-2 mb-1 text-sm font-semibold;
        color: var(--ink);
    }
    .menu-group {
        @apply px-2 mt-3 mb-1 text-xs font-semibold;
        color: var(--sub);
    }
    .menu-item {
        @apply flex items-center gap-1.5 px-2 py-1.5 text-sm leading-normal font-medium transition-colors duration-150;
        color: var(--c-text-2);
        border-inline-start: 2px solid transparent;
        text-decoration: none;

        &:hover {
            color: var(--c-text-1);
            background-color: color-mix(in srgb, currentColor 8%, transparent);
            text-decoration: none;
        }
    }
    .menu-item.on {
        @apply font-semibold;
        color: var(--c-link-1);
        border-inline-start-color: var(--c-link-1);
        background-color: var(--wash);
    }
    .menu-section:not(.flat) {
        .menu-entries {
            @apply ps-1.5;
        }
        .menu-item {
            @apply font-normal;
        }
        .menu-item.on {
            @apply font-medium;
        }
    }
    .menu-icon {
        @apply w-4 h-4 shrink-0;
    }
    .menu-label {
        @apply flex-1 min-w-0;
    }
    .menu-out-icon {
        @apply text-[0.85rem]! opacity-45;
    }
    .menu-row.sub {
        @apply ms-2 ps-1.5;
        border-inline-start: 1px solid color-mix(in srgb, currentColor 14%, transparent);
    }

    @variant min-[60rem] {
        @apply min-w-[13rem] max-w-[16rem];

        .g-menu-panel {
            padding: 0;
            padding-inline-end: 1rem;
            border: 0 !important;
            border-inline-end: 1px solid var(--rule) !important;
            background: transparent;
        }
        .g-menu-backdrop,
        .g-menu-close {
            @apply hidden;
        }
        .menu-section + .menu-section {
            @apply mt-4 pt-4;
            border-top: var(--divider);
        }
    }

    @variant max-[60rem] {
        &:not(.g-menu-on) {
            @apply hidden;
        }
        @apply fixed inset-0 z-70 flex items-start justify-center pt-[9vh] px-4;

        .g-menu-backdrop {
            @apply absolute inset-0;
            background-color: rgba(0, 0, 0, 0.35);
            animation: g-menu-fade 0.18s ease-out;
        }
        .g-menu-panel {
            @apply relative m-0! w-full max-w-[36rem] max-h-[78vh] overflow-y-auto border!;
            background: var(--paper);
            animation: g-menu-pop 0.18s ease-out;
        }
        .g-menu-close {
            @apply sticky top-0 float-end -me-1 cursor-pointer text-2xl;
            width: 2.5rem;
            height: 2.5rem;
            color: var(--ink);
            background: var(--paper);
        }

        .menu-sections {
            @apply grid grid-cols-2 gap-x-6 gap-y-5;
        }
        .menu-item {
            @apply py-1.5 text-[0.86rem];
        }
    }
    @variant max-[40rem] {
        .menu-sections {
            @apply grid-cols-1 gap-y-4;
        }
        .menu-section + .menu-section {
            @apply pt-4;
            border-top: var(--divider);
        }
        .menu-item {
            @apply text-[0.92rem];
        }
    }
}

@keyframes g-menu-pop {
    from {
        opacity: 0;
        transform: translateY(6px) scale(0.98);
    }
}
@keyframes g-menu-fade {
    from {
        opacity: 0;
    }
}
@media (prefers-reduced-motion: reduce) {
    .g-menu .g-menu-panel,
    .g-menu .g-menu-backdrop {
        animation: none;
    }
}
</style>
