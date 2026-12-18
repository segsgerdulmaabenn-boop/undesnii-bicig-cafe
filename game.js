'use strict';
/* =====================================================================
   ӨХӨӨРДӨМ КАФЕ — Монгол бичиг уншдаг кафены тоглоом
   Файлууд: index.html + style.css + art.js + game.js
   ===================================================================== */

const SAVE_KEY = 'ohoordom_cafe_v2';
const MAX_LEVEL = 5;
const MVS = '\u180E'; // Mongolian Vowel Separator

/* ---------- ЗАХИАЛГЫН ҮГС (энд өөрөө нэмж болно) ----------
   mn = монгол бичиг, cy = зөв кирилл хариулт.
   kind = drink/food, lv = нээхэд шаардлагатай "Уух зүйл/Амттаны түвшин" */
const ITEMS = [
  { id:'tea',      kind:'drink', lv:1, cy:'цай',         mn:'ᠴᠠᠢ', verified:true },
  { id:'coffee',   kind:'drink', lv:1, cy:'кофе',        mn:'ᠺᠣᠹᠧ', verified:true },
  { id:'milk',     kind:'drink', lv:2, cy:'сүү',         mn:'ᠰᠦᠦ', verified:true },
  { id:'water',    kind:'drink', lv:2, cy:'ус',          mn:'ᠤᠰᠤ', verified:true },
  { id:'milktea',  kind:'drink', lv:3, cy:'сүүтэй цай',  mn:'ᠰᠦᠦᠲᠡᠢ ᠴᠠᠢ', verified:true },
  { id:'greentea', kind:'drink', lv:4, cy:'ногоон цай',  mn:'ᠨᠣᠭᠣᠭᠠᠨ ᠴᠠᠢ', verified:true },
  { id:'juice',    kind:'drink', lv:5, cy:'жимсний ус',  mn:'ᠵᠢᠮᠢᠰᠦᠨ ᠤᠰᠤ', verified:true },
  { id:'cookie',   kind:'food',  lv:1, cy:'боов',        mn:'ᠪᠣᠤᠪᠠ', verified:true },
  { id:'fruit',    kind:'food',  lv:2, cy:'жимс',        mn:'ᠵᠢᠮᠢᠰ', verified:true },
  { id:'bread',    kind:'food',  lv:3, cy:'талх',        mn:'ᠲᠠᠯᠬ' + MVS + 'ᠠ', verified:true },
  { id:'cakeSlice',kind:'food',  lv:3, cy:'бялуу',       mn:'', verified:false },
  { id:'buuz',     kind:'food',  lv:4, cy:'бууз',        mn:'ᠪᠤᠤᠵᠠ', verified:true },
  { id:'candy',    kind:'food',  lv:5, cy:'чихэр',       mn:'ᠴᠢᠬᠡᠷ', verified:true },
];
const NAMES = ['Энгүүн','Саруул','Номин','Тэмүүлэн','Болор','Сарнай','Хулан','Анужин','Төмөр','Билгүүн','Цэцэг','Дөлгөөн'];
const INGREDIENTS = [
  { id:'water', name:'Халуун ус', art:'water' },
  { id:'teaLeaves', name:'Цайны навч', art:'tea' },
  { id:'coffeeBeans', name:'Кофены үр', art:'coffee' },
  { id:'milk', name:'Сүү', art:'milk' },
  { id:'greenLeaves', name:'Ногоон цай', art:'greentea' },
  { id:'fruit', name:'Жимс', art:'fruit' },
  { id:'flour', name:'Гурил', art:'bread' },
  { id:'butter', name:'Масло', art:'cookie' },
  { id:'yeast', name:'Хөөлгөгч', art:'bread' },
  { id:'egg', name:'Өндөг', art:'buuz' },
  { id:'berry', name:'Жимсгэнэ', art:'fruit' },
  { id:'meat', name:'Мах', art:'buuz' },
  { id:'onion', name:'Сонгино', art:'plant' },
  { id:'honey', name:'Зөгийн бал', art:'candy' },
  { id:'sugar', name:'Сахар', art:'candy' },
];
const RECIPES = {
  tea:['water','teaLeaves'], coffee:['water','coffeeBeans'], milk:['milk'],
  water:['water'], milktea:['water','teaLeaves','milk'], greentea:['water','greenLeaves'],
  juice:['fruit','water'], cookie:['flour','butter'], fruit:['fruit','honey'],
  bread:['flour','yeast','water'], cakeSlice:['flour','milk','egg','berry'],
  buuz:['flour','meat','onion'], candy:['sugar','water'],
};

/* ---------- ШИНЭЧЛЭЛТ ---------- */
const UPGRADES = [
  { id:'drink',  ico:'cup',    name:'Уух зүйлсийн түвшин', base:60, desc:'Шинэ ундаа нэмж, захиалга бүрийн зоос нэмэгдэнэ.', lbl:['Өмнөх','Дараах'] },
  { id:'food',   ico:'berry',  name:'Амттаны түвшин',      base:60, desc:'Шинэ амттан нэмж, туршлага нэмэгдэнэ.' },
  { id:'speed',  ico:'watch',  name:'Үйлчилгээний хурд',   base:40, desc:'Захиалга бэлтгэх хугацаа багасна.' },
  { id:'tables', ico:'tableIc',name:'Ширээний багтаамж',   base:50, desc:'Илүү олон ширээ — нэг дор олон зочин.' },
  { id:'fame',   ico:'store',  name:'Кафений нэр хүнд',    base:70, desc:'Зочид илүү хурдан орж ирнэ.' },
  { id:'jar',    ico:'jar',    name:'Савны багтаамж',      base:30, desc:'Дансанд хийхээс өмнө илүү олон зоос хадгална.' },
];
const UP_REQ = { 2:2, 3:3, 4:4, 5:5 };
const TABLE_COUNTS = [3,4,5,6,8];

function effect(id, lv) {
  switch (id) {
    case 'drink':  return ['+' + lv * 10 + '%', 'зоос'];
    case 'food':   return ['+' + lv * 10 + '%', 'туршлага'];
    case 'speed':  return [(6 * Math.pow(0.9, lv - 1)).toFixed(1) + ' сек', '/захиалга'];
    case 'tables': return [TABLE_COUNTS[lv - 1] + ' ширээ', '(' + TABLE_COUNTS[lv - 1] * 2 + ' зочин)'];
    case 'fame':   return ['+' + (lv - 1) * 15 + '%', 'зочдын урсгал'];
    case 'jar':    return [(12 + 8 * (lv - 1)) + '', 'зоос багтаана'];
  }
}

/* ---------- ДЭЛГҮҮР ---------- */
const SHOP = [
  { id:'plant',   type:'decor', art:'plant',    name:'Ургамал',         cost:15, lv:1, x:5,  y:37 },
  { id:'lamp',    type:'decor', art:'lamp',     name:'Дэнлүү',          cost:20, lv:1, x:84, y:6 },
  { id:'cat',     type:'decor', art:'catbed',   name:'Муурны ор',       cost:30, lv:2, x:12, y:40 },
  { id:'flowers', type:'decor', art:'flowers',  name:'Цэцэг',           cost:25, lv:2, x:91, y:39 },
  { id:'chair',   type:'decor', art:'chair',    name:'Модон сандал',    cost:35, lv:2, x:17, y:39 },
  { id:'paint',   type:'decor', art:'painting', name:'Зураг',           cost:35, lv:3, x:33, y:5 },
  { id:'table',   type:'decor', art:'table',    name:'Жижиг ширээ',     cost:45, lv:3, x:75, y:39 },
  { id:'books',   type:'decor', art:'books',    name:'Номын тавиур',    cost:45, lv:4, x:6,  y:22 },
  { id:'cake',    type:'decor', art:'cakecase', name:'Амттаны тавиур',  cost:60, lv:5, x:97, y:41 },
  { id:'rug',     type:'decor', art:'rug',      name:'Хивс',            cost:40, lv:3, x:50, y:41 },
  { id:'clock',   type:'decor', art:'clock',    name:'Ханын цаг',       cost:50, lv:4, x:67, y:5 },
  { id:'tree',    type:'decor', art:'tree',     name:'Том ургамал',     cost:80, lv:5, x:3,  y:41, big:true },
  { id:'sparkle', type:'decor', art:'sparkle',  name:'Гэрлэн чимэг',    cost:70, lv:5, x:50, y:5 },
  { id:'tbl0', type:'skin', name:'Модон ширээ',   cost:0,  lv:1, a:'#c98a52', b:'#8f5a30' },
  { id:'tbl1', type:'skin', name:'Ногоон ширээ',  cost:40, lv:3, a:'#879775', b:'#687a5d' },
  { id:'tbl2', type:'skin', name:'Зөгийн балан ширээ', cost:60, lv:4, a:'#E7B77D', b:'#bb8750' },
  { id:'tbl3', type:'skin', name:'Цайвар ширээ',  cost:80, lv:5, a:'#F5EBD9', b:'#C9A77C' },
  { id:'wall0', type:'wall', name:'Персик хана',  cost:0,  lv:1, c:'#f5d3b8' },
  { id:'wall1', type:'wall', name:'Зөөлөн ногоон хана', cost:50, lv:3, c:'#dce4d1' },
  { id:'wall2', type:'wall', name:'Цайвар шаргал хана', cost:50, lv:4, c:'#ead9bf' },
  { id:'wall3', type:'wall', name:'Өглөөний гэрэл', cost:70, lv:5, c:'#F5EBD9' },
];

/* ---------- ТӨЛӨВ ---------- */
const fresh = () => ({
  level:1, xp:0, paws:0, jar:0,
  up:{ drink:1, food:1, speed:1, tables:1, fame:1, jar:1 },
  owned:['tbl0','wall0'], skin:'tbl0', wall:'wall0',
  stats:{ translated:0, served:0, cleaned:0 }, dictionary:[], sound:true, won:false,
});
let S = fresh();
let tables = [], custs = [], prep = null, spawnT = 2, custSeq = 0;
let sceneMobile = window.matchMedia('(max-width: 700px)').matches;
const ui = { tab:'prep', orderCid:null, serveSel:null, shopSec:'decor', showCyrillic:true };
let ingredientDrag = null, suppressIngredientTapUntil = 0, stationDrag = null, suppressStationTapUntil = 0;
let stationItemSelected = null;
const LATTE_ART = {
  cup:'ceramic-cup-illustration.jpg',
  beans:'coffee-bean-sack.jpg',
  milk:'milk-pitcher-illustration.jpg',
};

/* ---------- ТУСЛАХ ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rnd = a => a[Math.floor(Math.random() * a.length)];
const norm = s => s.toLowerCase().replace(/\s+/g, '');
const prepTime = () => 6 * Math.pow(0.9, S.up.speed - 1);
const tableCount = () => TABLE_COUNTS[S.up.tables - 1];
const jarCap = () => 12 + 8 * (S.up.jar - 1);
const xpNeed = lv => 80 + (lv - 1) * 60;
const cozy = () => S.owned.filter(id => SHOP.find(x => x.id === id)?.type === 'decor').length * 0.03;
const custById = id => custs.find(c => c.id === id);
let saveErrorShown = false;
const save = () => {
  if (!$('#game').classList.contains('active')) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      ...S,
      runtime:{ tables, custs, prep, spawnT, custSeq },
    }));
    saveErrorShown = false;
  } catch (e) {
    console.error('Кафены явц хадгалагдсангүй:', e);
    if (!saveErrorShown) toast('Хадгалалт амжилтгүй. Хөтчийн storage тохиргоог шалгана уу.');
    saveErrorShown = true;
  }
};
const I = (name, ...a) => `<span class="i">${ART[name](...a)}</span>`;
const itemIco = id => `<span class="i">${ART.item(id)}</span>`;
const swatch = x => x.type === 'skin'
  ? `<span class="i"><svg class="ic" viewBox="0 0 64 64"><ellipse cx="32" cy="38" rx="26" ry="11" fill="${x.b}"/><ellipse cx="32" cy="32" rx="26" ry="11" fill="${x.a}" stroke="#6b4226" stroke-width="3"/><path d="M32 42v14" stroke="#6b4226" stroke-width="4"/></svg></span>`
  : `<span class="i"><svg class="ic" viewBox="0 0 64 64"><rect x="6" y="8" width="52" height="48" rx="8" fill="${x.c}" stroke="#6b4226" stroke-width="3"/><rect x="14" y="16" width="36" height="22" fill="#ffd9b0" stroke="#6b4226" stroke-width="2"/></svg></span>`;
const decoIco = x => `<span class="i">${ART[x.art]()}</span>`;

function toast(msg) {
  const d = document.createElement('div');
  d.className = 'toast'; d.textContent = msg;
  $('#toasts').appendChild(d);
  setTimeout(() => d.remove(), 2600);
}

let actx;
function beep(f = 660, d = 0.12, type = 'sine') {
  if (!S.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.value = f; g.gain.value = 0.07;
    o.connect(g); g.connect(actx.destination);
    o.start(); g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + d); o.stop(actx.currentTime + d);
  } catch (e) {}
}
const chime = () => { beep(784, .1); setTimeout(() => beep(1047, .15), 90); };

/* ---------- ТУРШЛАГА / LEVEL ---------- */
function addXp(n) {
  if (S.level >= MAX_LEVEL) return;
  S.xp += Math.round(n * (1 + S.up.food * 0.1));
  while (S.level < MAX_LEVEL && S.xp >= xpNeed(S.level)) {
    S.xp -= xpNeed(S.level); S.level++;
    S.paws += 10; chime();
    toast('Түвшин ' + S.level + '! +10 зоосны шагнал');
  }
  if (S.level >= MAX_LEVEL) {
    S.xp = 0;
    if (!S.won) { S.won = true; showWin(); }
  }
  save(); updateHud();
}

/* ---------- ЗАХИАЛГА ---------- */
function makeOrder() {
  const pool = ITEMS.filter(i => i.id === 'coffee' && i.verified && i.mn);
  const count = 1;
  const chosen = [rnd(pool.filter(i => i.kind === 'drink'))];
  while (chosen.length < count) {
    const rest = pool.filter(i => !chosen.includes(i));
    if (!rest.length) break;
    chosen.push(rnd(rest));
  }
  return chosen.map(i => ({ ...i, ok:false, hint:false, made:false }));
}

function spawnCustomer() {
  if (S.level < 4 && custs.some(c => c.state !== 'eat')) return false;
  const t = tables.find(t => !t.cust && !t.dirty);
  if (!t) return false;
  const c = { id:++custSeq, name:rnd(NAMES), look:randomLook(), table:t.id, state:'wait',
              patience:80, max:80, order:makeOrder(), eatT:0 };
  t.cust = c.id; custs.push(c);
  beep(880, .08);
  return true;
}

function removeCustomer(c, leftAngry) {
  const t = tables[c.table];
  if (t) t.cust = null;
  custs = custs.filter(x => x !== c);
  if (prep && prep.cid === c.id) prep = null;
  if (ui.orderCid === c.id) closeModal();
  if (leftAngry) { toast(c.name + ' хүлээж ядаад гарлаа'); beep(220, .25, 'triangle'); }
}

/* ---------- ГОЛ ЦИКЛ ---------- */
let last = performance.now();
function tick() {
  const now = performance.now();
  const dt = Math.min(1, (now - last) / 1000); last = now;
  if (!$('#game').classList.contains('active')) return;
  let dirty = false;

  spawnT -= dt;
  if (spawnT <= 0) {
    const interval = 14 / (1 + (S.up.fame - 1) * 0.15 + cozy());
    spawnT = interval * (0.8 + Math.random() * 0.4);
    if (spawnCustomer()) dirty = true;
  }

  for (const c of [...custs]) {
    if (c.state === 'eat') {
      if (c.cheerT > 0) {
        c.cheerT -= dt;
        if (c.cheerT <= 0) dirty = true;
      }
      c.eatT -= dt;
      if (c.eatT <= 0) {
        tables[c.table].dirty = true; tables[c.table].clean = 0;
        const no = c.table + 1;
        removeCustomer(c, false); toast('Ширээ №' + no + ' цэвэрлэх хэрэгтэй'); dirty = true;
      }
    } else {
      c.patience -= dt * (c.state === 'wait' ? 1 : 0.6);
      if (c.patience <= 0) { removeCustomer(c, true); dirty = true; }
    }
  }

  if (prep?.phase === 'latte' && prep.workAction) {
    const duration = { grind:3.2, espresso:3.4, milk:1.6, mix:2.4 }[prep.workAction] || 2;
    prep.workProgress = Math.min(100, prep.workProgress + dt * 100 / duration);
    const bar = $('#stationProgress');
    if (bar) bar.style.width = prep.workProgress + '%';
    const status = $('#stationWorkStatus');
    if (status) status.textContent = Math.round(prep.workProgress) + '%';
    const fill = prep.mixed ? 73 : prep.milkCount ? 68 : prep.espresso ? 44
      : prep.workAction === 'espresso' ? 44 * prep.workProgress / 100
        : prep.workAction === 'milk' ? 44 + 24 * prep.workProgress / 100 : 0;
    $$('.latte-cup-visual').forEach(cup => cup.style.setProperty('--cup-fill', fill + '%'));
    if (prep.workProgress >= 100) {
      completeStationWork();
      dirty = true;
    }
  }

  $$('[data-pb]').forEach(el => {
    const c = custById(+el.dataset.pb); if (!c) return;
    const p = Math.max(0, c.patience / c.max * 100);
    el.style.width = p + '%'; el.classList.toggle('low', p < 30);
  });

  if (dirty) {
    renderAll();
  }
}

/* ---------- ДЭЛГЭЦ ЗУРАХ ---------- */
function fillIcons(root = document) {
  $$('.i[data-i]', root).forEach(el => { if (!el.firstChild) el.innerHTML = el.dataset.i === 'cup' ? ART.cup('#7a4a2b') : ART[el.dataset.i](); });
}

function updateHud() {
  $('#hudLevel').textContent = 'Түвшин ' + S.level + (S.level >= MAX_LEVEL ? ' (MAX)' : '');
  const need = xpNeed(S.level), cur = S.level >= MAX_LEVEL ? need : S.xp;
  $('#xpFill').style.width = (cur / need * 100) + '%';
  $('#xpText').textContent = S.level >= MAX_LEVEL ? 'MAX' : S.xp + ' / ' + need;
  $('#hudPaws').textContent = S.paws;
  $('#hudJar').textContent = S.jar + ' / ' + jarCap();
  $('.pill.jar').classList.toggle('full', S.jar >= jarCap());
}

const BUBBLES = { wait:['pawW','',true], prep:['watch','prep',false], ready:['bell','ready',true], eat:['heart','eat',false] };
function bubbleFor(t) {
  if (t.dirty) return ['spray', 'dirty', true];
  const c = custById(t.cust); return c ? BUBBLES[c.state] : null;
}

function renderScene() {
  const sc = $('#game');
  $('#decor').innerHTML = S.owned.map(id => SHOP.find(x => x.id === id))
    .filter(x => x && x.type === 'decor' && !['chair','table','rug','cake','tree'].includes(x.id))
    .map(d => `<div class="decor ${d.big ? 'big' : ''}" style="left:${d.x}cqw;top:${d.y}cqw">${ART[d.art]()}</div>`).join('');
  const guests = custs.filter(c => ['wait','prep','ready'].includes(c.state) || c.state === 'eat' && c.cheerT > 0).slice(0, 3);
  $('#tables').innerHTML = `<div class="counter-guests" aria-live="polite">${guests.map((c, i) => {
    const mood = c.state === 'ready' || c.state === 'eat' ? 'happy' : c.patience / c.max < .3 ? 'angry' : 'calm';
    const seats = sceneMobile ? [12, 30, 48, 66, 84, 2] : [7, 23, 39, 55, 71, 87];
    const seat = seats[c.table % seats.length] ?? seats[i];
    return `<div class="counter-guest ${c.state === 'wait' ? 'arriving' : ''} ${c.state === 'eat' ? 'celebrating' : ''}" style="--guest-seat:${seat}%" data-customer="${c.id}">
      <div class="guest-bubble">${c.state === 'ready' || c.state === 'eat' ? I('heart') : c.state === 'prep' ? I('cup') : I('pawW')}</div>
      <div class="guest-portrait">${seatedCustomerSvg(c.look, mood)}</div>
      <div class="guest-name">${c.name}</div>
      ${c.state === 'wait' ? `<div class="guest-patience"><i data-pb="${c.id}" style="width:${c.patience / c.max * 100}%"></i></div>` : ''}
    </div>`;
  }).join('')}</div><div class="scene-foreground">${sceneForegroundSvg(sceneMobile)}</div>`;
}

const TABS = [['prep','cup','Бэлтгэх'],['serve','bell','Хүргэх'],['clean','spray','Цэвэрлэх'],['shop','cart','Дэлгүүр'],['up','paw','Шинэчлэх'],['dict','book','Үгс']];
function renderTabs() {
  const counts = { prep: custs.filter(c => c.state === 'wait').length, serve: custs.filter(c => c.state === 'ready').length, clean: tables.filter(t => t.dirty).length };
  $('#tabs').innerHTML = TABS.map(([id, ico, name]) =>
    `<button data-tab="${id}" class="${(prep?.phase === 'latte' || prep?.phase === 'ready') ? id === 'prep' ? 'active' : '' : ui.tab === id ? 'active' : ''}">${I(ico, ico === 'cup' ? '#7a4a2b' : undefined)}<span>${name}</span>${counts[id] ? `<em class="dot">${counts[id]}</em>` : ''}</button>`).join('');
}

const patBar = c => `<div class="pbar"><i data-pb="${c.id}" style="width:${c.patience / c.max * 100}%"></i></div>`;
const avatar = c => `<div class="av">${person(c.look, 'happy', '6 4 48 44')}</div>`;

function renderPanel() {
  const p = $('#panel'); const keep = p.scrollTop;
  if (prep?.phase === 'latte' || prep?.phase === 'ready') {
    p.className = 'full latte-screen';
    p.innerHTML = panelLatte();
    p.scrollTop = keep;
    return;
  }
  const full = ui.tab === 'shop' || ui.tab === 'up' || ui.tab === 'dict';
  p.className = full ? 'full' : '';
  p.innerHTML = ({ prep: panelPrep, serve: panelServe, clean: panelClean, shop: panelShop, up: panelUp, dict: panelDictionary }[ui.tab])();
  p.scrollTop = keep;
}

function panelPrep() {
  const waiting = custs.filter(c => c.state === 'wait');
  const making = custs.filter(c => c.state === 'prep');
  const c = waiting[0] || making[0];
  if (!c) return `<section class="counter-ticket counter-ticket-empty"><span class="ticket-kicker">ӨӨХӨӨРДӨМ КАФЕ · COUNTER</span>
    <h2>Захиалга хүлээнэ</h2><p>Зочин орж ирэхэд Монгол бичгээр захиалгаа өгнө.</p></section>`;
  const order = c.order[0];
  const instruction = c.state === 'wait'
    ? `<button class="btn gold" data-act="openOrder" data-id="${c.id}">${I('pencil')}Захиалгыг унших</button>`
    : `<button class="btn gold" data-act="makeItem" data-id="${c.id}" data-i="0">${I('cup')}Кофе бэлтгэх</button>`;
  return `<section class="counter-ticket">
    <div class="ticket-customer">${avatar(c)}<div><span class="ticket-kicker">${c.state === 'wait' ? 'ШИНЭ ЗАХИАЛГА' : 'ЗАХИАЛГА БАТАЛГААЖСАН'}</span><h2>${c.name}</h2></div>
      ${c.state === 'wait' ? `<div class="ticket-patience"><small>Тэвчээр</small>${patBar(c)}</div>` : ''}</div>
    <div class="ticket-order"><div class="mn" lang="mn">${order.mn}</div>
      <div class="ticket-order-copy"><span>ЗАХИАЛСАН</span><strong>Уншаад таагаарай</strong></div>
      ${instruction}</div>
    <div class="ticket-rule"></div><small class="ticket-foot">ХАРИЛЦАГЧИЙН ЗАХИАЛГЫН ТАСАЛБАР · №${c.table + 1}</small></section>`;
}

function ingredientIcon(ingredient) {
  const info = INGREDIENTS.find(item => item.id === ingredient);
  return info ? `<span class="i">${ART.item(info.art)}</span>` : '';
}

function recipeBench() {
  const c = custById(prep.cid), item = c?.order[prep.idx];
  if (!item) return '';
  if (prep.phase === 'cooking') {
    return `<section class="recipe-bench"><h3>${item.cy} бэлтгэж байна</h3>
      <div class="progress-label">Бэлтгэлийн явц</div><div class="prog"><i id="prepBar" style="width:${prep.t / prepTime() * 100}%"></i></div>
      <button class="btn cream sm" data-act="cancelPrep">Болих</button></section>`;
  }
  const expected = RECIPES[item.id] || [];
  const choices = INGREDIENTS.filter(ingredient => expected.includes(ingredient.id) || ['milk','flour'].includes(ingredient.id));
  const ingredients = choices.map(ingredient => `<button class="recipe-item" type="button" data-act="addIngredient" data-ingredient="${ingredient.id}" aria-label="${ingredient.name}">
    ${ingredientIcon(ingredient.id)}<span>${ingredient.name}</span></button>`).join('');
  const dish = prep.ingredients.map(id => `${ingredientIcon(id)}`).join('') || '<span class="dish-empty">Орцыг энд сонгоно</span>';
  return `<section class="recipe-bench"><h3>${item.cy} · зөв дарааллаар угсарна</h3>
    <div class="recipe-workbench">
      <div class="dish" data-dropzone="recipe" aria-label="Аяга эсвэл таваг">${dish}</div>
      <div class="recipe" aria-label="Орц сонгох">${ingredients}</div>
    </div>
    <div class="actions">
      <button class="btn cream sm" data-act="clearRecipe">Цэвэрлэх</button>
      <button class="btn" data-act="finishRecipe">Жор шалгах</button>
    </div></section>`;
}

function traySvg() {
  const o = 'stroke="#6b4226" stroke-width="2" stroke-linejoin="round"';
  return `<svg class="trayart" viewBox="0 0 120 52"><path d="M22 12h76l10 28H12z" fill="#b97a47" ${o}/><path d="M28 16h64l7 20H21z" fill="#c98a52"/>
   <circle cx="60" cy="33" r="4.500" fill="#8a5a36"/><path d="M0 52Q0 40 10 38l14 6-3 8z" fill="#fff3df" ${o}/><path d="M6 44Q8 28 24 28l8 6-2 14z" fill="#ffe0c7" ${o}/>
   <path d="M120 52q0-12-10-14l-14 6 3 8z" fill="#fff3df" ${o}/><path d="M114 44q-2-16-18-16l-8 6 2 14z" fill="#ffe0c7" ${o}/></svg>`;
}

const LATTE_STEPS = [
  ['chooseCup','Аяга'], ['beans','Үр'], ['grind','Нунтаглах'],
  ['portafilter','Эспрессо'], ['cupUnder','Аяга байрлуулах'],
  ['espresso','Хандлах'], ['milk','Сүү'], ['mix','Хутгах'],
];
const LATTE_LABELS = {
  chooseCup:'Цэвэр аяга сонго', beans:'Кофены үрийг нунтаглагчид хий',
  grind:'Үрийг жигд нунтагла', portafilter:'Нунтаг кофег бариулд хий',
  cupUnder:'Аягыг машины доор байрлуул', espresso:'Эспрессо хандал',
  milk:'Сүүгээ аяганд хий', milkPouring:'Сүүг аяганд хийж байна',
  sugar:'Хүсвэл нэг халбага сахар нэм', mix:'Ундааг зөөлөн хутга',
  mixing:'Ундааг хутгаж байна', ready:'Латте бэлэн',
};
function panelLatte() {
  const c = custById(prep.cid), order = c?.order[prep.idx];
  if (!c || !order) return '<section class="counter-ticket"><p>Захиалга олдсонгүй.</p><button class="btn" data-act="cancelPrep">Буцах</button></section>';
  const step = prep.phase === 'ready' ? 'ready' : prep.step;
  const stepIndex = step === 'ready' ? LATTE_STEPS.length
    : step === 'sugar' ? 6
      : step === 'milkPouring' ? 6
        : step === 'mixing' ? 7 : Math.max(0, LATTE_STEPS.findIndex(([id]) => id === step));
  const cupSelected = prep.cupSelected;
  const cupPlaced = prep.cupDocked;
  const liquid = prep.mixed ? 'latte' : prep.milkCount || prep.workAction === 'milk' ? 'milk' : prep.espresso || prep.workAction === 'espresso' ? 'espresso' : 'empty';
  const fill = prep.mixed ? 73 : prep.milkCount ? 68 : prep.espresso ? 44
    : prep.workAction === 'espresso' ? 44 * prep.workProgress / 100
      : prep.workAction === 'milk' ? 44 + 24 * prep.workProgress / 100 : 0;
  const liquidLabel = { empty:'Хоосон аяга', espresso:'Эспрессо', milk:'Эспрессо + сүү', latte:'Хутгасан латте' }[liquid];
  const itemButton = (id, label, src, enabled = true, count = '') => `<button type="button" class="station-ingredient ${stationItemSelected === id ? 'selected' : ''} ${enabled ? '' : 'dim'}"
    data-act="stationItem" data-station-item="${id}" ${enabled ? '' : 'disabled'} aria-pressed="${stationItemSelected === id}">
    <span class="ingredient-image">${src}</span><span>${label}</span>${count ? `<small>${count}</small>` : ''}</button>`;
  const image = (path, alt, cls = '') => `<img class="${cls}" src="./assets/latte/${path}" alt="${alt}" draggable="false">`;
  const target = (id, title, content, ready = true, cls = '') => `<button type="button" class="station-target ${cls} ${ready ? '' : 'locked'}"
    data-act="stationTarget" data-target="${id}" ${ready ? '' : 'disabled'} aria-label="${title}">${content}<span class="target-label">${title}</span></button>`;
  const cupColor = prep.mixed ? '#b88450' : prep.workAction === 'milk' ? '#b68b65' : prep.espresso || prep.workAction === 'espresso' ? '#59331f' : '#c5a27c';
  const cupArt = `<div class="latte-cup-visual ${liquid}" style="--cup-fill:${fill}%;--liquid-color:${cupColor}">
    ${image(LATTE_ART.cup,'Сонгосон шаазан аяга','cup-photo')}<span class="cup-liquid"></span>${prep.espresso || prep.workAction ? '<span class="cup-steam"></span>' : ''}</div>`;
  const workButton = (action, text, disabled) => `<button type="button" class="btn gold" data-act="${action}" ${disabled ? 'disabled' : ''}>${text}</button>`;
  return `<section class="latte-station" aria-label="Латте бэлтгэх станц">
    <header class="station-heading"><div><span class="ticket-kicker">ЗАХИАЛГА · ${c.name}</span><h2>Гараар латте бэлтгэх</h2>
      <p class="station-instruction">${LATTE_LABELS[step] || 'Аяга бэлтгэж байна'}</p></div>
      <div class="station-order"><span class="mn" lang="mn">${order.mn}</span><div><small>ЗАХИАЛСАН</small><b>${order.cy}</b>
        <small>Чанар <strong>${Math.max(0,prep.quality)}%</strong></small></div></div></header>
    <div class="latte-steps" aria-label="Бэлтгэлийн явц">${LATTE_STEPS.map(([id,label], i) => `<span class="latte-step ${i < stepIndex ? 'complete' : i === stepIndex ? 'current' : ''}"><i>${i < stepIndex ? '✓' : i + 1}</i>${label}</span>`).join('')}</div>
    <div class="station-worktop">
      <div class="appliance grinder ${prep.groundCoffee ? 'ground' : ''} ${prep.workAction === 'grind' ? 'grinding' : ''}">
        <div class="appliance-top"><span>НУНТАГЛАГЧ</span><i></i></div>
        <div class="grinder-hopper">${image(LATTE_ART.beans,'Кофены үрний уут','ingredient-photo')}</div>
        <div class="grinder-body"><span class="grinder-dial"></span><span class="grinder-spout"></span></div>
        ${target('grinder','Үр хийх',`<span class="drop-graphic">${prep.beansAdded ? 'Үр орсон' : 'Энд хийнэ'}</span>`,step === 'beans','grinder-drop')}
        ${step === 'grind' ? `<div class="appliance-action">${workButton('startGrind',prep.workAction === 'grind' ? 'Нунтаглаж байна…' : 'Нунтаглах',Boolean(prep.workAction))}</div>` : ''}
      </div>
      <div class="appliance espresso-machine ${prep.espresso || prep.workAction === 'espresso' ? 'brewing' : ''}">
        <div class="appliance-top"><span>ЭСПРЕССО МАШИН</span><i></i></div><div class="machine-face">
          <div class="machine-gauge"><i></i></div><div class="machine-display"></div>
          <div class="machine-group">${target('machine','Портафильтр',`<span>${prep.portafilterLoaded ? 'КОФЕ' : 'ХОЛБОХ'}</span>`,step === 'portafilter','portafilter-target')}</div>
          ${target('cupDock','Аягыг энд байрлуулах',cupArt,cupSelected && step === 'cupUnder','cup-target')}
        </div><div class="machine-drip"></div>
        ${step === 'espresso' ? `<div class="appliance-action">${workButton('startEspresso',prep.workAction === 'espresso' ? 'Хандалж байна…' : 'Эспрессо хандлах',Boolean(prep.workAction))}</div>` : ''}
      </div>
      <div class="station-side">
        <div class="station-current-cup"><small>${liquidLabel}</small>${cupSelected ? cupArt : `<span class="empty-cup-slot">Аяга сонгоогүй</span>`}</div>
        ${step === 'milk' || step === 'milkPouring' ? `<div class="milk-pour-area ${prep.workAction === 'milk' ? 'pouring' : ''}">${target('cup','Сүүгээ аяганд хийх',image(LATTE_ART.milk,'Сүүний сав','ingredient-photo'),!prep.workAction,'milk-target')}
          ${prep.workAction === 'milk' ? '<span class="pour-stream"></span>' : ''}</div>` : ''}
        ${step === 'sugar' ? `<div class="sugar-row"><span>Нэг халбага сахар нэмж болно</span>
          ${target('cup','Сахар нэмэх',I('candy'),true,'sugar-target')}</div>${workButton('skipSugar','Сахаргүй үргэлжлүүлэх',false)}` : ''}
        ${step === 'mix' || step === 'mixing' ? `<div class="mix-cup">${cupArt}<span class="mix-swirl"></span></div>${workButton('startMix',prep.workAction === 'mix' ? 'Хутгаж байна…' : 'Сайтар хутгах',Boolean(prep.workAction))}` : ''}
        ${step === 'ready' ? `<div class="ready-cup">${cupArt}<p>Бэлэн ундаа · чанар ${prep.quality}%</p><button class="btn gold" data-act="deliverLatte">${I('bell')}Зочинд хүргэх</button></div>` : ''}
      </div>
    </div>
    <footer class="station-footer"><div class="ingredient-tray">
      ${itemButton('cup','Шаазан аяга',image(LATTE_ART.cup,'Шаазан аяга','ingredient-photo'),!cupSelected || step === 'cupUnder' && !cupPlaced,'')}
      ${itemButton('beans','Кофены үр',image(LATTE_ART.beans,'Кофены үр','ingredient-photo'),true,prep.beansAdded ? 'Хийсэн' : '')}
      ${step === 'portafilter' ? itemButton('portafilter','Портафильтр',I('cup'),true,'') : ''}
      ${itemButton('milk','Сүүний сав',image(LATTE_ART.milk,'Сүүний сав','ingredient-photo'),true,prep.milkCount ? 'Хийсэн' : '')}
      ${itemButton('sugar','Сахар',I('candy'),true,prep.sugarCount + ' / 1')}
    </div><div class="station-progress"><div class="progress-label"><span id="stationWorkStatus">${prep.workAction ? Math.round(prep.workProgress) + '%' : 'БЭЛТГЭЛ'}</span>
      <span>${prep.workAction ? 'Ажиллаж байна' : `Алдаа ${prep.errors}`}</span></div><div class="prog"><i id="stationProgress" style="width:${prep.workProgress || 0}%"></i></div>
      <button class="btn cream sm" data-act="trashLatte">${I('spray')}Хаяж, дахин эхлэх</button></div></footer>
  </section>`;
}

function panelServe() {
  const ready = custs.filter(c => c.state === 'ready');
  const sel = ready.find(c => c.id === ui.serveSel) || ready[0];
  if (!sel) return `<section class="counter-ticket counter-ticket-empty"><span class="ticket-kicker">ХҮРГЭЛТ</span><h2>Бэлэн ундаа алга</h2><p>Эхлээд захиалгыг уншиж, кофегоо гараар бэлтгээрэй.</p></section>`;
  const quality = sel.order[0].quality || 0;
  return `<section class="counter-ticket delivery-ticket"><div class="ticket-customer">${avatar(sel)}<div><span class="ticket-kicker">ХҮРГЭХЭД БЭЛЭН</span><h2>${sel.name}</h2></div></div>
    <div class="ticket-order">${itemIco('coffee')}<div class="ticket-order-copy"><span>ЗАХИАЛГА · ${sel.order[0].cy}</span><strong>Чанар ${quality}%</strong></div>
      <button class="btn gold" data-act="serve" data-id="${sel.id}">${I('bell')}Хүргэж өгөх</button></div>
    <small class="ticket-foot">ЗОЧИНД ХҮРГЭСНИЙ ДАРАА ЗООС, XP ОЛГОНО</small></section>`;
}

function panelClean() {
  const d = tables.filter(t => t.dirty);
  const pct = Math.round((tables.length - d.length) / tables.length * 100);
  const list = d.length ? d.map(t => `<div class="row">${I('box')}<div class="g"><b>Ширээ цэвэрлэх №${t.id + 1}</b><br><small>3 удаа арчина (${t.clean}/3)</small></div>
      <button class="btn pink sm" data-act="wipe" data-id="${t.id}">${I('cloth')}Арчих</button></div>`).join('')
    : `<div class="note">${I('check')}<br>Бүх ширээ цэвэрхэн!</div>`;
  return `<section class="card" style="flex:1.1"><div class="head">${I('paw')}Цэвэрлэх ажлууд</div><div class="cbody">${list}</div></section>
    <div class="trayzone"><div class="tools"><div>${I('spray')}Цэвэрлэгч шингэн</div><div>${I('cloth')}Алчуур</div><div>${I('bin')}Хогийн сав</div></div></div>
    <section class="card" style="flex:.9"><div class="head">${I('paw')}Цэвэрлэгээний явц</div><div class="cbody">
      <div class="row"><div class="g"><b>${pct}%</b><div class="prog green-fill" style="margin-top:.4cqw"><i style="width:${pct}%"></i></div></div></div>
      <div class="row"><div class="g"><small>Нийт цэвэрлэсэн ширээ</small><br><b>${S.stats.cleaned}</b></div></div></div></section>`;
}

function panelShop() {
  const secs = [['decor', 'Чимэглэл'], ['skin', 'Ширээний өнгө'], ['wall', 'Ханын өнгө']];
  const items = SHOP.filter(x => x.type === ui.shopSec).map(x => {
    const owned = S.owned.includes(x.id), locked = S.level < x.lv;
    const equipped = (x.type === 'skin' && S.skin === x.id) || (x.type === 'wall' && S.wall === x.id);
    let btn;
    if (owned && x.type === 'decor') btn = '<button class="btn sm" disabled>Байрлуулсан</button>';
    else if (owned) btn = equipped ? '<button class="btn sm" disabled>Ашиглаж байна</button>' : `<button class="btn sm" data-act="equip" data-id="${x.id}">Ашиглах</button>`;
    else if (locked) btn = `<button class="btn cream sm" disabled>${I('lock')}Түвшин ${x.lv}</button>`;
    else btn = `<button class="btn sm" data-act="buy" data-id="${x.id}">Авах ${I('paw')} ${x.cost}</button>`;
    return `<div class="uc ${owned ? 'owned' : ''} ${locked ? 'locked' : ''}"><div class="top">${x.type === 'decor' ? decoIco(x) : swatch(x)}<h4>${x.name}</h4></div>
      ${x.type === 'decor' ? '<p>Кафег тохилог болгож, зочин татна (+3%)</p>' : ''}${btn}</div>`;
  }).join('');
  return `<div class="banner"><div class="title">${I('cart')}Дэлгүүр</div></div>
    <div class="sub">Хадгалсан зоосоор кафегаа чимээрэй</div>
    <div class="tabsel" style="justify-content:center;margin-bottom:1.2cqw">${secs.map(([id, n]) => `<button class="${ui.shopSec === id ? 'on' : ''}" data-act="shopSec" data-id="${id}" style="font-size:1.6cqw;padding:.5cqw 2cqw">${n}</button>`).join('')}</div>
    <div class="cards">${items}</div>`;
}

function panelUp() {
  const total = Object.values(S.up).reduce((a, b) => a + b - 1, 0), maxTotal = UPGRADES.length * 4;
  const cards = UPGRADES.map(u => {
    const lv = S.up[u.id], max = lv >= 5, cost = u.base * lv, req = UP_REQ[lv + 1];
    let btn;
    if (max) btn = '<button class="btn sm" disabled>Дээд түвшин</button>';
    else if (S.level < req) btn = `<button class="btn cream sm" disabled>${I('lock')}Түвшин ${req} хэрэгтэй</button>`;
    else btn = `<button class="btn" data-act="upgrade" data-id="${u.id}">Сайжруулах ${I('paw')} ${cost}</button>`;
    let unlock = '';
    if ((u.id === 'drink' || u.id === 'food') && !max) {
      const nxt = ITEMS.filter(i => i.kind === u.id && i.lv === lv + 1);
      if (nxt.length) unlock = `<div class="unlock"><small>Дараагийн түвшинд нээгдэх</small></div><div class="unlock">${nxt.map(i => `<div>${itemIco(i.id)}${i.cy}</div>`).join('')}</div>`;
    }
    const a = effect(u.id, lv), b = max ? null : effect(u.id, lv + 1);
    return `<div class="uc"><div class="top">${I(u.ico, u.ico === 'cup' ? '#7a4a2b' : undefined)}<h4>${u.name}</h4></div>
      <span class="lvl">Lv. ${lv} / 5</span>
      <div class="stars">${'★'.repeat(lv)}<span class="off">${'★'.repeat(5 - lv)}</span></div>
      <p>${u.desc}</p>
      <div class="eff"><div>Өмнөх<b>${a[0]}</b>${a[1]}</div>${b ? `<span>➜</span><div class="nx">Дараах<b>${b[0]}</b>${b[1]}</div>` : ''}</div>
      ${unlock}${btn}</div>`;
  }).join('');
  return `<div class="banner">
      <div class="mascot"><div class="face">${person(GUIDE, 'happy')}</div>
        <div class="bubble"><div>${I('check')}Жороо сайжруулах</div><div>${I('check')}Шинэ цэс нээх</div><div>${I('check')}Илүү олон зочин татах</div></div></div>
      <div class="title">${I('paw')}Шинэчлэх</div></div>
    <div class="sub">Кафегоо улам сайжруулж, шинэ цэс нээж, илүү олон зочин хүлээж авъя!</div>
    <div class="cards">${cards}</div>
    <div class="totalbar">${I('gift')}<span>Нийт шинэчлэх түвшин: <b>${total} / ${maxTotal}</b></span><div class="prog green-fill"><i style="width:${total / maxTotal * 100}%"></i></div></div>`;
}

function panelDictionary() {
  const learned = [...new Set(S.dictionary || [])].map(id => ITEMS.find(item => item.id === id)).filter(Boolean);
  const unverified = ITEMS.filter(item => !item.verified || !item.mn);
  const learnedCards = learned.length ? learned.map(item => `<article class="dict-card">
    <div class="mn">${item.mn}</div>
    <div class="dict-art">${ART.item(item.id)}</div>
    <div class="g"><strong>${item.cy}</strong><br><small class="verified">Өмнөх цэсний үг</small></div>
  </article>`).join('') : '<div class="note">Захиалгыг зөв уншихад үгс энд цугларна.</div>';
  const unverifiedCards = unverified.map(item => `<article class="dict-card">
    <div class="mn unverified">Үсэг<br>баталгаагүй</div>
    <div class="dict-art">${ART.item(item.id)}</div>
    <div class="g"><strong>${item.cy}</strong><br><small class="unverified">Үндэсний бичгийн хэлбэр баталгаажаагүй</small></div>
  </article>`).join('');
  return `<div class="banner"><div class="title">${I('book')}Үгийн сан</div></div>
    <div class="sub">Сурсан үг: ${learned.length} · Үндэсний бичгийн хэлбэрийг босоогоор харуулна.</div>
    <div class="actions"><button class="btn cream sm hint-toggle" data-act="toggleCyrillic">${ui.showCyrillic ? 'Кирилл тайлбарыг нуух' : 'Кирилл тайлбарыг харах'}</button></div>
    <h3>Сурсан үгс</h3><div class="dict-list">${learnedCards}</div>
    ${ui.showCyrillic ? `<h3>Баталгаажаагүй бичлэг</h3><div class="dict-list">${unverifiedCards}</div>` : ''}`;
}

function renderAll() { updateHud(); renderScene(); renderTabs(); renderPanel(); }

/* ---------- ЗАХИАЛГА УНШИХ ---------- */
function rewardFor() {
  const r = 2 * (1 + S.up.drink * 0.1);
  return Math.floor(r) + (Math.random() < r - Math.floor(r) ? 1 : 0);
}

function openOrder(cid) {
  const c = custById(cid); if (!c || c.state !== 'wait') return;
  ui.orderCid = cid;
  $('#modal').innerHTML = `<div class="sheet">
    <h2>${I('pencil')}${c.name}-ийн захиалга · Ширээ №${c.table + 1}</h2>
    <p>Үндэсний бичгээр бичсэн захиалгыг уншаад кирилл үсгээр бичнэ үү.</p>
    <div class="paper">${c.order.map((o, i) => `<div class="col ${o.ok ? 'ok' : ''}" data-col="${i}">
      <div class="mn" lang="mn">${o.mn}</div>
      <input type="text" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="кирилл бичиг…" ${o.ok ? `disabled value="${o.cy}"` : ''}>
      <div class="hint" data-hint="${i}"></div></div>`).join('')}</div>
    <div class="msg" id="orderMsg">Савны багтаамж: ${S.jar} / ${jarCap()}</div>
    <div class="actions">
      <button class="btn cream sm" data-act="hint">Тусламж (шагнал багасна)</button>
      <button class="btn cream sm" data-act="closeModal">Хаах</button>
      <button class="btn" data-act="checkOrder">Шалгах ${I('check')}</button>
    </div></div>`;
  $('#modal').classList.add('open');
  $('#modal input')?.focus();
}

function checkOrder() {
  const c = custById(ui.orderCid); if (!c) return closeModal();
  let all = true;
  c.order.forEach((o, i) => {
    if (o.ok) return;
    const inp = $(`input[data-i="${i}"]`), col = $(`[data-col="${i}"]`);
    if (inp && norm(inp.value) === norm(o.cy)) {
      o.ok = true; inp.disabled = true; col.classList.remove('shake'); col.classList.add('ok');
      S.stats.translated++;
      S.dictionary = [...new Set([...(S.dictionary || []), o.id])];
    } else {
      all = false; col.classList.remove('shake'); void col.offsetWidth; col.classList.add('shake');
    }
  });
  if (all) {
    c.state = 'prep'; c.patience = c.max = 90;
    toast('Зөв уншлаа. Одоо кофегоо гараар бэлтгээрэй.');
    closeModal(); renderAll(); save(); beep(660, .1);
  } else {
    beep(240, .2, 'triangle');
    $('#orderMsg').textContent = 'Буруу байна — дахин оролдоно уу.';
  }
}

function showHint() {
  const c = custById(ui.orderCid); if (!c) return;
  c.order.forEach((o, i) => {
    if (o.ok) return; o.hint = true;
    $(`[data-hint="${i}"]`).textContent = `«${o.cy[0]}…» · ${o.cy.replace(/ /g, '').length} үсэг`;
  });
}

function closeModal() { ui.orderCid = null; $('#modal').classList.remove('open'); $('#modal').innerHTML = ''; }

/* ---------- БЭЛТГЭХ / ХҮРГЭХ / ЦЭВЭРЛЭХ ---------- */
function makeItem(cid, i) {
  if (prep) return;
  const c = custById(cid); if (!c || c.state !== 'prep' || c.order[i].made) return;
  if (c.order[i].id !== 'coffee') return toast('Энэ бүтээгдэхүүний жор хараахан нээгдээгүй байна.');
  prep = {
    cid, idx:i, phase:'latte', step:'chooseCup', quality:100, errors:0,
    cupSelected:false, cupDocked:false, beansAdded:false, groundCoffee:false,
    portafilterLoaded:false, espresso:false, milkCount:0, sugarCount:0, mixed:false,
    workAction:null, workProgress:0, ingredientCounts:{}, wrongIngredients:[],
  };
  stationItemSelected = null;
  beep(520, .08); renderAll(); save();
}
function addIngredient(id) {
  if (!prep || prep.phase !== 'recipe' || !INGREDIENTS.some(ingredient => ingredient.id === id)) return;
  prep.ingredients.push(id);
  renderPanel();
}
function finishRecipe() {
  if (!prep || prep.phase !== 'recipe') return;
  const c = custById(prep.cid), item = c?.order[prep.idx];
  if (!item) { prep = null; renderAll(); return; }
  const expected = RECIPES[item.id] || [];
  if (expected.length !== prep.ingredients.length || expected.some((id, i) => prep.ingredients[i] !== id)) {
    toast('Орц эсвэл дараалал буруу байна. Дахин оролдоно уу.');
    beep(240, .2, 'triangle');
    return;
  }
  prep.phase = 'cooking'; prep.t = 0;
  beep(620, .1); renderPanel(); save();
}
function clearRecipe() {
  if (!prep || prep.phase !== 'recipe') return;
  prep.ingredients = []; renderPanel();
}
function cancelPrep() {
  prep = null; renderAll(); save();
}
function finishPrep() {
  if (!prep || prep.phase !== 'latte') return;
  prep.phase = 'ready'; prep.step = 'ready'; prep.mixed = true;
  prep.workAction = null; prep.workProgress = 100;
  const c = custById(prep.cid);
  if (!c) { prep = null; renderAll(); return; }
  toast('Латте бэлэн. Зочинд хүргэж өгөөрэй.'); beep(700, .1);
  renderAll(); save();
}
function serve(cid) {
  const c = custById(cid); if (!c || c.state !== 'ready') return;
  const quality = Math.max(0, Math.min(100, Number(c.order[0]?.quality ?? 100)));
  const coins = Math.round(12 * quality / 100);
  const baseXp = Math.round(15 * quality / 100);
  const xp = Math.round(baseXp * (1 + S.up.food * 0.1));
  c.state = 'eat'; c.eatT = 8; c.cheerT = 1.5; S.stats.served++;
  S.paws += coins;
  if (prep?.cid === c.id) prep = null;
  stationItemSelected = null;
  addXp(baseXp); chime();
  toast(`Зочин амталлаа · ${quality}% чанар · +${coins} зоос · +${xp} XP`);
  const coinHud = $('#hudPaws');
  coinHud.classList.remove('coin-pop'); void coinHud.offsetWidth; coinHud.classList.add('coin-pop');
  save(); renderAll();
}

function penalizePreparation(id) {
  stationItemSelected = null;
  prep.errors++;
  prep.quality = Math.max(0, prep.quality - 12);
  prep.wrongIngredients.push(id);
  prep.ingredientCounts[id] = (prep.ingredientCounts[id] || 0) + 1;
  toast('Орц эсвэл дараалал буруу — чанар буурлаа.');
  beep(240, .14, 'triangle');
  renderPanel(); save();
}
function stationItem(id) {
  if (!prep || prep.phase !== 'latte' || prep.workAction) return;
  if (id === 'cup' && prep.step === 'chooseCup') {
    prep.cupSelected = true; prep.ingredientCounts.cup = 1; prep.step = 'beans';
    stationItemSelected = null;
    toast('Аяга сонголоо. Кофены үрээ нунтаглагчид хийнэ үү.');
    renderAll(); save(); return;
  }
  if (id === 'portafilter' && !prep.groundCoffee) return toast('Эхлээд кофены үрээ нунтаглана уу.');
  stationItemSelected = id;
  renderPanel();
}
function stationDrop(id, target) {
  if (!prep || prep.phase !== 'latte' || prep.workAction) return;
  if (!id) return;
  if (target === 'grinder' && id === 'beans' && prep.step === 'beans') {
    prep.beansAdded = true; prep.ingredientCounts.coffeeBeans = 1; prep.step = 'grind';
    stationItemSelected = null; beep(460, .08); renderAll(); save(); return;
  }
  if (target === 'machine' && id === 'portafilter' && prep.step === 'portafilter' && prep.groundCoffee) {
    prep.portafilterLoaded = true; prep.ingredientCounts.groundCoffee = 1; prep.step = 'cupUnder';
    stationItemSelected = null; beep(540, .08); renderAll(); save(); return;
  }
  if (target === 'cupDock' && id === 'cup' && prep.step === 'cupUnder' && prep.portafilterLoaded) {
    prep.cupDocked = true; prep.ingredientCounts.cup = 1; prep.step = 'espresso';
    stationItemSelected = null; beep(540, .08); renderAll(); save(); return;
  }
  if (target === 'cup' && id === 'milk' && prep.step === 'milk') {
    prep.ingredientCounts.milk = (prep.ingredientCounts.milk || 0) + 1;
    prep.workAction = 'milk'; prep.workProgress = 0; prep.step = 'milkPouring';
    stationItemSelected = null; beep(480, .08); renderAll(); save(); return;
  }
  if (target === 'cup' && id === 'sugar' && prep.step === 'sugar') {
    prep.sugarCount++; prep.ingredientCounts.sugar = prep.sugarCount;
    if (prep.sugarCount > 1) prep.quality = Math.max(0, prep.quality - 12);
    prep.step = 'mix'; stationItemSelected = null;
    toast(prep.sugarCount > 1 ? 'Илүүдэл сахар нэмэгдлээ — чанар буурлаа.' : 'Нэг халбага сахар нэмлээ.');
    renderAll(); save(); return;
  }
  penalizePreparation(id);
  stationItemSelected = null;
}
function startStationWork(action) {
  if (!prep || prep.phase !== 'latte' || prep.workAction) return;
  const allowed = {
    grind: prep.step === 'grind' && prep.beansAdded,
    espresso: prep.step === 'espresso' && prep.cupDocked && prep.portafilterLoaded,
    milk: prep.step === 'milk' && prep.espresso,
    mix: prep.step === 'mix' && prep.milkCount === 1,
  };
  if (!allowed[action]) return toast('Алхамын дарааллыг шалгана уу.');
  prep.workAction = action; prep.workProgress = 0;
  if (action === 'milk') prep.step = 'milkPouring';
  if (action === 'mix') prep.step = 'mixing';
  beep(action === 'grind' ? 350 : 600, .1);
  renderAll(); save();
}
function completeStationWork() {
  if (!prep || prep.phase !== 'latte' || !prep.workAction) return;
  const action = prep.workAction;
  prep.workAction = null; prep.workProgress = 0;
  if (action === 'grind') {
    prep.groundCoffee = true; prep.ingredientCounts.groundCoffee = 1; prep.step = 'portafilter';
    toast('Кофены үр жигд нунтаглагдлаа.');
  } else if (action === 'espresso') {
    prep.espresso = true; prep.ingredientCounts.water = 1; prep.step = 'milk';
    toast('Эспрессо аяганд хандлагдлаа.');
  } else if (action === 'milk') {
    prep.milkCount = 1; prep.step = 'sugar';
    toast('Сүү нэмлээ. Сахар сонгох эсвэл алгасаж болно.');
  } else if (action === 'mix') {
    prep.mixed = true; finishPrep(); return;
  }
  renderAll(); save();
}
function skipSugar() {
  if (!prep || prep.phase !== 'latte' || prep.step !== 'sugar') return;
  prep.step = 'mix'; stationItemSelected = null; renderAll(); save();
}
function discardLatte() {
  if (!prep || prep.phase !== 'latte' && prep.phase !== 'ready') return;
  const c = custById(prep.cid);
  if (c) c.order[prep.idx].made = false;
  const cid = prep.cid, idx = prep.idx;
  const item = custById(cid)?.order[idx];
  if (item) prep = {
    cid, idx, phase:'latte', step:'chooseCup', quality:100, errors:0,
    cupSelected:false, cupDocked:false, beansAdded:false, groundCoffee:false,
    portafilterLoaded:false, espresso:false, milkCount:0, sugarCount:0, mixed:false,
    workAction:null, workProgress:0, ingredientCounts:{}, wrongIngredients:[],
  };
  stationItemSelected = null;
  toast('Ундааг асгаж, аягыг цэвэрлэлээ.');
  renderAll(); save();
}
function deliverLatte() {
  if (!prep || prep.phase !== 'ready') return;
  const c = custById(prep.cid), item = c?.order[prep.idx];
  if (!c || !item) return;
  item.made = true; item.quality = prep.quality;
  c.state = 'ready'; c.patience = c.max = 90;
  serve(c.id);
}
function wipe(tid) {
  const t = tables[tid]; if (!t || !t.dirty) return;
  t.clean++; beep(400 + t.clean * 100, .06);
  if (t.clean >= 3) { t.dirty = false; S.stats.cleaned++; toast('Ширээ №' + (tid + 1) + ' цэвэрхэн боллоо'); }
  renderAll(); save();
}
function deposit() {
  if (!S.jar) return toast('Сав хоосон байна');
  const n = S.jar; S.paws += n; S.jar = 0; chime(); toast('+' + n + ' зоос хадгаллаа'); save(); updateHud();
  $('#hudPaws').classList.remove('coin-pop'); void $('#hudPaws').offsetWidth; $('#hudPaws').classList.add('coin-pop');
}

/* ---------- ДЭЛГҮҮР / ШИНЭЧЛЭЛТ ---------- */
function ensureTables() { while (tables.length < tableCount()) tables.push({ id:tables.length, cust:null, dirty:false, clean:0 }); }
function buy(id) {
  const x = SHOP.find(i => i.id === id);
  if (!x || S.owned.includes(id) || S.level < x.lv) return;
  if (S.paws < x.cost) return toast('Савар хүрэлцэхгүй байна');
  S.paws -= x.cost; S.owned.push(id);
  if (x.type === 'skin') S.skin = id;
  if (x.type === 'wall') S.wall = id;
  chime(); toast(x.name + ' авлаа!'); save(); renderAll();
}
function equip(id) {
  const x = SHOP.find(i => i.id === id); if (!x || !S.owned.includes(id)) return;
  if (x.type === 'skin') S.skin = id;
  if (x.type === 'wall') S.wall = id;
  save(); renderAll();
}
function upgrade(id) {
  const u = UPGRADES.find(i => i.id === id), lv = S.up[id];
  if (lv >= 5 || S.level < UP_REQ[lv + 1]) return;
  const cost = u.base * lv;
  if (S.paws < cost) return toast('Савар хүрэлцэхгүй байна');
  S.paws -= cost; S.up[id]++; ensureTables(); chime();
  toast(u.name + ' → ' + S.up[id]); save(); renderAll();
}

/* ---------- ЦОНХНУУД ---------- */
function showHelp() {
  $('#modal').innerHTML = `<div class="sheet"><h2>${I('book')}Заавар</h2>
   <ul>
    <li><b>Захиалга унших:</b> зочны тасалбар дээрх босоо монгол бичгийг уншаад кириллээр бичнэ. Зөв хариултыг захиалгын үеэр шууд харуулахгүй.</li>
    <li><b>Латте хийх:</b> аяга сонгоод кофены үрийг нунтаглагчид чирж оруулна. Нунтаг кофег бариулд хийж, аягаа машины доор тавиад эспрессо хандална.</li>
    <li><b>Сүү, хутгах:</b> сүүний савыг аяган дээр чирж эсвэл эхлээд савыг, дараа нь аягыг товшино. Хүсвэл нэг халбага сахар нэмээд ундааг хутгана.</li>
    <li><b>Хүргэх, шагнал:</b> зөвхөн бэлэн ундааг хүргэсний дараа чанарт тохирсон зоос, туршлага авна. Алдаа гарвал хогийн саванд хийж дахин эхэлнэ.</li>
    <li><b>Хадгалах:</b> явц автоматаар энэ төхөөрөмжийн localStorage-д хадгалагдана. Цуглуулсан зоосыг дээд талын «Хадгалах» товчоор дансанд шилжүүлж болно.</li>
    <li><b>Цэвэрлэх:</b> зочин явсны дараа ширээг 3 удаа арчина. Бохир ширээнд шинэ зочин суухгүй.</li>
    <li><b>Дэлгүүр:</b> хадгалсан зоосоор тавилга, ургамал, гэрэл, сандал, ширээ, муурны ор болон чимэглэл авна.</li>
    <li><b>Шинэчлэх:</b> ундаа, амттан, хурд, ширээ, нэр хүнд, савны багтаамжийг сайжруулна. Шинэ төрөл нэмэх тусам илүү олон зочин ирнэ.</li>
    <li><b>Жор:</b> орцыг аяга эсвэл таваг дээр зөв дарааллаар товшиж эсвэл чирж оруулаад шалгана.</li>
    <li><b>Үгийн сан:</b> зөв уншсан үгс хадгалагдана. Баталгаажаагүй үгс тусдаа тэмдэгтэй бөгөөд захиалгад ашиглагдахгүй.</li>
    <li>Зочин хэт удаан хүлээвэл гарч явна. Тоглоом 1-5 түвшинтэй.</li>
   </ul>
   <p>Монгол бичиг гарч ирэхгүй бол төхөөрөмж дээрээ <i>Noto Sans Mongolian</i> эсвэл <i>Mongolian Baiti</i> фонт суулгана уу.</p>
   <div class="actions"><button class="btn sm" data-act="closeModal">Ойлголоо</button></div></div>`;
  $('#modal').classList.add('open');
}
function showSettings() {
  $('#modal').innerHTML = `<div class="sheet"><h2>${I('gear')}Тохиргоо</h2>
   <p><button class="btn cream sm" data-act="toggleSound">Дуу: ${S.sound ? 'Асаалттай' : 'Унтраалттай'}</button></p>
   <p><button class="btn pink sm" data-act="resetSave">Хадгалалтыг устгах</button></p>
   <div class="actions">${$('#game').classList.contains('active') ? '<button class="btn cream sm" data-act="toTitle">Үндсэн цэс</button>' : ''}
   <button class="btn sm" data-act="closeModal">Хаах</button></div></div>`;
  $('#modal').classList.add('open');
}
function showWin() {
  $('#modal').innerHTML = `<div class="sheet" style="text-align:center"><h2 style="justify-content:center">Баяр хүргэе!</h2>
   <p>Та 5-р түвшинд хүрч, кафегаа хөгжүүллээ!<br>Үргэлжлүүлэн тоглож, үгийн сангаа нэмээрэй.</p>
   <div class="actions" style="justify-content:center"><button class="btn gold" data-act="closeModal">Үргэлжлүүлэх</button></div></div>`;
  $('#modal').classList.add('open');
}

/* ---------- ГАРЧИГ ДЭЛГЭЦ ---------- */
function buildTitle() {
  $('#title').innerHTML = `<div class="bg">${titleBgSvg()}</div>
   <div class="title-warmth" aria-hidden="true"></div>
   <div class="t-sign"><div class="t-cup">${ART.cup('#6b4226')}</div>
     <small>МӨНГӨЛ БИЧГИЙН КОФЕ ШОП</small>
     <h1>ӨХӨӨРДӨМ<br>КАФЕ</h1>
     <p>Дулаан уулзалт, сайхан амт</p></div>
   <div class="t-menu">
     <button class="btn gold" data-act="newGame">${I('paw', '#d9772f')}Тоглох</button>
     <button class="btn cream" id="btnContinue" data-act="continueGame">${I('heart')}Үргэлжлүүлэх</button>
     <button class="btn cream" data-act="settings">${I('gear')}Тохиргоо</button>
     <button class="btn cream" data-act="help">${I('book')}Тоглох заавар</button></div>
   <div class="t-cat">${ART.plant()}</div><div class="t-sleep">${sleepCatSvg()}</div>`;
}

/* ---------- ЭХЛҮҮЛЭХ ---------- */
function show(id) { $$('.screen').forEach(s => s.classList.toggle('active', s.id === id)); }
let loadedRuntime = null;
function startGame(loaded) {
  if (!loaded) { S = fresh(); loadedRuntime = null; }
  ui.tab = 'prep'; ui.orderCid = null; ui.serveSel = null;
  let migratedOrders = false;
  if (loaded && loadedRuntime) {
    tables = Array.isArray(loadedRuntime.tables) ? loadedRuntime.tables : [];
    custs = Array.isArray(loadedRuntime.custs) ? loadedRuntime.custs : [];
    prep = loadedRuntime.prep && typeof loadedRuntime.prep === 'object' ? loadedRuntime.prep : null;
    if (prep && !['latte','ready'].includes(prep.phase)) prep = null;
    for (const c of custs) {
      if (c.state === 'eat' || !Array.isArray(c.order) || c.order.every(o => o.id === 'coffee')) continue;
      c.order = makeOrder(); c.state = 'wait'; c.patience = c.max = 80;
      migratedOrders = true;
    }
    spawnT = Number.isFinite(loadedRuntime.spawnT) ? loadedRuntime.spawnT : 8;
    custSeq = Number.isFinite(loadedRuntime.custSeq) ? loadedRuntime.custSeq : 0;
  } else {
    tables = []; custs = []; prep = null; spawnT = 2; custSeq = 0;
  }
  ensureTables(); show('game');
  if (!custs.length) spawnCustomer();
  if (!loaded || !loadedRuntime) spawnT = 14;
  renderAll();
  if (migratedOrders) toast('Хуучин жорын захиалгыг шинэ гараар бэлтгэх кофены захиалгаар сольлоо.');
  save();
}
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const d = JSON.parse(raw);
    if (!d || typeof d !== 'object' || !Number.isFinite(Number(d.level))) return false;
    const defaults = fresh();
    S = { ...defaults, ...d };
    S.level = Math.max(1, Math.min(MAX_LEVEL, Math.floor(Number(d.level))));
    S.xp = Math.max(0, Math.floor(Number(d.xp) || 0));
    if (S.level === MAX_LEVEL) S.xp = 0;
    S.paws = Math.max(0, Math.floor(Number(d.paws) || 0));
    S.jar = Math.max(0, Math.floor(Number(d.jar) || 0));
    S.up = { ...defaults.up, ...(d.up && typeof d.up === 'object' ? d.up : {}) };
    Object.keys(defaults.up).forEach(id => {
      S.up[id] = Math.max(1, Math.min(5, Math.floor(Number(S.up[id]) || 1)));
    });
    S.owned = [...new Set([...defaults.owned, ...(Array.isArray(d.owned) ? d.owned.filter(id => SHOP.some(item => item.id === id)) : [])])];
    S.skin = S.owned.includes(d.skin) && SHOP.some(item => item.id === d.skin && item.type === 'skin') ? d.skin : 'tbl0';
    S.wall = S.owned.includes(d.wall) && SHOP.some(item => item.id === d.wall && item.type === 'wall') ? d.wall : 'wall0';
    S.dictionary = Array.isArray(d.dictionary) ? [...new Set(d.dictionary.filter(id => ITEMS.some(item => item.id === id && item.verified && item.mn)))] : [];
    S.stats = { ...defaults.stats, ...(d.stats && typeof d.stats === 'object' ? d.stats : {}) };
    S.sound = d.sound !== false;
    S.won = S.level >= MAX_LEVEL && Boolean(d.won);
    delete S.runtime;
    loadedRuntime = d.runtime && typeof d.runtime === 'object' ? d.runtime : null;
    return true;
  } catch (e) {
    console.warn('Хадгалсан явцыг уншиж чадсангүй:', e);
    toast('Хадгалалтыг уншиж чадсангүй. Шинэ тоглоом эхлүүлж болно.');
    return false;
  }
}
function toTitle() { closeModal(); save(); show('title'); $('#btnContinue').disabled = false; }

const actions = {
  newGame: () => startGame(false),
  continueGame: () => { if (loadSave()) startGame(true); },
  settings: showSettings, help: showHelp, closeModal, toTitle,
  goShop: () => { ui.tab = 'shop'; renderAll(); },
  toggleSound: () => { S.sound = !S.sound; save(); showSettings(); },
  resetSave: () => {
    if (!confirm('Бүх явцыг устгах уу?')) return;
    try { localStorage.removeItem(SAVE_KEY); }
    catch (e) { console.error('Хадгалалтыг устгаж чадсангүй:', e); toast('Хадгалалтыг устгаж чадсангүй.'); return; }
    S = fresh(); loadedRuntime = null; tables = []; custs = []; prep = null;
    closeModal(); show('title'); $('#btnContinue').disabled = true;
  },
  deposit, checkOrder, hint: showHint,
  openOrder: d => openOrder(+d.id), makeItem: d => makeItem(+d.id, +d.i), serve: d => serve(+d.id), wipe: d => wipe(+d.id),
  stationItem: d => { if (performance.now() >= suppressStationTapUntil) stationItem(d.stationItem); },
  stationTarget: d => {
    if (performance.now() < suppressStationTapUntil) return;
    stationDrop(stationItemSelected, d.target);
  },
  startGrind: () => startStationWork('grind'),
  startEspresso: () => startStationWork('espresso'),
  startMilk: () => startStationWork('milk'),
  startMix: () => startStationWork('mix'),
  skipSugar, trashLatte: discardLatte, deliverLatte,
  selServe: d => { ui.serveSel = +d.id; renderPanel(); },
  shopSec: d => { ui.shopSec = d.id; renderPanel(); },
  buy: d => buy(d.id), equip: d => equip(d.id), upgrade: d => upgrade(d.id),
  addIngredient: d => {
    if (performance.now() >= suppressIngredientTapUntil) addIngredient(d.ingredient);
  },
  finishRecipe, clearRecipe, cancelPrep,
  toggleCyrillic: () => { ui.showCyrillic = !ui.showCyrillic; renderPanel(); },
  tableClick: d => {
    const t = tables[+d.id], c = custById(t.cust);
    if (t.dirty) { ui.tab = 'clean'; renderAll(); }
    else if (c?.state === 'wait') openOrder(c.id);
    else if (c?.state === 'prep') { ui.tab = 'prep'; renderAll(); }
    else if (c?.state === 'ready') { ui.tab = 'serve'; ui.serveSel = c.id; renderAll(); }
  },
};

document.addEventListener('click', e => {
  const target = e.target instanceof Element ? e.target : null;
  if (!target) return;
  const tab = target.closest('[data-tab]');
  if (tab) {
    if (prep?.phase === 'latte' || prep?.phase === 'ready') return toast('Эхлээд кофегоо дуусгах эсвэл хаяна уу.');
    ui.tab = tab.dataset.tab; beep(500, .05); renderTabs(); renderPanel(); return;
  }
  const el = target.closest('[data-act]');
  if (el && actions[el.dataset.act]) actions[el.dataset.act](el.dataset);
});
document.addEventListener('pointerdown', e => {
  const stationSource = e.target instanceof Element ? e.target.closest('[data-station-item]') : null;
  if (stationSource) {
    stationDrag = { id:stationSource.dataset.stationItem, x:e.clientX, y:e.clientY, pointerId:e.pointerId, moved:false };
    return;
  }
  const source = e.target instanceof Element ? e.target.closest('[data-ingredient]') : null;
  if (!source) return;
  ingredientDrag = { id:source.dataset.ingredient, x:e.clientX, y:e.clientY, pointerId:e.pointerId, moved:false };
});
document.addEventListener('pointermove', e => {
  if (stationDrag && stationDrag.pointerId === e.pointerId) {
    if (Math.hypot(e.clientX - stationDrag.x, e.clientY - stationDrag.y) > 8) stationDrag.moved = true;
    if (stationDrag.moved) {
      $$('.station-target.drag-over').forEach(el => el.classList.remove('drag-over'));
      const target = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-act="stationTarget"]');
      if (target) target.classList.add('drag-over');
    }
    return;
  }
  if (!ingredientDrag || ingredientDrag.pointerId !== e.pointerId) return;
  if (Math.hypot(e.clientX - ingredientDrag.x, e.clientY - ingredientDrag.y) > 8) ingredientDrag.moved = true;
  if (!ingredientDrag.moved) return;
  $$('.dish.drag-over').forEach(el => el.classList.remove('drag-over'));
  const target = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-dropzone="recipe"]');
  if (target) target.classList.add('drag-over');
});
document.addEventListener('pointerup', e => {
  if (stationDrag && stationDrag.pointerId === e.pointerId) {
    const dragged = stationDrag; stationDrag = null;
    $$('.station-target.drag-over').forEach(el => el.classList.remove('drag-over'));
    if (!dragged.moved) return;
    const target = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-act="stationTarget"]');
    if (!target) return;
    suppressStationTapUntil = performance.now() + 350;
    stationDrop(dragged.id, target.dataset.target);
    return;
  }
  if (!ingredientDrag || ingredientDrag.pointerId !== e.pointerId) return;
  const dragged = ingredientDrag; ingredientDrag = null;
  $$('.dish.drag-over').forEach(el => el.classList.remove('drag-over'));
  if (!dragged.moved) return;
  const target = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-dropzone="recipe"]');
  if (!target) return;
  suppressIngredientTapUntil = performance.now() + 350;
  addIngredient(dragged.id);
});
document.addEventListener('pointercancel', () => {
  stationDrag = null;
  $$('.station-target.drag-over').forEach(el => el.classList.remove('drag-over'));
  ingredientDrag = null;
  $$('.dish.drag-over').forEach(el => el.classList.remove('drag-over'));
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && ui.orderCid) checkOrder();
  if (e.key === 'Escape') closeModal();
});
window.addEventListener('resize', () => {
  const isMobile = window.matchMedia('(max-width: 700px)').matches;
  if (isMobile === sceneMobile) return;
  sceneMobile = isMobile;
  $('#scenebg').innerHTML = sceneBgSvg(sceneMobile);
  renderScene();
});

$('#scenebg').innerHTML = sceneBgSvg(sceneMobile);
buildTitle();
fillIcons();
const hasSave = loadSave();
$('#btnContinue').disabled = !hasSave;
setInterval(tick, 250);
setInterval(save, 10000);
