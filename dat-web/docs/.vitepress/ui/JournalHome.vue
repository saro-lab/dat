<script setup lang="ts">
import { ref } from 'vue'
import DatExample from './DatExample.vue'
import ServiceNetwork from './ServiceNetwork.vue'
import { useRoot, useTranslate } from '../src/langs'
import { getAllLibraries } from '../src/libs'

defineProps<{
  copy: {
    description: string
    quantumTitle: string
    quantumNote: string
    sessionUse: string
    sdk: string
    demoTitle: string
    start: string
    startNote: string
    specification: string
    structure: string
    wireNote: string
    flow: string
    certificates: string
    flowNote: string
  }
  fields: { name: string; type: string; note: string }[]
  features: { title: string; desc: string }[]
}>()

const root = useRoot()
const { t } = useTranslate()
const libraries = getAllLibraries()
const highlightedField = ref('')
</script>

<template>
  <article class="journal">
    <header id="home-heading" class="intro">
      <div class="intro-heading">
        <h1><bdi lang="en" translate="no">Distributed Access Token</bdi></h1>
        <p class="description">{{ copy.description }}</p>
      </div>
      <aside id="signatures" class="signature-note" :aria-label="copy.quantumTitle">
        <svg class="note-seal" viewBox="0 0 20 24" fill="none" stroke="currentColor" stroke-width="1.25"
             stroke-linejoin="round" aria-hidden="true" focusable="false">
          <path d="m6.5 13-1 8 4.5-2.7 4.5 2.7-1-8" />
          <circle cx="10" cy="8.5" r="6" /><circle cx="10" cy="8.5" r="3.4" />
        </svg>
        <div>
          <a class="note-title" :href="root + '/spec/dat-certificate#ml-dsa'" :title="copy.quantumNote">{{ copy.quantumTitle }}</a>
          <a href="https://csrc.nist.gov/pubs/fips/204/final" class="standard-link" dir="ltr">NIST FIPS 204 <span aria-hidden="true">↗</span></a>
        </div>
      </aside>
      <p class="session-use">{{ copy.sessionUse }}</p>
      <nav id="sdk" class="sdk-nav" aria-labelledby="sdk-heading">
        <h2 id="sdk-heading">{{ copy.sdk }}</h2>
        <ul class="sdk-links">
          <li v-for="library in libraries" :key="library.link">
            <a :href="root + library.link + '#quick-start'"><bdi>{{ library.languages.join(' / ') }}</bdi></a>
          </li>
        </ul>
      </nav>
    </header>

    <section id="service-network" aria-labelledby="network-heading">
      <h2 id="network-heading" class="section-heading">{{ t('network_title') }}</h2>
      <ServiceNetwork />
      <div class="flow-actions">
        <div class="flow-choice">
          <p>{{ t('home_apply_note') }}</p>
          <a class="flow-button apply-button" :href="root + '/ai-coding'">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 3 2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z M20 2v4m-2-2h4" />
            </svg>
            {{ t('home_apply_action') }}
          </a>
        </div>
        <div class="flow-choice">
          <p>{{ t('home_learn_note') }}</p>
          <a class="flow-button" :href="root + '/intro'">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 6c-3-2-6-2.5-10-2v14c4-.5 7 0 10 2 3-2 6-2.5 10-2V4c-4-.5-7 0-10 2Zm0 0v14" />
            </svg>
            {{ t('home_learn_action') }}
          </a>
        </div>
      </div>
    </section>

    <section id="demo" aria-labelledby="demo-heading">
      <h2 id="demo-heading" class="section-heading">{{ copy.demoTitle }}</h2>
      <DatExample />
    </section>

    <section id="tokens" class="wire-section" aria-labelledby="field-heading">
      <h2 id="field-heading" class="section-heading">{{ copy.structure }}</h2>
      <div>
        <p class="section-copy">{{ copy.wireNote }}</p>
        <code class="wire" dir="ltr">
          <template v-for="(field, index) in fields" :key="field.name">
            <b v-if="index" aria-hidden="true">.</b><a
              :href="'#field-' + field.name"
              @pointerenter="highlightedField = field.name" @pointerleave="highlightedField = ''"
              @focus="highlightedField = field.name" @blur="highlightedField = ''"
            >{{ field.name }}</a>
          </template>
        </code>
        <a class="text-link" :href="root + '/spec/dat'">{{ copy.specification }} <span aria-hidden="true">→</span></a>
      </div>
      <dl class="fields">
        <div v-for="field in fields" :id="'field-' + field.name" :key="field.name" :class="{ highlighted: highlightedField === field.name }">
          <dt dir="ltr">{{ field.name }}</dt>
          <dd>{{ field.note }} <small dir="auto">{{ field.type }}</small></dd>
        </div>
      </dl>
    </section>

    <section id="flow" class="flow-section" aria-labelledby="flow-heading">
      <h2 id="flow-heading" class="section-heading">{{ copy.flow }}</h2>
      <p class="section-copy">{{ copy.certificates }}</p>
      <a class="text-link" :href="root + '/intro'" :title="copy.startNote">{{ copy.start }} <span aria-hidden="true">→</span></a>
      <slot name="flow" />
      <p class="section-copy">{{ copy.flowNote }}</p>
      <dl class="features">
        <div v-for="feature in features" :key="feature.title"><dt>{{ feature.title }}</dt><dd>{{ feature.desc }}</dd></div>
      </dl>
    </section>
  </article>
</template>

<style scoped>
.journal {
  --type-body: .875rem;
  --type-code: .8125rem;
  color: var(--body);
  font-family: var(--sans);
  font-size: var(--type-body);
  overflow-wrap: anywhere;
}
.journal :where(section, nav, [id]) { scroll-margin-top: 1rem }
.journal :where(h1, h2, p, dl, dd) { margin: 0 }
.journal h2 {
  color: var(--ink);
  font: 600 1.0625rem/1.45 var(--sans);
  letter-spacing: -.012em;
}
.section-heading {
  display: flex;
  align-items: center;
  gap: .8rem;
  margin-block-end: 1rem;
}
.section-heading::after {
  content: '';
  flex: 1 1 2rem;
  border-block-start: 1px solid var(--rule);
}
.intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) fit-content(13rem);
  column-gap: clamp(1rem, 3vw, 2rem);
  padding-block-start: clamp(1rem, 2vw, 1.65rem);
}
.intro-heading, .session-use { grid-column: 1 }
.intro h1 {
  color: var(--ink);
  font: 600 1rem/1.45 var(--sans);
  letter-spacing: -.015em;
}
.intro .description { margin-block-start: .2rem; font: 400 var(--type-body)/1.7 var(--sans) }
.journal:lang(ko) :is(.intro, .section-copy, .features, .fields dd, .flow-actions) { word-break: keep-all }
.session-use {
  margin-block: .65rem .4rem;
  color: var(--sub);
  font-size: var(--type-body);
  line-height: 1.65;
}
.signature-note {
  position: relative;
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: start;
  display: grid;
  grid-template-columns: 1rem minmax(0, 1fr);
  align-items: center;
  gap: .55rem;
  padding-block: .55rem;
  padding-inline: .7rem 1rem;
  border: 1px solid var(--rule);
  border-radius: .2rem;
  background: var(--ivory);
}
.signature-note::after {
  content: '';
  position: absolute;
  inset-block-start: -1px;
  inset-inline-end: -1px;
  width: .5rem;
  height: .5rem;
  background: linear-gradient(45deg, var(--faint) 46%, var(--rule) 49% 56%, var(--paper) 58%);
}
.signature-note:dir(rtl)::after { transform: scaleX(-1) }
.note-seal { width: 1rem; height: 1.2rem; color: var(--accent) }
.note-title { display: block; color: var(--ink); font: 600 var(--type-label)/1.45 var(--sans) }
.note-title:hover { text-decoration: underline; text-underline-offset: .2em }
.standard-link, .sdk-links a, .text-link {
  color: var(--c-link-1);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-decoration-color: color-mix(in srgb, currentColor 45%, transparent);
  text-underline-offset: .2em;
}
.standard-link { display: inline-block; color: var(--sub); font: var(--type-meta)/1.5 var(--sans); white-space: nowrap }
.sdk-nav, .sdk-links {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
}
.sdk-nav { grid-column: 1 / -1; gap: .15rem .85rem }
.sdk-nav h2 { font: 600 var(--type-meta)/1.55 var(--sans); letter-spacing: 0 }
.sdk-links { gap: .05rem 1rem; padding: 0; margin: 0; list-style: none }
.sdk-links a { display: inline-block; padding-block: .2rem; font-size: var(--type-code); line-height: 1.45 }
.journal a:hover { text-decoration-color: currentColor }
#service-network, #demo { margin-block-start: clamp(1.5rem, 3vw, 2rem) }
.flow-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-block-start: 1.25rem;
}
.flow-choice {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: .65rem;
  padding-inline: 1rem;
  color: var(--body);
  text-align: center;
}
.flow-choice + .flow-choice { border-inline-start: 1px solid var(--rule) }
.flow-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .45rem;
  max-inline-size: 100%;
  min-block-size: var(--button-height);
  margin-block-start: auto;
  padding: .4rem 1rem;
  border: 1px solid var(--field-border);
  border-radius: .25rem;
  background: var(--field);
  color: var(--ink);
  font: 600 var(--type-control)/1.5 var(--sans);
}
.flow-button:hover { background: var(--field-hover); border-color: var(--field-border-hover) }
.apply-button { color: var(--primary-text); background: var(--primary); border-color: var(--primary-border) }
.apply-button:hover { background: var(--primary-hover); border-color: var(--primary-border-hover) }
.flow-button svg {
  width: 1rem;
  height: 1rem;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.text-link {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  margin-top: .65rem;
  padding-block: .15rem;
  font-size: var(--type-label);
  font-weight: 550;
}
.wire-section {
  display: grid;
  grid-template-columns: minmax(0, 1.03fr) minmax(0, 1fr);
  gap: 1rem clamp(1.5rem, 4vw, 3rem);
}
.wire-section, .flow-section { margin-block-start: clamp(2rem, 4vw, 3rem) }
.wire-section > .section-heading { grid-column: 1 / -1; margin: 0 }
.section-copy { color: var(--sub); font-size: var(--type-body); line-height: 1.75 }
.wire { display: block; margin-top: .75rem; font: var(--type-body)/1.55 var(--mono); color: var(--pine) }
.wire a:hover, .wire a:focus-visible { text-decoration: underline }
.wire b { color: var(--sub) }
.fields > div { display: grid; grid-template-columns: minmax(5.7rem, 25%) minmax(0, 1fr); gap: .8rem; align-items: baseline; padding: .45rem 0; border-bottom: 1px solid var(--faint) }
.fields > div:first-child { padding-top: 0 }
.fields > div:last-child { border: 0 }
.fields > :is(.highlighted, :target) { background: var(--wash) }
.fields dt { color: var(--pine); font: 550 var(--type-code)/1.5 var(--mono) }
.fields dd { color: var(--body); font-size: var(--type-body); line-height: 1.65 }
.fields small { display: block; margin-top: .1rem; color: var(--sub); font: var(--type-meta)/1.5 var(--mono) }
.flow-section .section-copy { max-width: 76ch }
.features { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 1.2rem; gap: 1rem 2rem }
.features > div { padding-top: .65rem; border-top: 1px solid var(--faint) }
.features dt { color: var(--ink); font-weight: 600 }
.features dd { margin-top: .2rem; color: var(--sub); font-size: var(--type-body); line-height: 1.7 }
.journal a:focus-visible { outline: 2px solid var(--c-link-1); outline-offset: 3px }
@media (max-width: 660px) {
  .wire-section, .features, .flow-actions { grid-template-columns: minmax(0, 1fr) }
  .flow-actions { gap: 1rem }
  .flow-choice + .flow-choice { padding-block-start: 1rem; border-inline-start: 0; border-block-start: 1px solid var(--faint) }
  .sdk-links { column-gap: .85rem }
}
@media (max-width: 32rem) {
  .intro { grid-template-columns: minmax(0, 1fr) }
  .signature-note {
    grid-area: auto;
    justify-self: end;
    max-inline-size: 100%;
    margin-block-start: .4rem;
    padding-block: .35rem;
  }
}
@media (max-width: 25rem) {
  .intro { padding-block-start: .8rem }
  .session-use { margin-block: .45rem .3rem; line-height: 1.55 }
  .sdk-nav { display: block }
  .sdk-nav h2, .sdk-links { display: inline }
  .sdk-nav h2, .sdk-links li { margin-inline-end: .65rem }
  .sdk-links li { display: inline-block }
  .sdk-links a { padding-block: .08rem }
}
</style>
