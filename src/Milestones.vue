<script setup lang="ts">
import { ref, computed } from 'vue'
import { t, duration, days, units } from './i18n'

const dialog = ref<HTMLDialogElement>()
const { seconds } = defineProps<{ seconds: number }>()
const milestones = [1, 6, 12, 24, 72, 168, 336, 720, 1440, 2160, 4320, 8760]
const goal = computed(() => milestones.find((h) => h * 3600 > seconds))
const fraction = computed(() =>
  goal.value ? seconds / (goal.value * 3600) : 1,
)
const label = (h: number) => (h < 24 ? h + ' ' + units.value[1] : days(h / 24))
const next = computed(() =>
  goal.value ? t('target') + ' · ' + label(goal.value) : t('done') + ' ✓',
)
</script>
<template>
  <section class="goals">
    <div class="row">
      <h2>{{ t('goals') }}</h2>
      <button id="all" @click="dialog?.showModal()">
        <span>{{ t('all') }}</span> ›
      </button>
    </div>
    <div class="row">
      <b id="next">{{ next }}</b
      ><span id="percent">{{ Math.floor(fraction * 100) }}%</span>
    </div>
    <progress id="bar" :value="fraction" :aria-label="next" max="1"></progress>
    <p id="left">
      {{
        goal
          ? t('remaining') + ' ' + duration(goal * 3600 - seconds)
          : days(Math.floor(seconds / 86400))
      }}
    </p>
  </section>
  <dialog ref="dialog" id="awards">
    <div class="row">
      <h2>{{ t('goals') }}</h2>
      <button class="close" @click="dialog?.close()" :aria-label="t('close')">
        ×
      </button>
    </div>
    <div id="list">
      <div
        v-for="h in milestones"
        :key="h"
        class="row"
        :class="{ done: seconds >= h * 3600 }"
      >
        <span>{{ label(h) }}</span
        ><span>{{
          seconds >= h * 3600 ? '✓ ' + t('done') : duration(h * 3600 - seconds)
        }}</span>
      </div>
    </div>
  </dialog>
</template>
