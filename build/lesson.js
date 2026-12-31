// One lesson on its own page, and the same lesson on the classroom board. Plans come from lessons.js.
// Year 5 calls its own lessons extras, because LEGO's lessons are the main course there.
const LESSON = /^(lesson|flight|extra)-([1-9])$/;
const lower = s => s.charAt(0).toLowerCase() + s.slice(1);

/* Which lessons this class has done. Kept in this browser only, so the page must work without it. */
const TKEY = 'wes-robot-taught'; let memo = {};
const tidy = o => { const r = {}; if (o && typeof o === 'object' && !Array.isArray(o)) for (const k in o) if (Array.isArray(o[k])) r[k] = [...new Set(o[k].filter(n => Number.isInteger(n) && n > 0 && n < 31))].sort(); return r; };
// Read the saved copy every time, so two open tabs do not wipe each other's ticks. If saving is blocked, memo carries on until the page closes.
// Year 5 had six lessons of ours until December 2026, so old y5 ticks carry over to the three we kept.
const taughtAll = () => { const s = store.get(TKEY); if (s) { try { memo = tidy(JSON.parse(s)); if (memo.y5 && !memo.y5own) memo.y5own = [1, 5, 6].flatMap((o, k) => memo.y5.includes(o) ? [k + 1] : []); } catch { memo = {}; } } return memo; };
const taught = k => taughtAll()[k] || [];
function setTaught(k, n, on) { const s = new Set(taught(k)); on ? s.add(n) : s.delete(n); memo[k] = [...s].sort(); store.set(TKEY, JSON.stringify(memo)); }
const upTo = (k, len) => { for (let n = 1; n <= len; n++) if (!taught(k).includes(n)) return n; return len + 1; };

// Everything a lesson page needs to know about the set it belongs to.
function lessonSet(i, flight) {
  const y = YEARS[i], d = flight && DRONE[i];
  return d ? { key: 'd' + i, list: d.lessons, plans: PLANS['d' + i], y: DRONE, dark: false, lb: DRONE.bg, lf: DRONE.ink, img: IMG.r7, robot: DRONE.robot, road: 8, words: DRONE.words, at: n => `#y${i}/flight-${n}`, back: `#y${i}/drone`, all: `All ${d.lessons.length === 3 ? 'three' : d.lessons.length} drone lessons`, when: `#y${i}/drone`, name: y.label, what: 'drone lesson' }
    : { key: i === 5 ? 'y5own' : 'y' + i, list: y.lessons, plans: PLANS[i], y, dark: !y.light, lb: y.light ? y.bg : y.deep, lf: y.light ? y.ink : '#fff', img: IMG['r' + i], robot: y.robot, road: i, words: y.words, at: n => `#y${i}/${i === 5 ? 'extra' : 'lesson'}-${n}`, back: i === 5 ? '#y5/extras' : `#y${i}/lessons`, all: i === 5 ? 'All three Year 5 extras' : `All ${COUNT[y.lessons.length].toLowerCase()} ${y.label} lessons`, when: `#y${i}/when`, name: y.label, what: 'lesson' };
}
const COUNT = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
const look = L => vars(L.y) + `;--lb:${L.lb};--lf:${L.lf}`;
const tickBox = (k, n, name) => `<label class="done"><input type="checkbox" data-done="${k}:${n}" ${taught(k).includes(n) ? 'checked' : ''}><span>Taught<span class="sr">: ${name}</span></span></label>`;

// The words and layout of one lesson page. Shown on its own, and used again when every plan is printed together.
function lessonPage(i, flight, n) {
  const L = lessonSet(i, flight), l = L.list[n - 1], P = L.plans[n - 1], N = L.list.length, dark = L.dark ? ' on-dark' : '';
  const side = (m, k) => { const o = L.list[m - 1]; return o ? `<a href="${L.at(m)}" class="${k}"><span>${k === 'nx' ? 'Next' : 'Before this'}: ${L.what} ${m}</span><b>${o[0]}</b></a>` : ''; };
  const best = !flight && n === N ? FITS.filter(f => f.c === campus && f.y === i && !f.drone).sort((a, b) => (b.fit === 'good') - (a.fit === 'good'))[0] : null;
  return `<div class="lpage" style="${look(L)}">
  <section class="lhero${dark}"><div class="lh"><div>
      <a class="backto" href="${L.back}">${ic('back')}${L.all}</a>
      <h1>${l[0]}</h1><p class="yr">${L.name}, ${L.what} ${n} of ${N}, ${l[3] ? `no ${flight ? 'drone' : 'robot'} needed` : 'with ' + L.robot}</p>
      <p class="idea">Students can ${lower(l[2])}</p>${l[4] ? `<p class="idea">${l[4]}</p>` : ''}
      <div class="acts"><button type="button" class="btn" data-board="0">Show it on the board ${ic('play')}</button><button type="button" class="btn line" id="print">Print this plan ${ic('print')}</button>${SHEETS[L.key + ':' + n] ? `<button type="button" class="btn line" id="sheetb" aria-label="${sheetName(SHEETS[L.key + ':' + n])}, print">${sheetName(SHEETS[L.key + ':' + n])} ${ic('print')}</button>` : ''}${tickBox(L.key, n, l[0])}</div></div>
    <div class="ready"><h2>Have ready</h2><ul>${P.need.map(x => `<li>${ic('tick')}${x}</li>`).join('')}</ul>${flight || l[3] ? '' : `<a class="setup" href="#y${i}/kit">How to get ${['Tale-Bot', 'Indi', 'Ari', 'Ari', 'BOLT', 'the LEGO kit', 'the SPIKE kit'][i]} ready${ic('go')}</a>`}</div></div>
    <nav class="stops" aria-label="${L.all}" style="--n:${N}">${roadBox(L.road, 'srl')}<img class="rob" src="${L.img}" alt="" style="--at:${n}">
      <ol>${L.list.map((x, k) => `<li><a href="${L.at(k + 1)}" ${k + 1 === n ? 'aria-current="page"' : ''} class="${taught(L.key).includes(k + 1) ? 'did' : ''}"><i aria-hidden="true"><span>${k + 1}</span>${ic('tick')}</i><span class="nmn"><span class="sr">${k + 1}. </span>${x[0]}<span class="sr dn">${taught(L.key).includes(k + 1) ? ', taught' : ''}</span></span></a></li>`).join('')}</ol></nav></section>
  ${flight && !l[3] ? `<section class="wrap safe"><h2>Before anyone flies</h2><ul>${[...DRONE.first, ...DRONE.before].map(x => `<li>${ic('tick')}<span>${x}</span></li>`).join('')}</ul></section>` : ''}
  <section class="plan45"><div class="wrap"><div class="head"><h2>45 minutes</h2><p>${l[1]}</p></div>
    <ol class="mins">${P.steps.map((s, k) => `<li><p class="m"><b>${s[0]}</b> min</p><div class="tx"><h3>${s[1]}</h3><p>${s[2]}</p></div><button type="button" class="slide1${dark}" data-board="${k + 1}" aria-label="Show on the board: ${s[3].replace(/"/g, '&quot;')}"><span>${s[3]}</span></button></li>`).join('')}</ol></div></section>
  <section class="roam"><div class="wrap"><h2>While they work</h2><div class="r3"><div><h3>Ask every group</h3><p class="q">${P.ask}</p></div><div><h3>If they are stuck</h3><p>${P.stuck}</p></div><div><h3>If they are ready for more</h3><p>${P.more}</p></div></div>
    <p class="kw"><b>Words to use out loud</b>${L.words.map(w => `<span>${w}</span>`).join('')}</p></div></section>
  ${best ? `<section class="wrap fitin"><h2>Finish inside a unit</h2><p>At ${CAMPUS[campus]}, <b>${best.title}</b> fits ${best.fit === 'good' ? 'the unit' : 'part of the unit'} "${unit(best.u).ci.replace(/\.$/, '')}". ${best.why} ${best.idea}${best.limit ? ' <b>What it leaves out.</b> ' + best.limit : ''}</p><p><a class="btn line" href="${L.when}">See the units that fit ${ic('go')}</a></p></section>` : ''}
  <nav class="lnext${dark}" aria-label="Other lessons">${side(n - 1, 'pv')}${side(n + 1, 'nx') || `<a href="${L.back}" class="nx"><span>That was the last one</span><b>Back to ${L.name}</b></a>`}</nav></div>`;
}
function lesson(i, flight, n) {
  const L = lessonSet(i, flight); app.innerHTML = lessonPage(i, flight, n);
  $('#print').onclick = () => { clearSheet(); print(); };
  if ($('#sheetb')) $('#sheetb').onclick = () => { clearSheet(); document.body.insertAdjacentHTML('beforeend', sheet(L, n)); document.body.classList.add('sheeting'); print(); };
  $$('[data-board]').forEach(b => b.onclick = () => openBoard(L, n, +b.dataset.board, b));
  onTick(app, () => $$('.stops li a').forEach((a, k) => { const on = taught(L.key).includes(k + 1); a.classList.toggle('did', on); $('.dn', a).textContent = on ? ', taught' : ''; }));
}
// The student sheet is only there to be printed, and never prints with the plan. It goes on the next tap or key, not on afterprint, in case a tablet reports that too early.
const clearSheet = () => { document.body.classList.remove('sheeting', 'packing'); $$('.rsheet, .packs').forEach(x => x.remove()); };
// Every plan in a set, one page each, for a planning folder.
const planButton = (i, flight) => `<p class="packb"><button type="button" class="btn line" data-plans="${flight ? 'd' : 'y'}">Print all ${COUNT[lessonSet(i, flight).list.length].toLowerCase()} plans ${ic('print')}</button></p>`;
function printPlans(i, flight) { clearSheet(); document.body.insertAdjacentHTML('beforeend', `<div class="packs">${lessonSet(i, flight).list.map((_, k) => lessonPage(i, flight, k + 1)).join('')}</div>`); $$('.packs .acts, .packs .stops').forEach(x => x.remove()); document.body.classList.add('packing'); print(); }
['pointerdown', 'keydown', 'hashchange'].forEach(e => addEventListener(e, clearSheet, true));
const sheetName = s => s.label || (s.cards ? 'Arrow cards' : 'Student sheet');
const CARD = { fwd: ['Forward', '#24783A'], left: ['Turn left', '#F2C21A;color:#3D1B46'], right: ['Turn right', '#2478C8'] };
function sheet(L, n, s = SHEETS[L.key + ':' + n]) {
  if (s.cards) return `<section class="rsheet cards" style="${vars(L.y)}"><p class="rs0">Arrow cards for one group. Cut along the dotted lines. The colours match Tale-Bot's buttons. A turn stays on the spot.</p><ul>${s.cards.map(k => `<li>${ic(k)}<b style="background:${CARD[k][1]}">${CARD[k][0]}</b></li>`).join('')}</ul></section>`;
  const line = t => `<p class="fill"><span>${t}</span><i></i></p>`;
  const grid = s.graph ? `<figure class="graph"><svg viewBox="0 0 640 330" role="img" aria-label="Empty graph"><path d="${Array.from({ length: 13 }, (_, k) => `M${40 + k * 50} 10V290`).join('')}${Array.from({ length: 9 }, (_, k) => `M40 ${10 + k * 35}H640`).join('')}" stroke="#B9B4BD" fill="none"/><path d="M40 10V290H640" stroke="#2B281F" stroke-width="3" fill="none"/><text x="340" y="322" text-anchor="middle">${s.graph[0]}</text><text transform="translate(20 150) rotate(-90)" text-anchor="middle">${s.graph[1]}</text></svg></figure>` : '';
  return `<section class="rsheet${!s.rows ? '' : s.rows.length > 6 ? ' many' : s.rows.length < 5 && !s.graph ? ' few' : ''}" style="${vars(L.y)}"><p class="rs0">${L.name}, ${L.what} ${n}</p><h1>${s.label || L.list[n - 1][0]}</h1><p class="say">${s.say}</p>${line('Names')}${s.keep ? `<div class="keep">${s.keep.map(line).join('')}</div>` : ''}
    ${s.cols ? `<table>${/^\d+$/.test(s.rows[0]) || s.first ? `<colgroup><col style="width:${s.first || 13}%">${s.wide ? `<col span="${s.cols.length - 2}"><col style="width:36%">` : ''}</colgroup>` : ''}<thead><tr>${s.cols.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${s.rows.map(r => `<tr><th scope="row">${r}</th>${'<td></td>'.repeat(s.cols.length - 1)}</tr>`).join('')}</tbody></table>` : ''}${s.squares ? `<figure class="graph sq"><svg viewBox="0 0 642 802" role="img" aria-label="Empty grid"><path d="${Array.from({ length: 9 }, (_, k) => `M${1 + k * 80} 1V801`).join('')}${Array.from({ length: 11 }, (_, k) => `M1 ${1 + k * 80}H641`).join('')}" stroke="#767078" stroke-width="2" fill="none"/></svg></figure>` : ''}${grid}${line(s.end)}<p class="fill"><i></i></p></section>${s.also ? sheet(L, n, s.also) : ''}`;
}
function onTick(box, then) { $$('[data-done]', box).forEach(c => c.onchange = () => { const [k, n] = c.dataset.done.split(':'); setTaught(k, +n, c.checked); then(); }); }

/* ---------- The board ----------
   The road is the lesson. While the timer runs, the robot drives to the next stop, so children who cannot read a clock can still see how long is left. */
function openBoard(L, n, from, opener) {
  const l = L.list[n - 1], S = L.plans[n - 1].steps, ends = S.reduce((a, s) => [...a, a[a.length - 1] + s[0]], [0]), pct = m => 10 + m / 45 * 81;
  const d = document.createElement('dialog'); d.className = 'bd'; d.setAttribute('aria-label', `${l[0]}, on the board`); d.style.cssText = look(L);
  d.innerHTML = `<div class="board${L.dark ? ' on-dark' : ''}"><header><p><b>${l[0]}</b><span class="of"></span></p>${document.fullscreenEnabled ? '<button type="button" class="btn line" data-b="full">Full screen</button>' : ''}<button type="button" class="btn line" data-b="close">Close ${ic('cross')}</button></header>
    <div class="big" aria-live="polite"><p></p></div>
    <div class="run" aria-hidden="true">${roadBox(L.road, 'brl')}${ends.slice(1).map((m, k) => `<i class="mk" data-k="${k + 1}" style="left:${pct(m)}%">${ic('tick')}</i>`).join('')}<img class="rob" src="${L.img}" alt=""></div>
    <footer class="bar"><div class="tm"><output role="timer" aria-label="Time left"></output><button type="button" class="btn" data-b="time"></button><button type="button" class="btn line" data-b="more">1 more minute</button></div><div class="nv"><button type="button" class="btn line" data-b="prev">${ic('back')} Back</button><button type="button" class="btn" data-b="next"></button></div></footer></div>`;
  document.body.append(d);
  const q = s => $(s, d), rob = q('.rob'), big = q('.big p'); let k = from, left = 0, whole = 1, plan = 1, tick = 0, until = 0, ac = null; const kept = {}; // time left on each part, so a look ahead does not wipe the timer
  const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const place = () => { const a = k ? ends[k - 1] : 0, b = k ? ends[k] : 0, f = k ? 1 - left / whole : 0; rob.style.setProperty('--l', pct(a + (b - a) * f) + 'vw'); $$('.mk', d).forEach(m => m.classList.toggle('did', +m.dataset.k < k || (+m.dataset.k === k && left <= 0))); };
  const stop = () => { clearInterval(tick); tick = 0; };
  const face = () => {
    q('.tm').hidden = !k; if (!k) return; const s = Math.max(0, Math.ceil(left)), t = q('[data-b=time]');
    q('output').textContent = s ? clock(s) : 'Time!'; q('.tm').classList.toggle('up', !s);
    t.innerHTML = tick ? 'Pause' : s === 0 ? 'Start again' : left < whole ? 'Keep going' : `Start ${Math.round(whole / 60)} minutes`;
  };
  const chime = () => { if (!ac) return; [523, 659, 784].forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .22; o.frequency.value = f; o.type = 'sine'; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + 1.1); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 1.2); }); };
  const beat = () => { left = Math.max(0, (until - Date.now()) / 1000); if (!left) { stop(); chime(); } face(); place(); };
  const start = () => { try { ac = ac || new AudioContext(); ac.resume().catch(() => {}); } catch { /* no sound on this device */ } if (left <= 0) left = whole = plan; until = Date.now() + left * 1000; stop(); rob.classList.add('live'); tick = setInterval(beat, 200); face(); };
  const show = to => {
    const on = document.activeElement; if (tick) left = Math.max(0, (until - Date.now()) / 1000); if (k) kept[k] = [left, whole];
    stop(); rob.classList.remove('live'); k = Math.max(0, Math.min(S.length, to)); plan = whole = left = k ? S[k - 1][0] * 60 : 0; if (kept[k]) [left, whole] = kept[k];
    big.textContent = k ? S[k - 1][3] : l[0]; const len = big.textContent.length; big.className = len < 26 ? 'xl' : len < 40 ? 'l' : ''; if (!k) big.insertAdjacentHTML('beforeend', `<small>Today you will ${lower(l[2])}</small>`);
    q('.of').textContent = k ? `Part ${k} of ${S.length}` : `${L.name}, ${L.what} ${n}`;
    q('[data-b=prev]').disabled = !k; q('[data-b=next]').innerHTML = k === S.length ? `Finish ${ic('tick')}` : k ? `Next ${ic('go')}` : `Start the lesson ${ic('go')}`;
    face(); place(); if (on && d.contains(on) && (on.disabled || !on.offsetParent)) q('[data-b=next]').focus(); // the title slide hides some buttons, and with focus gone the arrow keys and clickers stop working
  };
  const act = { close: () => d.close(), prev: () => show(k - 1), next: () => k === S.length ? d.close() : show(k + 1), time: () => { if (tick) { beat(); stop(); face(); } else start(); }, more: () => { if (tick) left = Math.max(0, (until - Date.now()) / 1000); left += 60; whole += 60; until = Date.now() + left * 1000; face(); place(); }, full: () => document.fullscreenElement ? document.exitFullscreen() : q('.board').requestFullscreen().catch(() => {}) };
  d.onclick = e => { const b = e.target.closest('[data-b]'); if (b) act[b.dataset.b](); };
  const keys = e => { // arrow keys, and the page keys a presentation clicker sends. On the document, so they work wherever the focus is
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (['ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); if (k < S.length) show(k + 1); } else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); show(k - 1); } };
  const full = q('[data-b=full]'), onFull = () => { if (full) full.textContent = document.fullscreenElement ? 'Leave full screen' : 'Full screen'; };
  document.addEventListener('fullscreenchange', onFull); document.addEventListener('keydown', keys);
  const gone = () => { if (d.open) d.close(); };
  d.onclose = () => { stop(); if (ac) ac.close().catch(() => {}); document.removeEventListener('fullscreenchange', onFull); document.removeEventListener('keydown', keys); removeEventListener('hashchange', gone); if (document.fullscreenElement) document.exitFullscreen(); d.remove(); if (opener && opener.isConnected) opener.focus({ preventScroll: true }); };
  addEventListener('hashchange', gone);
  k = 0; show(from); d.showModal(); ro.observe(q('.brl')); q('[data-b=next]').focus();
}
