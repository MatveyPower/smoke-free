<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { t, units } from './i18n'

const dialog = ref<HTMLDialogElement>()
const sec = ref(0)
const cycle = computed(() => sec.value % 10)
const still = matchMedia('(prefers-reduced-motion: reduce)')
const scale = computed(() =>
  still.matches
    ? 1
    : 0.66 + 0.34 * Math.min(cycle.value / 4, (10 - cycle.value) / 6),
)
let timer: number
function stop() {
  clearInterval(timer)
}
function open() {
  stop()
  sec.value = 0
  const began = Date.now()
  timer = window.setInterval(() => {
    sec.value = Math.min(60, (Date.now() - began) / 1000)
    if (sec.value >= 60) stop()
  }, 80)
  dialog.value?.showModal()
}
onUnmounted(stop)
</script>
<template>
  <button class="relief" id="exercise" @click="open">
    <svg><use href="#wind" /></svg
    ><span
      ><b>{{ t('urge') }}</b
      ><small>{{ t('minute') }}</small></span
    ><svg viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
  </button>
  <Teleport to="body"
    ><dialog ref="dialog" @close="stop" id="session">
      <div class="row">
        <h2>{{ t('minute') }}</h2>
        <button class="close" @click="dialog?.close()" :aria-label="t('close')">
          ×
        </button>
      </div>
      <p>{{ t('pace') }}</p>
      <div class="orb" :style="{ '--scale': scale }">
        <b id="phase">{{
          t(sec >= 60 ? 'done' : cycle < 4 ? 'inhale' : 'exhale')
        }}</b
        ><span id="timer">{{ Math.ceil(60 - sec) }} {{ units[3] }}</span>
      </div>
      <button id="finish" @click="dialog?.close()" class="primary">
        {{ t('end') }}
      </button>
    </dialog></Teleport
  >
</template>
