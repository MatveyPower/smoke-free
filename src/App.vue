<script setup lang="ts">
import { computed, ref, onUnmounted } from 'vue'
import { languages, locale, dayUnit, t, units } from './i18n'
import { useProgress, pad } from './progress'
import Tabby from './Tabby.vue'
import Settings from './Settings.vue'
import TossGame from './TossGame.vue'
import Breathing from './Breathing.vue'
import Restart from './Restart.vue'
import Milestones from './Milestones.vue'
const { start, budget, seconds, count, money, today } = useProgress()
const settings = ref<InstanceType<typeof Settings>>()
const d = computed(() => Math.floor(seconds.value / 86400))
const clock = computed(() => [
  Math.floor(seconds.value / 3600) % 24,
  Math.floor(seconds.value / 60) % 60,
  seconds.value % 60,
])
const since = computed(() =>
  start.value.toLocaleDateString(locale.value, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }),
)
const purr = ref(false)
let timeout: number
function petCat() {
  clearTimeout(timeout)
  purr.value = true
  timeout = window.setTimeout(() => (purr.value = false), 1250)
}
onUnmounted(() => clearTimeout(timeout))
</script>
<template>
  <svg width="0" height="0" style="position: absolute" aria-hidden="true">
    <defs>
      <symbol id="wind" viewBox="0 0 24 24">
        <path
          d="M2 8h10a3 3 0 1 0-3-3M1 12h18a3 3 0 1 0-3-3M4 16h9a3 3 0 1 1-3 3"
        />
      </symbol>
      <symbol id="gear" viewBox="0 0 24 24">
        <path
          d="m10 2-.7 2.4-2 .99-2.5-.55-2 3.6L4.5 10v4l-1.7 1.6 2 3.6 2.5-.55 2 .99L10 22h4l.7-2.36 2-.99 2.5.55 2-3.6-1.7-1.6v-4l1.7-1.6-2-3.6-2.5.55-2-.99L14 2z"
        />
        <circle cx="12" cy="12" r="3.3" />
      </symbol>
      <symbol id="pen" viewBox="0 0 24 24">
        <path d="m3 21 5-1 13-13-4-4L4 16zM14 6l4 4" />
      </symbol>
    </defs>
  </svg>
  <main>
    <header>
      <div class="brand">
        <svg><use href="#wind" /></svg><span>{{ t('brand') }}</span>
      </div>
      <label class="lang"
        ><svg viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <ellipse cx="12" cy="12" rx="4" ry="10" />
          <path d="M2 12h20" />
        </svg>
        <select v-model="locale" id="language" :aria-label="t('language')">
          <option v-for="l in languages" :key="l" :value="l">
            {{ l.toUpperCase() }}
          </option>
        </select></label
      >
      <button
        id="settings"
        @click="settings?.open()"
        :aria-label="t('settings')"
      >
        <svg><use href="#gear" /></svg>
      </button>
    </header>
    <section class="hero">
      <div class="tag">
        <i></i><span>{{ t('free') }}</span>
      </div>
      <h1>
        <span id="days">{{ d }}</span> <span id="unit">{{ dayUnit(d) }}</span>
      </h1>
      <div id="clock">
        <template v-for="(n, i) in clock" :key="i"
          ><em v-if="i">:</em
          ><span
            >{{ pad(n) }} <small>{{ units[i + 1] }}</small></span
          ></template
        >
      </div>
      <button id="edit" @click="settings?.open()" :aria-label="t('edit')">
        <span id="since">{{ t('since') + ' ' + since }}</span
        ><svg><use href="#pen" /></svg>
      </button>
      <button id="pet" @click="petCat" :class="{ purr }" :aria-label="t('pet')">
        <Tabby />
      </button>
    </section>
    <div class="stats">
      <button id="cash" @click="settings?.open()">
        <svg viewBox="0 0 24 24">
          <path
            d="M20 9V7H5a2 2 0 0 1 0-4h13v4M3 5v14q0 2 2 2h15v-5M21 11h-5a2 2 0 0 0 0 5h5z"
          /></svg
        ><span>{{ t('saved') }}</span
        ><strong id="money">{{
          '≈ ' + money.toLocaleString(locale) + ' ' + budget.currency
        }}</strong>
      </button>
      <button id="count" @click="settings?.open()">
        <svg viewBox="0 0 24 24">
          <path
            d="M3 3l18 18M12 16H2v-4h6m7 0h3v3m3-3v4M21 9c0-6-5-2-5-7M17 9c0-3-5-1-5-6M6 12v4"
          /></svg
        ><span>{{ t('skipped') }}</span
        ><strong id="number">{{
          '≈ ' + Math.floor(count).toLocaleString(locale)
        }}</strong>
      </button>
    </div>
    <div class="actions"><TossGame :today="today" /><Breathing /></div>
    <Milestones :seconds="seconds" /><Restart v-model="start" @pet="petCat" />
    <footer>{{ t('local') }}</footer>
  </main>
  <Settings ref="settings" v-model:start="start" v-model:budget="budget" />
</template>
