const $ = id => document.getElementById(id);
const copy = {
  pet:['Погладить котика','Pet the cat','Caresser le chat'],
  reset:['Обнулить счётчик','Reset counter','Remettre à zéro'],
  question:['Начать отсчёт заново?','Start again?','Repartir de zéro ?'],
  explain:['Время, экономия и достижения начнутся с нуля. Настройки и серия бросков сохранятся.','Time, savings and milestones will reset. Settings and your toss streak will stay.','Le temps, les économies et les étapes seront remis à zéro. Tes réglages et ta série de lancers seront conservés.'],
  cancel:['Отмена','Cancel','Annuler'],
  fresh:['Начинаем заново','A fresh start','Un nouveau départ'],
  support:['Ты уже знаешь, как начать. Я рядом.','You know how to start. I’m here with you.','Tu sais déjà comment commencer. Je suis là.'],
  undo:['Вернуть прежний счётчик','Undo reset','Annuler la remise à zéro'],
  go:['Продолжить','Continue','Continuer'],
  title:['Дыши — дни без курения','Breathe — smoke-free days','Respire — jours sans tabac'],
  brand:['Дыши','Breathe','Respire'], language:['Язык','Language','Langue'],
  settings:['Настройки','Settings','Réglages'], close:['Закрыть','Close','Fermer'],
  free:['Без курения','Smoke-free','Sans tabac'], since:['С','Since','Depuis'],
  edit:['Изменить дату','Edit start date','Modifier la date'],
  saved:['Сэкономлено','Money saved','Économies'], skipped:['Не выкурено сигарет','Cigarettes skipped','Cigarettes évitées'],
  urge:['Тянет курить?','Feeling an urge?','Envie de fumer ?'],
  minute:['Минута дыхания','One minute of breathing','Une minute pour respirer'],
  pace:['Дыши в удобном ритме. Если некомфортно, остановись.','Breathe at your own pace. Stop if uncomfortable.','Respire à ton rythme. Arrête en cas de gêne.'],
  inhale:['Вдох','Breathe in','Inspire'], exhale:['Выдох','Breathe out','Expire'],
  end:['Завершить','Finish','Terminer'], done:['Готово','Done','Bravo'],
  goals:['Достижения','Milestones','Étapes'], all:['Все','See all','Tout voir'],
  remaining:['Осталось','Time left','Temps restant'], target:['Цель','Goal','Objectif'],
  local:['Прогресс хранится только в этом браузере.','Progress is saved only in this browser.','Progression enregistrée uniquement dans ce navigateur.'],
  start:['Дата и время последней сигареты','Last cigarette','Dernière cigarette'],
  daily:['Сигарет в день до отказа','Cigarettes per day before quitting','Cigarettes par jour avant l’arrêt'],
  pack:['Сигарет в пачке','Cigarettes per pack','Cigarettes par paquet'],
  price:['Цена пачки','Price per pack','Prix du paquet'], currency:['Валюта','Currency','Devise'],
  estimate:['Расчёты приблизительные. Изменения применяются ко всему периоду.','Estimates use these values for the whole period.','Ces estimations couvrent toute la période avec ces valeurs.'],
  save:['Сохранить','Save','Enregistrer'], game:['Бросок дня','Daily toss','Lancer du jour'],
  invite:['Выбросить сигарету','Toss a cigarette','Jeter une cigarette'],
  tip:['Перетащи сигарету в урну или нажми на неё.','Drag the cigarette to the bin or tap it.','Glisse la cigarette dans la poubelle ou touche-la.'],
  win:['Бросок засчитан! До завтра.','Nice shot! See you tomorrow.','Bien joué ! À demain.'],
  streak:['Серия','Streak','Série'], week:['Последние 7 дней','Last 7 days','7 derniers jours'],
  units:[['д','ч','мин','с'],['d','h','min','s'],['j','h','min','s']]
};
const langs = ['ru','en','fr'];
let lang = Math.max(0,langs.indexOf(localStorage.getItem('smoke-free-language')));
const t = name => copy[name][lang];
const locale = () => langs[lang];
const key = 'smoke-free-start';
let start = new Date(localStorage.getItem(key) || Date.now());
if (!Number.isFinite(+start) || +start > Date.now()) start = new Date();
localStorage.setItem(key,start.toISOString());
let prefs = {daily:15,pack:20,price:200,currency:'₽'};
try { Object.assign(prefs,JSON.parse(localStorage.getItem('smoke-free-budget'))); } catch {}
const pad = n => String(n).padStart(2,'0');
const localDay = d => [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
const dateField = d => localDay(d)+'T'+pad(d.getHours())+':'+pad(d.getMinutes());
function days(n) {
  const forms = [['день','дня','дней'],['day','days','days'],['jour','jours','jours']][lang];
  const rule = new Intl.PluralRules(locale()).select(n);
  return n+' '+forms[rule==='one'?0:rule==='few'?1:2];
}
const milestones = [1,6,12,24,72,168,336,720,1440,2160,4320,8760];
const label = h => h<24 ? h+' '+t('units')[1] : days(h/24);
const elapsed = () => Math.max(0,Math.floor((Date.now()-start)/1000));
function duration(seconds) {
  const u=t('units');
  return [86400,3600,60,1].map((v,i)=>{
    const value=Math.floor(seconds/v);
    seconds%=v;
    return value?value+' '+u[i]:'';
  }).filter(Boolean).slice(0,2).join(' ');
}
function render() {
  const s=elapsed(), d=Math.floor(s/86400);
  $('days').textContent=d;
  $('unit').textContent=days(d).split(' ')[1];
  $('clock').innerHTML=[Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60]
    .map((v,i)=>'<span>'+pad(v)+' <small>'+t('units')[i+1]+'</small></span>').join('<em>:</em>');
  const count=s/86400*prefs.daily;
  $('number').textContent='≈ '+Math.floor(count).toLocaleString(locale());
  $('money').textContent='≈ '+Math.floor(count*prefs.price/prefs.pack).toLocaleString(locale())+' '+prefs.currency;
  const goal=milestones.find(h=>h*3600>s);
  const fraction=goal?s/(goal*3600):1;
  $('next').textContent=goal?t('target')+' · '+label(goal):t('done')+' ✓';
  $('bar').value=fraction;
  $('bar').setAttribute('aria-label',$('next').textContent);
  $('percent').textContent=Math.floor(fraction*100)+'%';
  $('left').textContent=goal?t('remaining')+' '+duration(goal*3600-s):days(d);
  if ($('awards').open) renderList();
  refreshGame();
}
function renderList(){
  const s=elapsed();
  $('list').innerHTML=milestones.map(h=>{
    const won=s>=h*3600;
    return '<div class="row '+(won?'done':'')+'"><span>'+label(h)+'</span><span>'+(won?'✓ '+t('done'):duration(h*3600-s))+'</span></div>';
  }).join('');
}
function translate(){
  document.documentElement.lang=locale();
  document.title=t('title');
  $('language').selectedIndex=lang;
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
  document.querySelectorAll('[data-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.label)));
  $('since').textContent=t('since')+' '+start.toLocaleDateString(locale(),{day:'numeric',month:'short',year:'numeric'});
  render();
}
$('language').onchange=()=>{
  lang=$('language').selectedIndex;
  localStorage.setItem('smoke-free-language',locale());
  translate();
};
document.querySelectorAll('.close').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close());
for (const id of ['edit','cash','count','settings']) $(id).onclick=()=>{
  $('date').value=dateField(start);
  $('date').max=dateField(new Date());
  for(const name of Object.keys(prefs)) $(name).value=prefs[name];
  $('prefs').showModal();
};
$('form').onsubmit=e=>{
  e.preventDefault();
  if ($('date').value!==dateField(start)) start=new Date($('date').value);
  for(const name of Object.keys(prefs)) prefs[name]=name==='currency'?$(name).value:$(name).valueAsNumber;
  localStorage.setItem(key,start.toISOString());
  localStorage.setItem('smoke-free-budget',JSON.stringify(prefs));
  translate();
  $('prefs').close();
};
$('all').onclick=()=>{ renderList(); $('awards').showModal(); };
let breathTimer;
$('exercise').onclick=()=>{
  const began=Date.now();
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('session').showModal();
  function breathe(){
    const sec=Math.min(60,(Date.now()-began)/1000), cycle=sec%10;
    $('phase').textContent=t(sec>=60?'done':cycle<4?'inhale':'exhale');
    $('timer').textContent=Math.ceil(60-sec)+' '+t('units')[3];
    document.querySelector('.orb').style.setProperty('--scale',still?1:.66+.34*Math.min(cycle/4,(10-cycle)/6));
    if(sec>=60) clearInterval(breathTimer);
  }
  breathTimer=setInterval(breathe,80);
  breathe();
};
$('finish').onclick=()=>$('session').close();
$('session').onclose=()=>clearInterval(breathTimer);

const tossKey='smoke-free-toss-';
const hasToss=d=>localStorage.getItem(tossKey+localDay(d))==='1';
function offsetDay(d,n){
  return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);
}
let gameState, drag, flying=false;
function refreshGame(){
  const today=new Date(), won=hasToss(today);
  const state=[localDay(today),won,lang].join();
  if (state===gameState || flying) return;
  gameState=state;
  let streak=0;
  while(hasToss(offsetDay(today,(won?0:-1)-streak))) streak++;
  $('status').textContent=won?'✓ '+t('done')+' · '+days(streak):t('invite');
  $('tip').textContent=t(won?'win':'tip');
  $('cig').hidden=won;
  $('flower').hidden=!won;
  $('streak').textContent=t('streak')+' · '+days(streak);
  $('week').replaceChildren();
  for(let n=-6;n<=0;n++){
    const date=offsetDay(today,n), hit=hasToss(date);
    const cell=document.createElement('span');
    cell.textContent=date.toLocaleDateString(locale(),{weekday:'short'});
    cell.setAttribute('aria-label',date.toLocaleDateString(locale())+(hit?' '+t('done'):''));
    const mark=document.createElement('b');
    mark.textContent=hit?'✿':'·';
    if(hit) mark.className='won';
    cell.append(mark);
    $('week').append(cell);
  }
}
$('play').onclick=()=>{refreshGame();$('game').showModal();};
const cig=$('cig');
function resetDrag(){
  drag=null;
  cig.style.translate='';
}
function toss(){
  if(flying || hasToss(new Date())) return;
  flying=true;
  const from=cig.getBoundingClientRect(),to=$('bin').getBoundingClientRect();
  const dx=to.left+to.width/2-from.left-from.width/2;
  const dy=to.top+16-from.top-from.height/2;
  localStorage.setItem(tossKey+localDay(new Date()),'1');
  const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:580;
  const animation=cig.animate([
    {translate:'0px 0px',rotate:'0deg',scale:1},
    {translate:dx/2+'px '+(dy-48)+'px',rotate:'200deg',scale:.7,offset:.65},
    {translate:dx+'px '+dy+'px',rotate:'360deg',scale:.05}
  ],{duration,easing:'ease-in-out',composite:'add'});
  animation.finished.finally(()=>{
    resetDrag();
    flying=false;
    refreshGame();
  });
}
cig.onpointerdown=e=>{
  if(flying || !e.isPrimary || e.button!==0) return;
  cig.setPointerCapture(e.pointerId);
  drag={x:e.clientX,y:e.clientY,id:e.pointerId};
};
cig.onpointermove=e=>{
  if(drag?.id===e.pointerId) cig.style.translate=(e.clientX-drag.x)+'px '+(e.clientY-drag.y)+'px';
};
cig.onpointerup=e=>{
  if(drag?.id!==e.pointerId) return;
  const r=$('bin').getBoundingClientRect();
  const tap=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<10;
  drag=null;
  if(tap || (e.clientX>=r.left-14 && e.clientX<=r.right+14 && e.clientY>=r.top-12 && e.clientY<=r.bottom)) toss();
  else resetDrag();
};
cig.onpointercancel=resetDrag;
cig.onclick=e=>{if(e.detail===0) toss();};
$('game').onclose=resetDrag;
translate();
setInterval(render,1000);

$('portrait').append($('pet').firstElementChild.cloneNode(true));
let petTimeout, moodTimeout, previousStart;
function petCat(){
  clearTimeout(petTimeout);
  $('pet').classList.add('purr');
  petTimeout=setTimeout(()=>$('pet').classList.remove('purr'),1250);
}
$('pet').onclick=petCat;
function changeStart(date){
  localStorage.setItem(key,date.toISOString());
  start=date;
  translate();
}
$('reset').onclick=()=>{
  previousStart=null;
  $('portrait').className='';
  $('question').textContent=t('question');
  $('explain').textContent=t('explain');
  $('cancel').textContent=t('cancel');
  $('confirm').textContent=t('reset');
  $('restart').showModal();
};
$('cancel').onclick=()=>$('restart').close();
$('confirm').onclick=()=>{
  if(previousStart){
    changeStart(previousStart);
    $('restart').close();
    return;
  }
  previousStart=start;
  changeStart(new Date());
  $('portrait').className='down';
  $('question').textContent=t('fresh');
  $('explain').textContent=t('support');
  $('cancel').textContent=t('go');
  $('confirm').textContent=t('undo');
  $('cancel').focus();
  moodTimeout=setTimeout(()=>$('portrait').className='purr',2600);
};
$('restart').onclose=()=>{
  clearTimeout(moodTimeout);
  if(previousStart) petCat();
};
