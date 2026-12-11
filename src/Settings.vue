<script setup lang="ts">
import { ref } from 'vue'
import { t } from './i18n'
import { dateField, type Budget } from './progress'

const dialog = ref<HTMLDialogElement>()
const start = defineModel<Date>('start', { required: true })
const budget = defineModel<Budget>('budget', { required: true })
const draft = ref({ ...budget.value })
const date = ref('')
const limit = ref('')
function open() {
  draft.value = { ...budget.value }
  date.value = dateField(start.value)
  limit.value = dateField(new Date())
  dialog.value?.showModal()
}
function save() {
  if (date.value !== dateField(start.value)) start.value = new Date(date.value)
  budget.value = { ...draft.value }
  dialog.value?.close()
}
defineExpose({ open })
</script>
<template>
  <dialog ref="dialog" id="prefs">
    <form @submit.prevent="save" id="form">
      <div class="row">
        <h2>{{ t('settings') }}</h2>
        <button
          class="close"
          @click="dialog?.close()"
          type="button"
          :aria-label="t('close')"
        >
          ×
        </button>
      </div>
      <label
        ><span>{{ t('start') }}</span
        ><input
          id="date"
          v-model="date"
          :max="limit"
          type="datetime-local"
          required
      /></label>
      <label
        ><span>{{ t('daily') }}</span
        ><input
          id="daily"
          v-model="draft.daily"
          type="number"
          inputmode="numeric"
          min="1"
          max="500"
          required
      /></label>
      <label
        ><span>{{ t('pack') }}</span
        ><input
          id="pack"
          v-model="draft.pack"
          type="number"
          inputmode="numeric"
          min="1"
          max="500"
          required
      /></label>
      <label
        ><span>{{ t('price') }}</span
        ><input
          id="price"
          v-model="draft.price"
          type="number"
          step=".01"
          min="0"
          max="9999999"
          inputmode="decimal"
          required
      /></label>
      <label
        ><span>{{ t('currency') }}</span
        ><select id="currency" v-model="draft.currency">
          <option>₽</option>
          <option>€</option>
          <option>$</option>
          <option>£</option>
          <option>₸</option>
        </select></label
      >
      <p>{{ t('estimate') }}</p>
      <button class="primary">{{ t('save') }}</button>
    </form>
  </dialog>
</template>
