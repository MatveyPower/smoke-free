<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { t } from './i18n'
import Tabby from './Tabby.vue'

const dialog = ref<HTMLDialogElement>()
const start = defineModel<Date>({ required: true })
const emit = defineEmits<{ pet: [] }>()
const previous = ref<Date>()
const cancel = ref<HTMLButtonElement>()
const mood = ref('')
let timer: number
function open() {
  previous.value = undefined
  mood.value = ''
  dialog.value?.showModal()
}
function confirm() {
  if (previous.value) {
    start.value = previous.value
    dialog.value?.close()
    return
  }
  previous.value = start.value
  start.value = new Date()
  mood.value = 'down'
  cancel.value?.focus()
  timer = window.setTimeout(() => (mood.value = 'purr'), 2600)
}
function close() {
  clearTimeout(timer)
  if (previous.value) emit('pet')
}
onUnmounted(() => clearTimeout(timer))
</script>
<template>
  <button id="reset" @click="open" class="reset">
    <svg viewBox="0 0 24 24"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7" /></svg
    ><span>{{ t('reset') }}</span>
  </button>
  <dialog
    ref="dialog"
    @close="close"
    id="restart"
    aria-labelledby="question"
    aria-describedby="explain"
  >
    <div id="portrait" :class="mood"><Tabby /></div>
    <h2 id="question">{{ t(previous ? 'fresh' : 'question') }}</h2>
    <p id="explain">{{ t(previous ? 'support' : 'explain') }}</p>
    <button
      id="cancel"
      ref="cancel"
      @click="dialog?.close()"
      class="primary"
      autofocus
    >
      {{ t(previous ? 'go' : 'cancel') }}
    </button>
    <button id="confirm" @click="confirm" class="reset">
      {{ t(previous ? 'undo' : 'reset') }}
    </button>
  </dialog>
</template>
