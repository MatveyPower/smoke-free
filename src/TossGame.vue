<script setup lang="ts">
import { ref, computed } from 'vue'
import { t, days, locale } from './i18n'
import { localDay } from './progress'

const dialog = ref<HTMLDialogElement>()
const { today } = defineProps<{ today: string }>()
const cig = ref<HTMLButtonElement>()
const bin = ref<SVGSVGElement>()
let drag: { x: number; y: number; id: number } | undefined
let flying = false
const tossKey = 'smoke-free-toss-'
const hasToss = (d: Date) => localStorage.getItem(tossKey + localDay(d)) === '1'
const last = ref('')
const won = computed(
  () => last.value === today || localStorage.getItem(tossKey + today) === '1',
)
function offset(n: number) {
  const d = new Date(today + 'T12:00')
  d.setDate(d.getDate() + n)
  return d
}
const streak = computed(() => {
  let count = 0
  while (hasToss(offset((won.value ? 0 : -1) - count))) count++
  return count
})
const week = computed(() =>
  Array.from({ length: 7 }, (_, i) => {
    const date = offset(i - 6)
    return { date, hit: i === 6 ? won.value : hasToss(date) }
  }),
)
function resetDrag() {
  drag = undefined
  cig.value!.style.translate = ''
}
function toss() {
  if (flying || hasToss(new Date())) return
  flying = true
  const from = cig.value!.getBoundingClientRect(),
    to = bin.value!.getBoundingClientRect()
  const dx = to.left + to.width / 2 - from.left - from.width / 2
  const dy = to.top + 16 - from.top - from.height / 2
  const thrown = localDay(new Date())
  localStorage.setItem(tossKey + thrown, '1')
  const duration = matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 0
    : 580
  const animation = cig.value!.animate(
    [
      { translate: '0px 0px', rotate: '0deg', scale: 1 },
      {
        translate: dx / 2 + 'px ' + (dy - 48) + 'px',
        rotate: '200deg',
        scale: 0.7,
        offset: 0.65,
      },
      { translate: dx + 'px ' + dy + 'px', rotate: '360deg', scale: 0.05 },
    ],
    { duration, easing: 'ease-in-out', composite: 'add' },
  )
  animation.finished.finally(() => {
    resetDrag()
    flying = false
    last.value = thrown
  })
}
function down(e: PointerEvent) {
  if (flying || !e.isPrimary || e.button !== 0) return
  cig.value!.setPointerCapture(e.pointerId)
  drag = { x: e.clientX, y: e.clientY, id: e.pointerId }
}
function move(e: PointerEvent) {
  if (drag?.id === e.pointerId)
    cig.value!.style.translate =
      e.clientX - drag.x + 'px ' + (e.clientY - drag.y) + 'px'
}
function up(e: PointerEvent) {
  if (drag?.id !== e.pointerId) return
  const r = bin.value!.getBoundingClientRect()
  const tap = Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 10
  drag = undefined
  if (
    tap ||
    (e.clientX >= r.left - 14 &&
      e.clientX <= r.right + 14 &&
      e.clientY >= r.top - 12 &&
      e.clientY <= r.bottom)
  )
    toss()
  else resetDrag()
}
</script>
<template>
  <button id="play" @click="dialog?.showModal()">
    <svg viewBox="0 0 24 24">
      <path d="M4 7h16M9 4h6M6 7l1 14h10l1-14M10 11v6m4-6v6" /></svg
    ><span
      ><b>{{ t('game') }}</b
      ><small id="status">{{
        won ? '✓ ' + t('done') + ' · ' + days(streak) : t('invite')
      }}</small></span
    ><svg viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
  </button>
  <Teleport to="body"
    ><dialog ref="dialog" @close="resetDrag" id="game">
      <div class="row">
        <h2>{{ t('game') }}</h2>
        <button class="close" @click="dialog?.close()" :aria-label="t('close')">
          ×
        </button>
      </div>
      <p id="tip" role="status">{{ t(won ? 'win' : 'tip') }}</p>
      <div class="scene">
        <svg id="bin" ref="bin" viewBox="0 0 120 135" aria-hidden="true">
          <ellipse
            cx="60"
            cy="122"
            rx="57"
            ry="9"
            fill="#387558"
            opacity=".22"
          />
          <path fill="#15645a" d="M12 19h96l-11 93c-1 16-73 16-74 0z" />
          <path fill="#298e76" d="M12 19h73l-9 102q-50 4-53-9z" />
          <ellipse cx="60" cy="19" rx="54" ry="16" fill="#42ae8e" />
          <ellipse cx="60" cy="18" rx="47" ry="11" fill="#103f3d" />
          <path fill="#edffcd" d="M57 89Q29 68 78 52q4 35-17 37l7-21z" />
        </svg>
        <button
          id="cig"
          ref="cig"
          :hidden="won"
          @pointerdown="down"
          @pointermove="move"
          @pointerup="up"
          @pointercancel="resetDrag"
          @click="!$event.detail && toss()"
          :aria-label="t('invite')"
        ></button>
        <div id="flower" :hidden="!won">✿</div>
      </div>
      <div class="row">
        <b>{{ t('week') }}</b
        ><span id="streak">{{ t('streak') }} · {{ days(streak) }}</span>
      </div>
      <div id="week">
        <span
          v-for="{ date, hit } in week"
          :key="date.getTime()"
          :aria-label="
            date.toLocaleDateString(locale) + (hit ? ' ' + t('done') : '')
          "
          >{{ date.toLocaleDateString(locale, { weekday: 'short' })
          }}<b :class="{ won: hit }">{{ hit ? '✿' : '·' }}</b></span
        >
      </div>
    </dialog></Teleport
  >
</template>
