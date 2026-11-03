const key = 'smoke-free-start';
const languageKey = 'smoke-free-language';
const translations = {
  ru: { title:'Дыши — дни без курения', home:'Дыши, главный экран', languageLabel:'Язык', eyebrow:'ПО ОДНОМУ ДНЮ ЗА РАЗ', heading:'Ты уже', headingEm:'на пути.', intro:'Каждый день без сигарет — это время, которое ты даришь себе.', counterAria:'Время без курения', progress:'ТВОЙ ПРОГРЕСС', smokeFree:'без курения', units:['ч', 'мин', 'сек'], start:'НАЧАЛО ПУТИ', edit:'Изменить', editAria:'Изменить дату начала', messageTitle:'Ты делаешь это для себя', messageBody:'Не нужно быть идеальным. Просто продолжай, шаг за шагом.', footer:'СЕГОДНЯ — ХОРОШИЙ ДЕНЬ, ЧТОБЫ ПРОДОЛЖАТЬ', dialogEyebrow:'ТВОЯ ТОЧКА ОТСЧЁТА', close:'Закрыть', dialogTitle:'Когда ты бросил(а) курить?', dialogBody:'Выбери дату и время последней сигареты.', dateLabel:'Дата и время', save:'Сохранить', error:'Выбери дату и время не позже текущего момента.' },
  en: { title:'Breathe — smoke-free days', home:'Breathe, home', languageLabel:'Language', eyebrow:'ONE DAY AT A TIME', heading:'You’re already', headingEm:'on your way.', intro:'Every smoke-free day is time you give back to yourself.', counterAria:'Time without smoking', progress:'YOUR PROGRESS', smokeFree:'smoke-free', units:['h', 'min', 'sec'], start:'YOUR START DATE', edit:'Change', editAria:'Change start date', messageTitle:'You’re doing this for yourself', messageBody:'You don’t have to be perfect. Just keep going, one step at a time.', footer:'TODAY IS A GOOD DAY TO KEEP GOING', dialogEyebrow:'YOUR STARTING POINT', close:'Close', dialogTitle:'When did you quit smoking?', dialogBody:'Choose the date and time of your last cigarette.', dateLabel:'Date and time', save:'Save', error:'Choose a date and time no later than now.' },
  fr: { title:'Respire — jours sans tabac', home:'Respire, accueil', languageLabel:'Langue', eyebrow:'UN JOUR À LA FOIS', heading:'Tu es déjà', headingEm:'en chemin.', intro:'Chaque jour sans cigarette est du temps que tu t’offres.', counterAria:'Temps sans tabac', progress:'TES PROGRÈS', smokeFree:'sans tabac', units:['h', 'min', 's'], start:'DÉBUT DU PARCOURS', edit:'Modifier', editAria:'Modifier la date de début', messageTitle:'Tu fais ça pour toi', messageBody:'Pas besoin d’être parfait. Continue simplement, un pas à la fois.', footer:'AUJOURD’HUI EST UN BEAU JOUR POUR CONTINUER', dialogEyebrow:'TON POINT DE DÉPART', close:'Fermer', dialogTitle:'Quand as-tu arrêté de fumer ?', dialogBody:'Choisis la date et l’heure de ta dernière cigarette.', dateLabel:'Date et heure', save:'Enregistrer', error:'Choisis une date et une heure qui ne sont pas dans le futur.' }
};
const dialog = document.querySelector('#date-dialog');
const input = document.querySelector('#start-date');
const error = document.querySelector('#error');
const languageSelect = document.querySelector('#language');
let language = Object.hasOwn(translations, localStorage.getItem(languageKey)) ? localStorage.getItem(languageKey) : 'ru';
let start = new Date(localStorage.getItem(key) || Date.now());
if (Number.isNaN(start.getTime()) || start > new Date()) start = new Date();
function pluralDays(n) {
  if (language === 'en') return n === 1 ? 'day' : 'days';
  if (language === 'fr') return n > 1 ? 'jours' : 'jour';
  const lastTwo = n % 100, last = n % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return 'дней';
  if (last === 1) return 'день';
  if (last >= 2 && last <= 4) return 'дня';
  return 'дней';
}
function render() {
  const seconds = Math.max(0, Math.floor((Date.now() - start.getTime()) / 1000));
  const days = Math.floor(seconds / 86400);
  const t = translations[language];
  document.querySelector('#days').textContent = days;
  document.querySelector('#day-label').replaceChildren(document.createTextNode(pluralDays(days)), document.createElement('br'), document.createTextNode(t.smokeFree));
  document.querySelector('#elapsed').textContent = `${Math.floor(seconds % 86400 / 3600)} ${t.units[0]} · ${Math.floor(seconds % 3600 / 60)} ${t.units[1]} · ${seconds % 60} ${t.units[2]}`;
  document.querySelector('#start-display').textContent = new Intl.DateTimeFormat(language, { day:'numeric', month:'long', year:'numeric' }).format(start);
}
function setLanguage() {
  const t = translations[language];
  document.documentElement.lang = language;
  document.title = t.title;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t[el.dataset.i18nAria]); });
  languageSelect.setAttribute('aria-label', t.languageLabel);
  languageSelect.value = language;
  if (error.textContent) error.textContent = t.error;
  render();
}
function localDateTime(date) {
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
if (!localStorage.getItem(key)) localStorage.setItem(key, start.toISOString());
languageSelect.addEventListener('change', () => { language = languageSelect.value; localStorage.setItem(languageKey, language); setLanguage(); });
document.querySelector('#edit').addEventListener('click', () => { input.value = localDateTime(start); input.max = localDateTime(new Date()); error.textContent = ''; dialog.showModal(); });
document.querySelector('#close').addEventListener('click', () => dialog.close());
document.querySelector('#date-form').addEventListener('submit', event => {
  event.preventDefault();
  const selected = new Date(input.value);
  if (Number.isNaN(selected.getTime()) || selected > new Date()) { error.textContent = translations[language].error; return; }
  start = selected; localStorage.setItem(key, start.toISOString()); render(); dialog.close();
});
setLanguage();
setInterval(render, 1000);
