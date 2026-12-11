import { computed, ref, onUnmounted, watch } from 'vue'
const startKey = 'smoke-free-start'
const budgetKey = 'smoke-free-budget'
const defaults = { daily: 15, pack: 20, price: 200, currency: '₽' }
export type Budget = typeof defaults
function loadBudget(): Budget {
  try {
    const { daily, pack, price, currency } = JSON.parse(
      localStorage.getItem(budgetKey) ?? '{}',
    )
    if (
      Number.isInteger(daily) &&
      daily > 0 &&
      Number.isInteger(pack) &&
      pack > 0 &&
      Number.isFinite(price) &&
      price >= 0 &&
      typeof currency === 'string'
    )
      return { daily, pack, price, currency }
  } catch {
    /* Invalid local settings fall back to defaults. */
  }
  return { ...defaults }
}
export const pad = (n: number) => String(n).padStart(2, '0')
export const localDay = (d: Date) =>
  [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join('-')
export const dateField = (d: Date) =>
  localDay(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes())
export function useProgress() {
  const now = ref(Date.now())
  const saved = Date.parse(localStorage.getItem(startKey) ?? '')
  const start = ref(new Date(saved <= now.value ? saved : now.value))
  const budget = ref(loadBudget())
  watch(start, (date) => localStorage.setItem(startKey, date.toISOString()), {
    immediate: true,
    flush: 'sync',
  })
  watch(budget, (b) => localStorage.setItem(budgetKey, JSON.stringify(b)))
  const timer = setInterval(() => (now.value = Date.now()), 1000)
  onUnmounted(() => clearInterval(timer))
  const seconds = computed(() =>
    Math.max(0, Math.floor((now.value - start.value.getTime()) / 1000)),
  )
  const count = computed(() => (seconds.value / 86400) * budget.value.daily)
  const money = computed(() =>
    Math.floor((count.value * budget.value.price) / budget.value.pack),
  )
  const today = computed(() => localDay(new Date(now.value)))
  return { start, budget, seconds, count, money, today }
}
