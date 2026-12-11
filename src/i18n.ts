import { ref, computed, watchEffect } from 'vue'

const copy = {
  pet: ['Погладить котика', 'Pet the cat', 'Caresser le chat'],
  reset: ['Обнулить счётчик', 'Reset counter', 'Remettre à zéro'],
  question: ['Начать отсчёт заново?', 'Start again?', 'Repartir de zéro ?'],
  explain: [
    'Время, экономия и достижения начнутся с нуля. Настройки и серия бросков сохранятся.',
    'Time, savings and milestones will reset. Settings and your toss streak will stay.',
    'Le temps, les économies et les étapes seront remis à zéro. Tes réglages et ta série de lancers seront conservés.',
  ],
  cancel: ['Отмена', 'Cancel', 'Annuler'],
  fresh: ['Начинаем заново', 'A fresh start', 'Un nouveau départ'],
  support: [
    'Ты уже знаешь, как начать. Я рядом.',
    'You know how to start. I’m here with you.',
    'Tu sais déjà comment commencer. Je suis là.',
  ],
  undo: ['Вернуть прежний счётчик', 'Undo reset', 'Annuler la remise à zéro'],
  go: ['Продолжить', 'Continue', 'Continuer'],
  title: [
    'Дыши — дни без курения',
    'Breathe — smoke-free days',
    'Respire — jours sans tabac',
  ],
  brand: ['Дыши', 'Breathe', 'Respire'],
  language: ['Язык', 'Language', 'Langue'],
  settings: ['Настройки', 'Settings', 'Réglages'],
  close: ['Закрыть', 'Close', 'Fermer'],
  free: ['Без курения', 'Smoke-free', 'Sans tabac'],
  since: ['С', 'Since', 'Depuis'],
  edit: ['Изменить дату', 'Edit start date', 'Modifier la date'],
  saved: ['Сэкономлено', 'Money saved', 'Économies'],
  skipped: ['Не выкурено сигарет', 'Cigarettes skipped', 'Cigarettes évitées'],
  urge: ['Тянет курить?', 'Feeling an urge?', 'Envie de fumer ?'],
  minute: [
    'Минута дыхания',
    'One minute of breathing',
    'Une minute pour respirer',
  ],
  pace: [
    'Дыши в удобном ритме. Если некомфортно, остановись.',
    'Breathe at your own pace. Stop if uncomfortable.',
    'Respire à ton rythme. Arrête en cas de gêne.',
  ],
  inhale: ['Вдох', 'Breathe in', 'Inspire'],
  exhale: ['Выдох', 'Breathe out', 'Expire'],
  end: ['Завершить', 'Finish', 'Terminer'],
  done: ['Готово', 'Done', 'Bravo'],
  goals: ['Достижения', 'Milestones', 'Étapes'],
  all: ['Все', 'See all', 'Tout voir'],
  remaining: ['Осталось', 'Time left', 'Temps restant'],
  target: ['Цель', 'Goal', 'Objectif'],
  local: [
    'Прогресс хранится только в этом браузере.',
    'Progress is saved only in this browser.',
    'Progression enregistrée uniquement dans ce navigateur.',
  ],
  start: [
    'Дата и время последней сигареты',
    'Last cigarette',
    'Dernière cigarette',
  ],
  daily: [
    'Сигарет в день до отказа',
    'Cigarettes per day before quitting',
    'Cigarettes par jour avant l’arrêt',
  ],
  pack: ['Сигарет в пачке', 'Cigarettes per pack', 'Cigarettes par paquet'],
  price: ['Цена пачки', 'Price per pack', 'Prix du paquet'],
  currency: ['Валюта', 'Currency', 'Devise'],
  estimate: [
    'Расчёты приблизительные. Изменения применяются ко всему периоду.',
    'Estimates use these values for the whole period.',
    'Ces estimations couvrent toute la période avec ces valeurs.',
  ],
  save: ['Сохранить', 'Save', 'Enregistrer'],
  game: ['Бросок дня', 'Daily toss', 'Lancer du jour'],
  invite: ['Выбросить сигарету', 'Toss a cigarette', 'Jeter une cigarette'],
  tip: [
    'Перетащи сигарету в урну или нажми на неё.',
    'Drag the cigarette to the bin or tap it.',
    'Glisse la cigarette dans la poubelle ou touche-la.',
  ],
  win: [
    'Бросок засчитан! До завтра.',
    'Nice shot! See you tomorrow.',
    'Bien joué ! À demain.',
  ],
  streak: ['Серия', 'Streak', 'Série'],
  week: ['Последние 7 дней', 'Last 7 days', '7 derniers jours'],
  units: [
    ['д', 'ч', 'мин', 'с'],
    ['d', 'h', 'min', 's'],
    ['j', 'h', 'min', 's'],
  ],
} as const
export const languages = ['ru', 'en', 'fr'] as const
const key = 'smoke-free-language'
export const locale = ref(
  languages.find((l) => l === localStorage.getItem(key)) ?? 'ru',
)
const index = computed(() => languages.indexOf(locale.value))
export const t = (name: Exclude<keyof typeof copy, 'units'>) =>
  copy[name][index.value]
export const units = computed(() => copy.units[index.value])
watchEffect(() => {
  document.documentElement.lang = locale.value
  document.title = t('title')
  localStorage.setItem(key, locale.value)
})
export function dayUnit(n: number) {
  const forms = [
    ['день', 'дня', 'дней'],
    ['day', 'days', 'days'],
    ['jour', 'jours', 'jours'],
  ][index.value]
  const rule = new Intl.PluralRules(locale.value).select(n)
  return forms[rule === 'one' ? 0 : rule === 'few' ? 1 : 2]
}
export const days = (n: number) => n + ' ' + dayUnit(n)
export function duration(seconds: number) {
  return [86400, 3600, 60, 1]
    .map((v, i) => {
      const value = Math.floor(seconds / v)
      seconds %= v
      return value ? value + ' ' + units.value[i] : ''
    })
    .filter(Boolean)
    .slice(0, 2)
    .join(' ')
}
