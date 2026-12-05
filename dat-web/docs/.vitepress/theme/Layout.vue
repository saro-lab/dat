<template>
  <div class="mb-16 @container/layout">
    <template v-if="redirecting"></template>

    <template v-else-if="localeIndex !== 'root'">
      <header class="masthead">
        <div class="site-shell masthead-inner">
          <div class="identity">
            <button v-if="hasMenu" type="button" class="hdr-btn menu-toggle" :aria-label="t('menu_docs')"
                    :aria-expanded="onMenu" aria-controls="site-menu" @click="onMenu = !onMenu">
              <svg class="hdr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                   stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
            </button>
            <a :href="root + '/'" class="wordmark" translate="no"><Logo class="brand-icon" />DAT</a>
          </div>

          <div class="masthead-actions">
            <nav class="masthead-links" :aria-label="t('menu_docs')">
              <a :href="root + '/intro'" class="hdr-btn docs-link">{{ t('menu_docs') }}</a>
              <a class="hdr-btn" href="https://github.com/saro-lab/dat" target="_blank" rel="noreferrer"
                 aria-label="GitHub" :title="'GitHub · ' + t('external_link')">
                <svg class="hdr-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                </svg>
              </a>
            </nav>
            <div class="display-controls">
              <button type="button" class="hdr-btn g-link-hover" :aria-label="t('dark_mode')" :title="t('dark_mode')"
                      :aria-pressed="isDark" @click="isDark = !isDark">
                <svg class="hdr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                     stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path v-if="isDark" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  <g v-else>
                    <circle cx="12" cy="12" r="4.5" />
                    <path d="M12 1.5v2.2M12 20.3v2.2M4.22 4.22l1.56 1.56M18.22 18.22l1.56 1.56M1.5 12h2.2M20.3 12h2.2M4.22 19.78l1.56-1.56M18.22 5.78l1.56-1.56" />
                  </g>
                </svg>
              </button>
              <SelectLanguage />
            </div>
          </div>
        </div>
      </header>

      <div class="site-shell" :class="{ 'document-layout': hasMenu }">
        <Menu v-if="hasMenu" v-model="onMenu" />
        <main v-if="hasPage" :class="{ 'document-page md': hasMenu }">
          <Content />
          <PageNav v-if="hasMenu" />
        </main>
        <div v-else class="flex-1 g-glass rd-box">
          <div class="pt-[9rem] pb-[10rem]">
            <div class="text-3xl text-center">404<br /><br />{{ t('page_not_found') }}</div>
          </div>
        </div>
      </div>
    </template>

    <div v-else class="g-frame pt-[9rem] pb-[10rem] text-center">
      <Logo class="w-14 h-14 mx-auto mb-5" />
      <div class="text-3xl">DAT</div>
      <div class="mt-8 flex flex-wrap justify-center gap-6">
        <a v-for="[code, name] in languages" :key="code" :href="`/${code}/`" class="g-link">{{ name }}</a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Content, inBrowser, useData, useRouter } from 'vitepress'
import { computed, onMounted, ref, watch } from 'vue'

import Logo from '../ui/Logo.vue'
import Menu from '../ui/Menu.vue'
import PageNav from '../ui/PageNav.vue'
import SelectLanguage from '../ui/SelectLanguage.vue'
import { syncThemeColor } from '../src/themeColor'
import { applyLanguage, languageList, useRoot, useTranslate } from '../src/langs'

const { t } = useTranslate()

const { page, frontmatter, isDark, localeIndex } = useData()

const root = useRoot()

const languages = Object.entries(languageList)

const hasPage = computed(() => !page.value.isNotFound)
const isHome = computed(() => hasPage.value && frontmatter.value.layout === 'home')
const hasMenu = computed(() => hasPage.value && !isHome.value)

const onMenu = ref(false)

const redirecting = ref(inBrowser && applyLanguage())

const router = useRouter()

router.onBeforeRouteChange = () => {
  onMenu.value = false
}

function scrollToHash() {
  if (!location.hash) {
    return
  }
  const el = document.getElementById(decodeURIComponent(location.hash.slice(1)))
  if (el) {
    el.scrollIntoView()
  }
}

router.onAfterRouteChange = () => {
  setTimeout(scrollToHash, 100)
}

onMounted(() => {
  watch([isDark, page], () => requestAnimationFrame(syncThemeColor), { immediate: true, flush: 'post' })
  if (page.value.isNotFound) {
    document.title = 'DAT'
  }
  requestAnimationFrame(() => requestAnimationFrame(scrollToHash))
})
</script>

<style scoped>
.site-shell {
  width: 100%;
  max-width: 58rem;
  margin-inline: auto;
  padding-inline: clamp(1rem, 3vw, 2rem);
}
.masthead {
  position: relative;
  z-index: 50;
  border-bottom: 1px solid var(--rule);
  background: var(--paper);
}
.masthead-inner,
.identity,
.masthead-actions,
.masthead-links,
.display-controls {
  display: flex;
  align-items: center;
}
.masthead-inner {
  min-height: 56px;
  flex-wrap: wrap;
  gap: .125rem .75rem;
}
.identity {
  gap: .375rem;
}
.wordmark {
  display: inline-flex;
  align-items: center;
  gap: .375rem;
  min-height: var(--button-height);
  color: var(--ink);
  font: 600 1rem/1 var(--sans);
  letter-spacing: -.025em;
}
.brand-icon {
  inline-size: 1em;
  block-size: 1em;
}
.masthead-actions {
  max-inline-size: 100%;
  margin-inline-start: auto;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: .125rem .375rem;
}
.masthead-links, .display-controls {
  gap: .125rem;
}
.docs-link {
  padding-inline: .375rem;
  font-size: var(--type-label);
  font-weight: 550;
}
.document-layout {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: clamp(1.25rem, 2.5vw, 1.75rem);
  padding-top: clamp(1.5rem, 3vw, 2.25rem);
}
.document-page {
  flex: 1;
  min-width: 0;
  max-width: 43rem;
}
@media (min-width: 60rem) {
  .menu-toggle { display: none; }
}
@media (max-width: 46rem) {
  .masthead-inner { min-height: 48px; column-gap: .375rem; padding-block: .125rem; }
  .masthead-actions { column-gap: .125rem; }
}
</style>
