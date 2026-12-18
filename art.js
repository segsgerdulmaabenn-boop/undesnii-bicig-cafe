'use strict';
/* =====================================================================
   art.js — cafe illustration, hand-drawn SVG details and interface icons.
   The full-room illustration is supplied in assets/cafe-interior.png.
   ===================================================================== */
const BR = '#765f47';
const ST = `stroke="${BR}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;
const ic = (body, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 64 64" aria-hidden="true">${body}</svg>`;

const cupBody = (c = '#7a4a2b', steam = true) => `
  <ellipse cx="32" cy="53" rx="25" ry="7" fill="#fff3df" ${ST}/>
  <path d="M12 24h36v10q0 17-18 17t-18-17z" fill="#fff" ${ST}/>
  <path d="M48 28q10-1 10 7t-10 8" fill="none" ${ST}/>
  <ellipse cx="30" cy="24" rx="18" ry="4.5" fill="${c}" ${ST}/>
  <circle cx="30" cy="38" r="4" fill="#C9A77C"/>
  ${steam ? '<g class="steam"><path d="M24 16q-3-4 0-8M35 16q-3-4 0-8" fill="none" stroke="#c9a98a" stroke-width="2.5" stroke-linecap="round"/></g>' : ''}`;
const glassBody = (c, straw) => `
  <path d="M19 28h26l-1.5 26q-.3 4-4 4H24.5q-3.700 0-4-4z" fill="${c}"/>
  <path d="M16 12h32l-4 42q-.3 4-4 4H24q-3.700 0-4-4z" fill="rgba(255,255,255,.4)" ${ST}/>
  ${straw ? '<path d="M39 3l-4 26" stroke="#C9A77C" stroke-width="4" stroke-linecap="round"/>' : ''}`;

const ART = {
  paw: (f = '#C9A77C') => ic(`<g fill="${f}" ${ST}><ellipse cx="32" cy="42" rx="13" ry="10"/><ellipse cx="14" cy="28" rx="5.500" ry="7"/><ellipse cx="25" cy="16" rx="5.500" ry="7.500"/><ellipse cx="39" cy="16" rx="5.500" ry="7.500"/><ellipse cx="50" cy="28" rx="5.500" ry="7"/></g>`),
  pawW: () => ic(`<g fill="#fff" stroke="none"><ellipse cx="32" cy="42" rx="13" ry="10"/><ellipse cx="14" cy="28" rx="5.500" ry="7"/><ellipse cx="25" cy="16" rx="5.500" ry="7.500"/><ellipse cx="39" cy="16" rx="5.500" ry="7.500"/><ellipse cx="50" cy="28" rx="5.500" ry="7"/></g>`),
  coin: () => ic(`<circle cx="32" cy="32" r="28" fill="#E7B77D" ${ST}/><circle cx="32" cy="32" r="21" fill="#efcf9b" stroke="#c98a1c" stroke-width="2"/><g fill="#d9772f"><ellipse cx="32" cy="38" rx="9" ry="7"/><ellipse cx="20" cy="29" rx="4" ry="5"/><ellipse cx="28" cy="21" rx="4" ry="5.500"/><ellipse cx="37" cy="21" rx="4" ry="5.500"/><ellipse cx="44" cy="29" rx="4" ry="5"/></g>`),
  cup: c => ic(cupBody(c)),
  glass: (c, straw) => ic(glassBody(c, straw)),
  cookie: () => ic(`<circle cx="32" cy="32" r="22" fill="#e3b06b" ${ST}/><g fill="${BR}"><circle cx="24" cy="25" r="3"/><circle cx="38" cy="22" r="3"/><circle cx="40" cy="36" r="3"/><circle cx="26" cy="40" r="3"/><circle cx="33" cy="31" r="2.500"/></g>`),
  cake: () => ic(`<path d="M10 50h44L48 28H16z" fill="#e7b77d" ${ST}/><path d="M16 28q4-9 10 0t12 0t10 0" fill="#f5ebd9" ${ST}/><path d="M20 39h24" stroke="#c27f67" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="19" r="5" fill="#879775" ${ST}/>`),
  berry: () => ic(`<path d="M32 58C14 46 10 32 14 24q6-8 18-4q12-4 18 4c4 8 0 22-18 34z" fill="#a85c4e" ${ST}/><path d="M20 20q12-10 12 0q0-10 12 0q-8 8-12 5q-4 3-12-5z" fill="#879775" ${ST}/><g fill="#fff3df"><ellipse cx="24" cy="34" rx="1.500" ry="2.500"/><ellipse cx="34" cy="38" rx="1.500" ry="2.500"/><ellipse cx="42" cy="32" rx="1.500" ry="2.500"/><ellipse cx="30" cy="46" rx="1.500" ry="2.500"/></g>`),
  bread: () => ic(`<path d="M8 42q-2-20 24-20t24 20q0 12-24 12T8 42z" fill="#e8b36b" ${ST}/><path d="M21 32l6 9M33 29l6 9M44 33l4 7" stroke="#b47a3a" stroke-width="3" stroke-linecap="round" fill="none"/>`),
  buuz: () => ic(`<path d="M8 44q0-22 24-22t24 22q0 8-24 8T8 44z" fill="#fff0d6" ${ST}/><path d="M32 24l-14 14M32 24l-6 17M32 24l6 17M32 24l14 14" stroke="#c99a6a" stroke-width="2.500" stroke-linecap="round" fill="none"/><circle cx="32" cy="23" r="3" fill="#fff0d6" ${ST}/>`),
  candy: () => ic(`<path d="M18 32L5 23v18zM46 32l13-9v18z" fill="#e8d9c6" ${ST}/><circle cx="32" cy="32" r="15" fill="#C9A77C" ${ST}/><path d="M24 23q9 9 0 18" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  // Чимэглэл
  plant: () => ic(`<path d="M32 42Q14 38 12 14Q30 16 32 42zM32 42Q50 38 52 14Q34 16 32 42zM32 42Q22 30 32 6Q42 30 32 42z" fill="#879775" ${ST}/><path d="M18 44h28l-3 16H21z" fill="#d98b5a" ${ST}/>`),
  lamp: () => ic(`<path d="M32 0v16" stroke="${BR}" stroke-width="3"/><path d="M10 40q0-24 22-24t22 24z" fill="#8a5a36" ${ST}/><circle cx="32" cy="46" r="6" fill="#ffe08a" ${ST}/>`),
  catbed: () => ic(`<ellipse cx="32" cy="48" rx="28" ry="12" fill="#f6c28c" ${ST}/><path d="M12 46q0-18 20-18t20 18z" fill="#f4a24e" ${ST}/><circle cx="22" cy="38" r="9" fill="#f4a24e" ${ST}/><path d="M15 32l1-9 7 5zM29 31l4-8 3 9z" fill="#f4a24e" ${ST}/><path d="M18 38q2 2 4 0M24 38q2 2 4 0" stroke="${BR}" stroke-width="2" fill="none"/>`),
  flowers: () => ic(`<path d="M22 38h20l-2 20H24z" fill="#9fd3ef" ${ST}/><path d="M32 38V22M26 38l-8-12M38 38l8-12" stroke="#4e9a32" stroke-width="3" fill="none"/><g fill="#C9A77C" ${ST}><circle cx="32" cy="18" r="7"/><circle cx="17" cy="23" r="6"/><circle cx="47" cy="23" r="6"/></g><g fill="#efcf9b"><circle cx="32" cy="18" r="2.500"/><circle cx="17" cy="23" r="2"/><circle cx="47" cy="23" r="2"/></g>`),
  painting: () => ic(`<rect x="8" y="10" width="48" height="42" rx="3" fill="#c98a52" ${ST}/><rect x="14" y="16" width="36" height="30" fill="#bfe3f5"/><path d="M14 46q10-18 20-5q8-8 16 5z" fill="#8fd075"/><circle cx="42" cy="26" r="5" fill="#efcf9b"/>`),
  books: () => ic(`<rect x="8" y="14" width="12" height="38" rx="2" fill="#C9A77C" ${ST}/><rect x="22" y="8" width="12" height="44" rx="2" fill="#9fd3ef" ${ST}/><rect x="36" y="18" width="10" height="34" rx="2" fill="#efcf9b" ${ST}/><rect x="48" y="12" width="9" height="40" rx="2" fill="#879775" ${ST}/><path d="M4 54h56" ${ST}/>`),
  cakecase: () => ic(`<path d="M6 54V38q0-22 26-22t26 22v16z" fill="rgba(255,255,255,.55)" ${ST}/><path d="M18 50l6-14h20l6 14z" fill="#fff0d6" ${ST}/><path d="M24 36h20l-2 5H26z" fill="#C9A77C"/><circle cx="34" cy="31" r="4" fill="#a85c4e" ${ST}/>`),
  chair: () => ic(`<path d="M18 12h28v23H18zM20 37v20M44 37v20M15 36h34v6H15z" fill="#c9a77c" ${ST}/><path d="M24 42l-3 15M40 42l3 15" fill="none" ${ST}/>`),
  table: () => ic(`<ellipse cx="32" cy="23" rx="25" ry="10" fill="#c9a77c" ${ST}/><path d="M32 32v25M20 57h24" fill="none" stroke="${BR}" stroke-width="4" stroke-linecap="round"/>`),
  rug: () => ic(`<ellipse cx="32" cy="38" rx="29" ry="16" fill="#C9A77C" ${ST}/><ellipse cx="32" cy="38" rx="20" ry="10" fill="#e8d9c6" stroke="#fff" stroke-width="2"/><ellipse cx="32" cy="38" rx="9" ry="4" fill="#C9A77C"/>`),
  clock: () => ic(`<circle cx="32" cy="32" r="26" fill="#fff3df" ${ST}/><path d="M32 16v16l10 6" stroke="${BR}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="32" cy="32" r="3" fill="${BR}"/>`),
  tree: () => ic(`<path d="M32 46Q4 40 6 8Q30 10 32 46zM32 46Q60 40 58 8Q34 10 32 46zM32 46Q18 28 32 2Q46 28 32 46z" fill="#5fae45" ${ST}/><path d="M16 46h32l-4 16H20z" fill="#d98b5a" ${ST}/>`),
  sparkle: () => ic(`<path d="M32 6l5 17 17 5-17 5-5 17-5-17-17-5 17-5z" fill="#efcf9b" ${ST}/><path d="M50 40l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff3a8" stroke="${BR}" stroke-width="2"/>`),
  // Интерфейс
  store: () => ic(`<path d="M8 24l6-14h36l6 14z" fill="#C9A77C" ${ST}/><rect x="12" y="24" width="40" height="30" fill="#fff3df" ${ST}/><rect x="26" y="34" width="12" height="20" fill="#d98b5a" ${ST}/><path d="M8 24q4 8 8 0q4 8 8 0q4 8 8 0q4 8 8 0q4 8 8 0q4 8 8 0" fill="#fff" ${ST}/>`),
  book: () => ic(`<path d="M32 14Q20 8 6 12v38q14-4 26 2 12-6 26-2V12Q44 8 32 14z" fill="#fff3df" ${ST}/><path d="M32 14v38" ${ST}/><path d="M13 22q8-1 13 2M13 30q8-1 13 2M38 24q5-3 13-2M38 32q5-3 13-2" stroke="#c9a98a" stroke-width="2" fill="none"/>`),
  gear: () => ic(`<g fill="#8a5a36" ${ST}>${[0, 45, 90, 135].map(a => `<rect x="27" y="3" width="10" height="58" rx="3" transform="rotate(${a} 32 32)"/>`).join('')}<circle cx="32" cy="32" r="17"/></g><circle cx="32" cy="32" r="8" fill="#fff3df" ${ST}/>`),
  bell: () => ic(`<path d="M10 44q0-24 22-24t22 24z" fill="#e7c39a" ${ST}/><circle cx="32" cy="17" r="4" fill="#e7c39a" ${ST}/><rect x="5" y="44" width="54" height="8" rx="4" fill="#f4dcc0" ${ST}/><path d="M18 36q2-8 9-10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  spray: () => ic(`<rect x="16" y="28" width="26" height="30" rx="7" fill="#bfe3f5" ${ST}/><path d="M22 28v-8h16l9 5v6z" fill="#fff" ${ST}/><path d="M28 28v-10" ${ST}/><circle cx="29" cy="43" r="5" fill="#C9A77C"/>`),
  cart: () => ic(`<path d="M4 10h9l7 30h28l6-22H17" fill="#fff3df" ${ST}/><path d="M22 18l3 14M32 18v14M42 18l-3 14" stroke="#c9a98a" stroke-width="2.500" fill="none"/><circle cx="24" cy="50" r="4.500" fill="#8a5a36" ${ST}/><circle cx="44" cy="50" r="4.500" fill="#8a5a36" ${ST}/>`),
  cloth: () => ic(`<path d="M6 24l40-8 12 6-4 24-42 6z" fill="#C9A77C" ${ST}/><path d="M10 34l40-8M10 42l40-8" stroke="#fff" stroke-width="2.500" opacity=".7" fill="none"/>`),
  bin: () => ic(`<path d="M14 22h36l-3 36H17z" fill="#c9a98a" ${ST}/><rect x="10" y="14" width="44" height="8" rx="3" fill="#a7826a" ${ST}/><path d="M26 8h12v6H26z" fill="#a7826a" ${ST}/><path d="M26 30v20M38 30v20" stroke="${BR}" stroke-width="2.500" fill="none"/>`),
  watch: () => ic(`<circle cx="32" cy="36" r="22" fill="#fff3df" ${ST}/><rect x="27" y="4" width="10" height="7" rx="2" fill="#c98a52" ${ST}/><path d="M32 36V22M32 36l9 5" stroke="#e8586a" stroke-width="4" fill="none" stroke-linecap="round"/>`),
  tableIc: () => ic(`<ellipse cx="32" cy="22" rx="26" ry="10" fill="#c98a52" ${ST}/><path d="M32 32v22M20 56h24" ${ST}/>`),
  jar: () => ic(`<rect x="18" y="4" width="28" height="8" rx="3" fill="#8a5a36" ${ST}/><path d="M16 12h32v6q5 5 5 14v18q0 8-8 8H19q-8 0-8-8V32q0-9 5-14z" fill="rgba(255,255,255,.6)" ${ST}/><g fill="#C9A77C"><ellipse cx="32" cy="44" rx="7" ry="5"/><ellipse cx="22" cy="36" rx="3" ry="4"/><ellipse cx="29" cy="31" rx="3" ry="4"/><ellipse cx="36" cy="31" rx="3" ry="4"/><ellipse cx="43" cy="36" rx="3" ry="4"/></g>`),
  pencil: () => ic(`<path d="M10 54l4-14 28-28 10 10-28 28z" fill="#efcf9b" ${ST}/><path d="M10 54l4-14 10 10z" fill="#ffe7c4" ${ST}/><path d="M36 18l10 10" ${ST}/>`),
  check: () => ic(`<circle cx="32" cy="32" r="28" fill="#879775" ${ST}/><path d="M18 33l9 9 19-20" stroke="#fff" stroke-width="7" fill="none"/>`),
  box: () => ic(`<rect x="8" y="8" width="48" height="48" rx="10" fill="#fff" ${ST}/>`),
  lock: () => ic(`<path d="M20 28v-8q0-12 12-12t12 12v8" fill="none" ${ST}/><rect x="12" y="28" width="40" height="28" rx="6" fill="#c9a98a" ${ST}/><circle cx="32" cy="42" r="4" fill="${BR}"/>`),
  heart: () => ic(`<path d="M32 56C8 38 6 20 18 14q10-4 14 6q4-10 14-6c12 6 10 24-14 42z" fill="#C9A77C" ${ST}/>`),
  gift: () => ic(`<rect x="8" y="26" width="48" height="30" rx="4" fill="#C9A77C" ${ST}/><rect x="6" y="18" width="52" height="10" rx="3" fill="#e8d9c6" ${ST}/><path d="M32 18v38" stroke="#fff" stroke-width="6"/><path d="M32 18q-14-14-16-4t16 4zM32 18q14-14 16-4t-16 4z" fill="#fff" ${ST}/>`),
};

/* Захиалгын зүйлсийн зураг */
ART.item = id => ({
  tea: () => ART.cup('#d9893a'), coffee: () => ART.cup('#6b3f22'),
  milk: () => ART.glass('#ffffff'), water: () => ART.glass('#8fd0f2'),
  milktea: () => ART.glass('#d9b08a', true), greentea: () => ART.cup('#9ccf6a'),
  juice: () => ART.glass('#ff9d4a', true),
  cookie: ART.cookie, fruit: ART.berry, bread: ART.bread, cakeSlice: ART.cake, buuz: ART.buuz, candy: ART.candy, plant: ART.plant,
}[id]());

/* ---------- ХҮМҮҮС ---------- */
function person(p, mood = 'happy', vb = '0 0 60 70') {
  const o = `stroke="#795f49" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"`;
  let back = '', hair;
  if (p.style === 'long') back = `<path d="M11 35Q8 9 28 7Q48 6 50 30L48 56Q43 60 39 55L40 34H20L18 57Q12 59 10 54Z" fill="${p.hair}" ${o}/>`;
  if (p.style === 'bun') back = `<path d="M38 12Q42 2 50 7Q55 13 48 19Z" fill="${p.hair}" ${o}/>`;
  if (p.style === 'short') back = `<path d="M13 33Q10 10 29 8Q48 8 48 31L43 38H17Z" fill="${p.hair}" ${o}/>`;
  if (p.style === 'beanie') hair = `<path d="M12 29Q12 7 30 7T48 29Z" fill="#d9c9ad" ${o}/><path d="M11 25Q30 29 49 24V31Q29 36 11 31Z" fill="#879775" stroke="#718064" stroke-width="1"/>`;
  else if (p.style === 'cap') hair = `<path d="M13 27Q14 9 30 8Q46 8 48 27Q31 21 13 27Z" fill="#b88755" ${o}/><path d="M28 24Q45 21 55 27Q49 32 30 29Z" fill="#9a7049" ${o}/>`;
  else hair = `<path d="M12 30Q11 9 29 8Q47 8 48 29Q40 21 34 19Q28 27 18 27Z" fill="${p.hair}" ${o}/><path d="M15 20Q20 11 28 11M39 12Q45 17 45 23" fill="none" stroke="#ffffff" stroke-opacity=".16" stroke-width="2"/>`;
  const eyes = `<g class="blink"><ellipse cx="24" cy="31" rx="3.1" ry="4.1" fill="#503c30"/><ellipse cx="37" cy="31" rx="3.1" ry="4.1" fill="#503c30"/><circle cx="25" cy="29.5" r="1" fill="#fff"/><circle cx="38" cy="29.5" r="1" fill="#fff"/></g>` +
    (mood === 'angry' ? `<path d="M19 26l8 2M42 26l-8 2" fill="none" ${o}/>` : '');
  const mouth = mood === 'angry' ? `<path d="M26 41q4-3 8 0" fill="none" ${o}/>` : `<path d="M26 38q4 4 8 0" fill="none" stroke="#8b574b" stroke-width="1.25" stroke-linecap="round"/>`;
  const glasses = p.glasses ? `<g fill="none" stroke="#75634e" stroke-width="1"><path d="M18 29q6-3 12 0l-1 6q-5 3-10 0zM32 29q6-3 12 0l-1 6q-5 3-10 0zM29 31h4"/></g>` : '';
  return `<svg class="person" viewBox="${vb}" aria-hidden="true">
    ${back}
    <path d="M5 70Q7 49 20 46L30 53L40 46Q54 51 56 70Z" fill="${p.top}" ${o}/>
    <path d="M20 48Q30 57 40 48L37 70H23Z" fill="#f0ddc4" opacity=".72"/>
    <path d="M8 62q5-7 11-8M52 62q-5-7-11-8" fill="none" stroke="#ffffff" stroke-opacity=".3" stroke-width="1.5"/>
    <path d="M14 30Q13 13 29 12Q46 12 47 30L44 39Q41 48 30 48Q19 47 16 39Z" fill="${p.skin}" ${o}/>
    <path d="M17 37q-3-1-3 2 1 4 5 3M43 37q3-1 3 2-1 4-5 3" fill="${p.skin}" ${o}/>
    ${hair}
    <g class="eyes">${eyes}</g>${glasses}
    <path d="M17 39q4 3 7 0M36 39q4 3 7 0" fill="#d98f79" opacity=".2"/>
    <path d="M29 34q-2 4 1 5" fill="none" stroke="#a57b62" stroke-width=".8" stroke-linecap="round"/>${mouth}</svg>`;
}
function seatedCustomerSvg(p, mood = 'calm') {
  const key = p.key || 'customer';
  const line = '#786553';
  const edge = `stroke="${line}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"`;
  const backHair = p.style === 'long'
    ? `<path d="M59 111Q41 55 68 28Q93 5 129 24Q160 40 158 97L168 183Q144 205 126 176L121 102H83L77 179Q53 197 38 176Z" fill="${p.hair}" ${edge}/>`
    : p.style === 'bun'
      ? `<path d="M137 34Q157 17 170 29Q180 42 160 55Z" fill="${p.hair}" ${edge}/><path d="M56 104Q52 42 99 23Q145 13 160 71L153 142Q132 171 116 156H83Q61 145 56 104Z" fill="${p.hair}" ${edge}/>`
      : `<path d="M56 105Q48 42 97 23Q143 13 160 71L151 139Q131 161 115 147H85Q63 140 56 105Z" fill="${p.hair}" ${edge}/>`;
  let headwear = '';
  if (p.style === 'beanie') headwear = `<path d="M56 76Q57 26 107 22Q151 23 160 74Q123 60 56 76Z" fill="#c6b59b" ${edge}/><path d="M56 69Q110 58 161 68L158 83Q109 73 57 87Z" fill="#879775" stroke="#69775f" stroke-width="2"/>`;
  if (p.style === 'cap') headwear = `<path d="M57 74Q63 27 106 23Q148 23 159 71Q117 54 57 74Z" fill="#b88755" ${edge}/><path d="M112 66Q157 55 183 75Q169 89 116 81Z" fill="#9a7049" ${edge}/><path d="M77 46Q99 32 126 43" fill="none" stroke="#f1d7b4" stroke-width="2" opacity=".55"/>`;
  const hair = p.style === 'beanie' || p.style === 'cap'
    ? headwear
    : `<path d="M54 83Q59 30 105 23Q149 19 161 74Q145 57 130 48Q114 72 76 72L60 99Z" fill="${p.hair}" ${edge}/>
       <path d="M62 64Q78 34 106 30M128 32Q149 45 151 64M64 91Q57 128 67 153M148 95Q151 128 142 154" fill="none" stroke="#fff4e3" stroke-width="2.2" stroke-linecap="round" opacity=".3"/>`;
  const eyes = `<g class="blink">
      <ellipse cx="88" cy="98" rx="10" ry="9" fill="#fffaf0"/>
      <ellipse cx="128" cy="98" rx="10" ry="9" fill="#fffaf0"/>
      <ellipse cx="89" cy="99" rx="4.8" ry="6.2" fill="#493a31"/>
      <ellipse cx="129" cy="99" rx="4.8" ry="6.2" fill="#493a31"/>
      <circle cx="90.5" cy="96.5" r="1.8" fill="#fff"/>
      <circle cx="130.5" cy="96.5" r="1.8" fill="#fff"/>
    </g>` + (mood === 'angry' ? `<path d="M78 84l18 5m42-5-17 5" fill="none" stroke="#58453a" stroke-width="2.8" stroke-linecap="round"/>` : '');
  const mouth = mood === 'angry'
    ? '<path d="M100 121q8-5 16 0" fill="none" stroke="#865d50" stroke-width="2.5" stroke-linecap="round"/>'
    : '<path d="M96 118Q107 130 120 117" fill="none" stroke="#865d50" stroke-width="2.7" stroke-linecap="round"/>';
  const glasses = p.glasses
    ? '<g fill="none" stroke="#594d40" stroke-width="2.3"><path d="M74 89Q87 84 99 89L97 105Q85 111 75 104Z"/><path d="M116 89Q129 84 141 89L140 104Q129 111 117 105Z"/><path d="M99 93q8-4 17 0"/></g>'
    : '';
  return `<svg class="seated-person" viewBox="0 0 220 460" role="img" aria-label="Кафед захиалга өгч буй зочин">
    <defs>
      <linearGradient id="shirt-${key}" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${p.top}"/><stop offset=".58" stop-color="${p.top}"/><stop offset="1" stop-color="#655846"/></linearGradient>
      <linearGradient id="skin-${key}" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#f8dfc7"/><stop offset=".62" stop-color="${p.skin}"/><stop offset="1" stop-color="#d8a98b"/></linearGradient>
      <radialGradient id="cheek-${key}"><stop stop-color="#e5a28e" stop-opacity=".62"/><stop offset="1" stop-color="#e5a28e" stop-opacity="0"/></radialGradient>
      <filter id="person-shadow-${key}" x="-30%" y="-20%" width="160%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#493728" flood-opacity=".24"/></filter>
    </defs>
    <ellipse cx="110" cy="450" rx="47" ry="7" fill="#5f4a38" opacity=".18"/>
    <g filter="url(#person-shadow-${key})">
    <g transform="translate(22 21) scale(.8)">${backHair}</g>
    <path d="M71 276Q83 284 106 278L107 414Q103 429 83 428Q73 427 74 415L78 338Q78 320 71 302ZM115 278Q137 284 150 274L143 338L147 414Q148 427 136 429Q116 430 112 414L113 337Z" fill="#71624f" ${edge}/>
    <path d="M77 405Q89 410 106 405L106 416Q103 430 84 429Q73 428 74 416ZM113 405Q130 410 145 405L147 416Q148 428 136 429Q117 430 112 416Z" fill="#8a765e" ${edge}/>
    <path d="M82 415Q94 419 105 416L112 432Q115 442 107 446Q92 451 75 444Q68 440 72 432Z" fill="#956b4c" ${edge}/>
    <path d="M116 416Q129 419 140 415L151 432Q155 440 148 445Q134 451 117 446Q109 442 112 432Z" fill="#956b4c" ${edge}/>
    <path d="M72 440Q89 448 109 442M112 442Q133 449 152 440" fill="none" stroke="#514238" stroke-width="3" stroke-linecap="round"/>
    <path d="M84 425l9 3m-6-6 8 4m47-1-8 3m6-6-8 4" fill="none" stroke="#f1d8b7" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M42 169Q54 158 72 162L94 181L82 264Q77 283 65 298Q59 306 51 300Q44 296 49 286L58 259L56 216Q43 199 42 169ZM148 162Q166 158 178 170Q177 198 164 216L162 259L171 286Q176 296 168 301Q159 306 153 297Q141 281 137 264L126 181Z" fill="url(#skin-${key})" ${edge}/>
    <path d="M57 170Q76 152 94 156L109 172L126 156Q147 152 165 170L160 271Q138 287 110 286Q82 287 60 271Z" fill="url(#shirt-${key})" ${edge}/>
    <path d="M91 158Q108 174 127 158L122 186Q108 195 94 186Z" fill="#f3e8d6" stroke="#9e876d" stroke-width="1.8"/>
    <path d="M69 199Q83 211 96 205M151 199Q137 211 124 205M109 199v62" fill="none" stroke="#fff7e8" stroke-width="2.2" opacity=".58"/>
    <path d="M85 220q23 7 47 0v24q-24 7-47 0z" fill="#ffffff" opacity=".15" stroke="#ffffff" stroke-opacity=".22"/>
    <path d="M51 287Q60 280 68 287L73 296Q69 306 58 307Q48 306 47 298ZM153 287Q161 280 169 287L173 298Q171 306 161 307Q150 306 147 296Z" fill="url(#skin-${key})" ${edge}/>
    <g transform="translate(22 21) scale(.8)">
    <path d="M91 150L91 169Q108 181 126 169L124 147Z" fill="url(#skin-${key})" ${edge}/>
    <path d="M66 74Q70 38 105 36Q143 36 151 73L146 122Q139 151 109 157Q78 151 70 122Z" fill="url(#skin-${key})" ${edge}/>
    <path d="M68 104Q58 98 60 110Q62 122 73 119M149 104Q160 98 158 110Q156 122 145 119" fill="${p.skin}" stroke="#8e6e56" stroke-width="1.7"/>
    ${hair}
    <path d="M77 108Q86 112 95 108M121 108Q130 112 139 108" fill="none" stroke="#b87769" stroke-width="2" opacity=".34"/>
    <path d="M108 101Q103 112 107 116Q111 119 115 116" fill="none" stroke="#9e745f" stroke-width="1.8" stroke-linecap="round"/>
    ${eyes}${glasses}${mouth}
    <path d="M57 297q4 4 9 2m99-2q-4 4-9 2" fill="none" stroke="#aa8168" stroke-width="1.7" stroke-linecap="round"/>
    <ellipse cx="86" cy="128" rx="13" ry="7" fill="url(#cheek-${key})"/>
    <ellipse cx="132" cy="128" rx="13" ry="7" fill="url(#cheek-${key})"/>
    </g>
    </g>
  </svg>`;
}
const SKINS = ['#ffe0c7', '#f6cfae', '#e9b98d'];
const HAIRS = ['#5a3a29', '#3b2a22', '#8a5a36', '#2f2a30', '#b86b3c'];
const TOPS = ['#879775', '#9eaaa0', '#c9a77c', '#E7B77D', '#795637', '#e8e0d0'];
const STYLES = ['long', 'bun', 'short'];
const pick = a => a[Math.floor(Math.random() * a.length)];
const randomLook = () => ({ key:Math.random().toString(36).slice(2,8), skin: pick(SKINS), hair: pick(HAIRS), top: pick(TOPS), style: pick(STYLES), glasses: Math.random() < .08 });
const GUIDE = { skin: '#ffe0c7', hair: '#7a4a2b', top: '#fff3df', style: 'long', glasses: false };

/* ---------- Ширээ + сандал ---------- */
function tableSvg(no) {
  return `<svg class="tsvg" viewBox="0 0 200 140" aria-hidden="true">
   <defs><linearGradient id="tableWood${no}" x2="0" y2="1"><stop stop-color="var(--tbl)"/><stop offset="1" stop-color="var(--tbl-edge)"/></linearGradient></defs>
   <ellipse cx="100" cy="126" rx="75" ry="7" fill="#30261e" opacity=".23"/>
   <path d="M46 69L53 125M154 69L147 125M43 119h18M139 119h18" fill="none" stroke="#75553c" stroke-width="6" stroke-linecap="round"/>
   <path d="M25 67Q30 53 44 54H57V93Q42 97 30 88ZM143 54h14q13 0 18 13l-6 21q-12 9-26 5Z" fill="#8a6748" stroke="#664b36" stroke-width="2"/>
   <path d="M34 65q10-6 19-4M148 62q9-2 16 5" fill="none" stroke="#c8a47a" stroke-width="2" opacity=".7"/>
   <path d="M31 57Q100 30 169 57L177 76Q100 104 23 76Z" fill="var(--tbl-edge)"/>
   <path d="M23 51Q100 24 177 51L169 69Q100 94 31 69Z" fill="url(#tableWood${no})" stroke="#826347" stroke-width="1.4"/>
   <path d="M43 53q22-8 42-9M112 44q19 1 36 8M38 64q20 8 41 8M120 69q18-1 34-8" fill="none" stroke="#f2d5a5" stroke-opacity=".42" stroke-width="1.1"/>
   <path d="M82 54q15-4 30 0l-2 12q-13 4-26 0z" fill="#f2e7d5" opacity=".9"/>
   <text x="100" y="63" text-anchor="middle" font-size="8" font-family="Georgia,serif" fill="#62513e">№${no}</text></svg>`;
}

/* ---------- Муур (гарчиг дэлгэц) ---------- */
function catSvg() {
  return `<svg viewBox="0 0 150 160" aria-hidden="true"><defs><linearGradient id="coat" x2="0" y2="1"><stop stop-color="#aa704b"/><stop offset="1" stop-color="#704b38"/></linearGradient></defs>
   <ellipse cx="79" cy="150" rx="58" ry="7" fill="#34291f" opacity=".2"/>
   <path d="M20 157Q18 107 49 101Q75 96 90 112Q103 123 106 157Z" fill="url(#coat)"/>
   <path d="M47 111q17 19 34 0M47 119q15 9 29 1" fill="none" stroke="#d3a56e" stroke-width="2" opacity=".8"/>
   <path d="M26 59L20 20Q38 25 51 43M95 43L112 18Q118 40 106 61" fill="#d99659" stroke="#79583f" stroke-width="1.5" stroke-linejoin="round"/>
   <path d="M29 48L27 29Q38 34 44 45M100 45l10-17q2 15-6 24" fill="#f0c4ae"/>
   <path d="M21 65Q22 34 58 31Q92 29 108 57Q120 78 103 98Q83 119 48 105Q17 96 21 65Z" fill="#f3eadc" stroke="#8c684c" stroke-width="1.6"/>
   <path d="M23 59Q27 35 50 34Q45 54 28 66M88 37q15 5 18 24l-15-5z" fill="#d99659"/>
   <path d="M45 75q5-6 10 0M77 75q5-6 10 0" fill="none" stroke="#5d4838" stroke-width="2" stroke-linecap="round"/>
   <path d="M63 81l6 0-3 4z" fill="#bd826f"/><path d="M66 85q-6 7-12 3m12-3q6 7 12 3" fill="none" stroke="#8a5e50" stroke-width="1.4" stroke-linecap="round"/>
   <path d="M28 82l-15-3m15 9-16 3m91-9 15-3m-15 9 16 3" fill="none" stroke="#ae957b" stroke-width="1"/>
   <path d="M29 119q-16 10-2 19 16 8 30-3M93 112q22-5 26 12-1 16-28 13" fill="none" stroke="#f3eadc" stroke-width="12" stroke-linecap="round"/>
   <g transform="translate(83 88) scale(.33)">${cupBody('#754d34')}</g></svg>`;
}
function sleepCatSvg() {
  return `<svg viewBox="0 0 220 130" aria-hidden="true">
   <ellipse cx="111" cy="116" rx="94" ry="8" fill="#372b20" opacity=".18"/>
   <path d="M23 89Q33 64 73 70Q126 53 179 82Q196 94 187 107Q163 124 55 116Q16 112 23 89Z" fill="#b8a276"/>
   <path d="M28 89Q68 77 103 84Q144 75 182 91M37 102q47 12 127 4" fill="none" stroke="#d7c59f" stroke-width="3" opacity=".7"/>
   <path d="M38 91Q45 56 94 57Q125 54 145 80Q158 99 128 106Q83 116 47 103Z" fill="#f0e5d4" stroke="#8f765c" stroke-width="1.35"/>
   <path d="M111 67Q142 51 172 72Q186 84 179 101Q162 116 134 104Q150 92 141 82Z" fill="#d89558"/>
   <path d="M50 71L45 44Q61 48 72 64M106 60l17-24q7 22-4 34" fill="#d89558" stroke="#8f765c" stroke-width="1.2" stroke-linejoin="round"/>
   <path d="M55 60l-3-10q8 4 12 10m49-3 10-13q2 12-5 19" fill="#edc0aa"/>
   <path d="M73 80q6 5 12 0m12 0q6 5 12 0" fill="none" stroke="#635345" stroke-width="1.8" stroke-linecap="round"/>
   <path d="M91 87l5 0-2.5 3zM94 90q-5 5-10 2m10-2q5 5 10 2" fill="none" stroke="#996558" stroke-width="1.2" stroke-linecap="round"/>
   <path d="M69 94q8 4 15 1m34-15q9-7 17-3" fill="none" stroke="#d89558" stroke-width="5" stroke-linecap="round"/>
   <path d="M28 97q-18-8-4-25" fill="none" stroke="#d89558" stroke-width="8" stroke-linecap="round"/>
   <path d="M75 115q20-6 44-1" fill="none" stroke="#f9f4e9" stroke-width="2" opacity=".7"/>
   </svg>`;
}

/* ---------- Үндсэн фон (4:3 = 100x75) ---------- */
function sceneBgSvgLegacy() {
  return `<svg viewBox="0 0 1000 750" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
   <defs>
    <linearGradient id="cafe-wall" x2="0" y2="1"><stop stop-color="#e7c7a2"/><stop offset=".58" stop-color="#d9b78e"/><stop offset="1" stop-color="#bd9169"/></linearGradient>
    <linearGradient id="cafe-floor" x2="0" y2="1"><stop stop-color="#a9714b"/><stop offset="1" stop-color="#704a34"/></linearGradient>
    <linearGradient id="cafe-window" x2="0" y2="1"><stop stop-color="#d9e8d7"/><stop offset=".52" stop-color="#f4d29d"/><stop offset="1" stop-color="#b6bb83"/></linearGradient>
    <linearGradient id="cafe-counter" x2="0" y2="1"><stop stop-color="#829071"/><stop offset="1" stop-color="#59694f"/></linearGradient>
    <linearGradient id="cafe-glass" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".52"/><stop offset=".38" stop-color="#e8f1df" stop-opacity=".09"/><stop offset="1" stop-color="#fff" stop-opacity=".27"/></linearGradient>
    <radialGradient id="cafe-sun"><stop stop-color="#fff0bd" stop-opacity=".68"/><stop offset="1" stop-color="#f8dda3" stop-opacity="0"/></radialGradient>
    <pattern id="cafe-wood" width="190" height="48" patternUnits="userSpaceOnUse"><rect width="190" height="48" fill="#a77650"/><path d="M0 10q41-8 76 1t114 0M0 27q38 8 83-1t107 2M0 42q58-7 96 0t94-2" fill="none" stroke="#714b34" stroke-opacity=".25" stroke-width="2"/><path d="M24 15q18-5 36 0m71 15q13-4 28 0" fill="none" stroke="#e6c095" stroke-opacity=".25" stroke-width="1"/></pattern>
    <pattern id="cafe-floorboards" width="320" height="90" patternUnits="userSpaceOnUse"><rect width="320" height="90" fill="url(#cafe-floor)"/><path d="M0 2h320M0 45h320M0 88h320M128 2v43M260 45v43" stroke="#e0b48a" stroke-opacity=".19" stroke-width="2"/><path d="M18 18q36-5 70 0m83 43q29-4 55 0m-194 14q20-3 38 0" fill="none" stroke="#392d24" stroke-opacity=".16" stroke-width="1.5"/></pattern>
    <filter id="cafe-soft-shadow" x="-.3" y="-.3" width="1.6" height="1.8"><feGaussianBlur stdDeviation="9"/></filter>
    <filter id="cafe-paper-grain"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="12"/><feColorMatrix values="1 0 0 0 .45 0 1 0 0 .35 0 0 1 0 .22 0 0 0 .08 0"/></filter>
   </defs>
   <rect width="1000" height="750" fill="#c79b75"/>
   <path d="M0 0h1000v427H0Z" fill="url(#cafe-wall)"/>
   <path d="M0 0h1000v26H0zM0 26h1000v10H0z" fill="#684936"/>
   <path d="M0 28q180-17 340 0t330 0 330 0" fill="none" stroke="#d0a47b" stroke-width="5" opacity=".48"/>
   <path d="M0 190L425 433h130L188 177Z" fill="url(#cafe-sun)" opacity=".8"/>
   <path d="M70 54H624V326H70Z" fill="#70513a"/>
   <path d="M87 68H608V310H87Z" fill="url(#cafe-window)"/>
   <path d="M87 221q59-65 116-21t104-27q52-50 105 3 46-42 96-3 51-38 100 4v133H87Z" fill="#9eaa7a" opacity=".75"/>
   <path d="M89 238q67-35 133-2t135-18 127 6 124-16v102H89Z" fill="#819268" opacity=".72"/>
   <path d="M109 246h32v65h-32zm68-34h35v99h-35zm58 17h30v82h-30zm103-23h36v105h-36zm77 34h33v71h-33zm90-29h29v101h-29z" fill="#bd906c" opacity=".52"/>
   <path d="M87 68H608M87 189H608M87 310H608M214 68v242M345 68v242M476 68v242" fill="none" stroke="#654834" stroke-width="13" opacity=".94"/>
   <path d="M95 75h510v228H95Z" fill="none" stroke="#c2946b" stroke-width="3"/>
   <path d="M626 48v294M73 48v294" stroke="#664936" stroke-width="9"/>
   <path d="M54 52q42 9 77 0v207q-35 16-77-3Zm536 0q-34 11-73 1v205q33 15 73-3Z" fill="#f2dfc4" opacity=".92"/>
   <path d="M58 65q22 80 7 183m46-181q-18 78 8 180m-55-41q23 14 43 2m489-144q-17 81-2 183m-50-179q19 80-9 180m58-45q-25 16-42 3" fill="none" stroke="#b48b69" stroke-opacity=".43" stroke-width="4"/>
   <path d="M53 51q42 14 80 0m453 0q-39 13-79 0" fill="none" stroke="#79583e" stroke-width="8"/>
   <path d="M654 70h139v127H654z" fill="#78563d"/>
   <path d="M663 79h121v109H663z" fill="#4c4a3b"/>
   <path d="M675 165q25-21 49-2 27-27 47-3" fill="none" stroke="#a9ab83" stroke-width="4"/>
   <path d="M701 142q2-23 13-23t13 23m-30 3h34l-4 9h-26zM714 117v-8" fill="none" stroke="#e9d2a6" stroke-width="3" stroke-linecap="round"/>
   <path d="M820 51h165v177H820z" fill="#805d40"/>
   <path d="M830 61h145v157H830z" fill="#74563d"/>
   <path d="M837 118h132M837 171h132" stroke="#d0a474" stroke-width="6"/>
   <path d="M844 77h16v37h-16zm21 6h13v31h-13zm19-3h18v34h-18zm24 8h13v26h-13zm20-6h17v32h-17zm-82 51h18v33h-18zm25 5h14v28h-14zm23-7h20v35h-20zm28 7h15v28h-15zm21-5h22v33h-22z" fill="#d6b58c"/>
   <path d="M849 82h7v25h-7zm57 3h8v23h-8zm39 3h7v20h-7z" fill="#9a7051"/>
   <path d="M0 361H1000V750H0Z" fill="url(#cafe-floorboards)"/>
   <path d="M0 398q255-28 487 0t513-2" fill="none" stroke="#d9b189" stroke-opacity=".25" stroke-width="5"/>
   <path d="M0 449q170-23 350 0t650-3M0 532q240-18 500 0t500-3M0 629q210-22 420 0t580-1M0 713q260-17 510 0t490-2" fill="none" stroke="#d7ac82" stroke-opacity=".18" stroke-width="3"/>
   <path d="M170 361L70 750m290-389-35 389m247-389 6 389m221-389 47 389m74-389 99 389" fill="none" stroke="#45352a" stroke-opacity=".2" stroke-width="3"/>
   <path d="M437 337H1000V430H437Z" fill="url(#cafe-counter)"/>
   <path d="M420 330q220-18 580 0v25H420z" fill="url(#cafe-wood)" stroke="#654832" stroke-width="3"/>
   <path d="M443 367h520v58H443z" fill="#6c7b5c"/>
   <path d="M458 373h110v43H458zm133 0h110v43H591zm133 0h110v43H724zm132 0h112v43H856z" fill="#788765" stroke="#526348" stroke-width="3"/>
   <path d="M469 381h88v30h-88zm133 0h88v30h-88zm133 0h88v30h-88zm132 0h90v30h-90z" fill="none" stroke="#a5ad88" stroke-width="2"/>
   <path d="M482 386v17m132-17v17m133-17v17m132-17v17" stroke="#c9c19d" stroke-width="2"/>
   <path d="M552 328V226q0-8 8-8h105q8 0 8 8v102Z" fill="#d7d2c2" stroke="#70614e" stroke-width="3"/>
   <path d="M567 229h89v12h-89zm-5 79h100v16H562z" fill="#8c9288"/>
   <path d="M577 246h67v41h-67z" fill="#bbb9a8" stroke="#8a8170" stroke-width="2"/>
   <path d="M586 255h48v24h-48z" fill="#453e34"/>
   <path d="M596 267q8-11 17 0t17 0" fill="none" stroke="#c99d68" stroke-width="3"/>
   <path d="M671 253q12-23 28 0v57h-28zm-11 57h50" fill="#7b6750" stroke="#544438" stroke-width="3"/>
   <path d="M681 255h8m-8 9h8m-8 9h8m-8 9h8" stroke="#d9c8a5" stroke-width="2"/>
   <path d="M750 327V261q0-22 21-22h147q21 0 21 22v66Z" fill="url(#cafe-glass)" stroke="#6b5540" stroke-width="4"/>
   <path d="M759 313h171v11H759zM759 282h171" fill="none" stroke="#886b50" stroke-width="4"/>
   <path d="M776 298q3-15 18-15 16 0 18 15zm53 0q3-15 18-15 16 0 18 15zm-45-35q2-15 16-15 15 0 17 15zm53 0q2-15 16-15 15 0 17 15z" fill="#e9c59e" stroke="#a87951" stroke-width="2"/>
   <path d="M781 290q12-7 26 0m50 0q12-7 26 0m-86-27q11-7 23 0m50 0q11-7 23 0" fill="none" stroke="#b9664b" stroke-width="4"/>
   <path d="M797 281q8-7 15 0m49 0q8-7 15 0m-65-19q7-7 14 0m49 0q7-7 14 0" fill="none" stroke="#7e8d5f" stroke-width="3"/>
   <path d="M774 244q16-10 32 0m37 0q17-10 32 0" fill="none" stroke="#fff4dd" stroke-width="4" opacity=".8"/>
   <path d="M456 314q-14-14-3-26t27 4l8 17m-35-9q12-5 22 5m-12-36q-9-10-2-19 10-3 17 10" fill="none" stroke="#8f6546" stroke-width="4" stroke-linecap="round"/>
   <path d="M468 303h34v27h-34z" fill="#e8e0d1" stroke="#aa8d6a" stroke-width="2"/>
   <path d="M476 293q-5-8 0-15m10 15q-5-8 0-15" fill="none" stroke="#fff3d4" stroke-width="3" stroke-linecap="round"/>
   <path d="M0 0h1000v750H0Z" filter="url(#cafe-paper-grain)" opacity=".16" style="mix-blend-mode:soft-light"/>
   <g opacity=".82" fill="none" stroke="#5e7750" stroke-width="5" stroke-linecap="round">
    <path d="M300 0v74m0 0q-20 23-38 5m38-2q22 25 39 4m-39 8q-8 26-30 27m30-13q19 23 41 19"/>
    <path d="M927 0v56m0 0q-20 20-37 6m37 4q23 19 42 5"/>
   </g>
   <g fill="#84956c" opacity=".9">
    <path d="M263 77q-4-24 13-31 6 22-13 31m37-7q3-27 22-29 1 23-22 29m-49 14q-21-9-17-25 20 3 17 25m77-14q21-13 31 0-12 17-31 0"/>
    <path d="M891 63q-5-22 12-31 8 18-12 31m37-9q9-22 26-17-3 19-26 17m-55 16q-20-4-18-21 19 0 18 21m78-8q17-12 29 0-10 16-29 0"/>
   </g>
   <g fill="#d9b77f" opacity=".95"><path d="M280 86q-12-11 0-22 12 11 0 22m22 8q-12-11 0-22 12 11 0 22m643-17q-12-11 0-22 12 11 0 22"/></g>
   <path d="M742 0v97m170-97v91" stroke="#5a4634" stroke-width="3"/>
   <path d="M707 96q36-44 71 0l-9 19h-53zM873 91q36-44 71 0l-9 19h-53z" fill="#9b7450" stroke="#634b36" stroke-width="2"/>
   <path d="M721 99h44m125-8h43" stroke="#e9c98e" stroke-width="4"/>
  </svg>`;
}

function sceneBgSvg(diningCrop = false) {
  const viewBox = diningCrop ? '0 0 820 768' : '0 0 1365 768';
  return `<svg viewBox="${viewBox}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <image href="./assets/cafe-interior.png" width="1365" height="768" preserveAspectRatio="xMidYMid slice"/>
  </svg>`;
}
function sceneForegroundSvg(diningCrop = false) {
  const viewBox = diningCrop ? '0 0 820 768' : '0 0 1365 768';
  const tableTop = diningCrop ? 455 : 440;
  return `<svg viewBox="${viewBox}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><clipPath id="foreground-table"><rect x="0" y="${tableTop}" width="1365" height="${768 - tableTop}"/></clipPath></defs>
    <image href="./assets/cafe-interior.png" width="1365" height="768" preserveAspectRatio="xMidYMid slice" clip-path="url(#foreground-table)"/>
  </svg>`;
}

/* ---------- Гарчиг дэлгэц ---------- */
function blossom(x, y, r) {
  const petals = [0, 72, 144, 216, 288].map(a => `<circle cx="${x + Math.cos(a * Math.PI / 180) * r * .65}" cy="${y + Math.sin(a * Math.PI / 180) * r * .65}" r="${r * .55}" fill="#C9A77C"/>`).join('');
  return `${petals}<circle cx="${x}" cy="${y}" r="${r * .3}" fill="#efcf9b"/>`;
}
function titleBgSvg() {
  return sceneBgSvg();
}
