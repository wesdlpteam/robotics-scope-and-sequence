// Views and routing. Data comes from content.js, photos from IMG, units from UNITS, robots to play with from sims.js.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* private window */ } } };
let campus = Math.min(2, Math.max(0, +store.get('wes-robot-campus') || 0)), stopSim = null, spy = null;
const unit = id => UNITS.find(u => u.id === id);
const vars = y => `--bg:${y.bg};--fg:${y.ink};--deep:${y.deep};--tint:${y.tint};--i:${y.id}`;
const study = s => `<div class="study"><h3>${s[0]}</h3><p>${s[1]}</p><p><a href="${s[2][1]}" target="_blank" rel="noopener">${s[2][0]}</a></p></div>`;
YEARS.forEach(y => { y.tint = mixWhite(y.bg, y.light ? .34 : .13); });
function mixWhite(hex, a) { const n = parseInt(hex.slice(1), 16); return '#' + [16, 8, 0].map(s => Math.round(255 + (((n >> s) & 255) - 255) * a).toString(16).padStart(2, '0')).join(''); }

const ICON = {
  go: '<path d="M5 12h13M12 5l7 7-7 7"/>', back: '<path d="M19 12H6M12 5l-7 7 7 7"/>', down: '<path d="M5 9l7 7 7-7"/>',
  print: '<path d="M7 9V4h10v5M7 18H4v-8h16v8h-3M7 14h10v6H7z"/>', tick: '<path d="M4 12.5l5.5 5.5L20 6.5"/>',
  fwd: '<path d="M12 20V5M5 12l7-7 7 7"/>', rev: '<path d="M12 4v15M5 12l7 7 7-7"/>',
  left: '<path d="M19 19v-6a5 5 0 0 0-5-5H5M10 3L5 8l5 5"/>', right: '<path d="M5 19v-6a5 5 0 0 1 5-5h9M14 3l5 5-5 5"/>',
  play: '<path d="M7 5l12 7-12 7z" fill="currentColor"/>', cross: '<path d="M6 6l12 12M18 6L6 18"/>'
};
const COACH = 'https://bookings.cloud.microsoft/book/DigitalLearningPractice@WesleyCollegeMelbourne.onmicrosoft.com/?ismsaljsauthenabled=true'; // the team's booking page, asks for a sign-in. Also in shell.html
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;

/* One line runs through every year. Each robot draws it in its own language. */
const INDI = ['#8CC63F', '#FF6FB5', '#FFE14D', '#3BA7E0', '#F7941D', '#22B5A3', '#A678D8'];
function road(kind, w, big) {
  const y = 44, col = { 0: '#4F2759', 1: '#4F2759', 2: '#17131A', 3: '#fff', 4: '#fff', 5: '#4F2759', 6: '#FFD157', 7: '#4F2759', 8: '#4F2759' }[kind], s = 8;
  const line = (d, x = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${s}" stroke-linejoin="round" ${x}/>`;
  const n = u => Math.max(1, Math.round(w / u));
  if (kind === 0) { const k = n(150), p = w / k; let d = `M-2 ${y}`, dots = ''; for (let i = 0; i < k; i++) { const a = i * p; d += `H${a + p * .28}V${y + 28}H${a + p * .72}V${y}H${a + p + 2}`; [[.28, 0], [.28, 28], [.72, 28], [.72, 0]].forEach(([f, v]) => dots += `<rect x="${a + p * f - 8}" y="${y + v - 8}" width="16" height="16" rx="3" fill="${col}"/>`); } return line(d) + dots; }
  if (kind === 1) { const k = Math.max(3, n(52)), p = w / k; let t = ''; for (let i = 0; i < k; i++) t += `<rect x="${i * p + p / 2 - 17}" y="${y - 17}" width="34" height="34" rx="6" fill="${INDI[i % 7]}" stroke="#fff" stroke-width="4"/>`; return line(`M-2 ${y}H${w + 2}`) + t; }
  if (kind === 2) { const k = n(260), p = w / k; let d = `M-2 ${y}`, c = ''; const sets = [['#49B749', '#17131A', '#EC2027'], ['#1183C6', '#EC2027', '#49B749'], ['#1183C6', '#17131A', '#EC2027']]; for (let i = 0; i < k; i++) { const a = i * p; d += `C${a + p * .3} ${y} ${a + p * .3} ${y + 26} ${a + p * .5} ${y + 26}S${a + p * .7} ${y} ${a + p + 2} ${y}`; sets[i % 3].forEach((f, j) => c += `<rect x="${a + p * .5 - 21 + j * 14}" y="${y + 19}" width="14" height="14" fill="${f}"/>`); } return `<path d="${d}" fill="none" stroke="${col}" stroke-width="12"/>` + c; }
  if (kind === 3) { const k = n(130), p = w / k; let d = `M-2 ${y}`; for (let i = 0; i < k; i++) { const a = i * p, m = a + p / 2; d += `H${m}a19 19 0 1 1 .1 0H${a + p + 2}`; } return line(d.replace(/a19 19 0 1 1 \.1 0/g, 'a17 17 0 1 0 -.1 0'), 'stroke-linecap="round"'); }
  if (kind === 4) { const k = n(170), p = w / k; let d = `M-2 ${y}`, t = ''; for (let i = 0; i < k; i++) { const a = i * p; d += `Q${a + p * .25} ${y - 30} ${a + p * .5} ${y}T${a + p} ${y}`; } for (let x = 8; x < w; x += 17) t += `<path d="M${x} ${y + 36}v${Math.round(x / 17) % 5 ? 8 : 15}" stroke="${col}" stroke-width="2.5"/>`; return line(d + `H${w + 2}`) + t; }
  if (kind === 5) { const k = n(220), p = w / k; let o = ''; for (let i = 0; i < k; i++) { const a = i * p; [[.2, -17], [.34, -25], [.46, -15], [.66, -24], [.8, -16]].forEach(([f, v]) => o += `<circle cx="${a + p * f}" cy="${y + v}" r="7" fill="#fff" stroke="${col}" stroke-width="3"/>`); [[.16, 18], [.3, 26], [.52, 19], [.7, 27], [.86, 18]].forEach(([f, v]) => o += `<rect x="${a + p * f - 6}" y="${y + v - 6}" width="12" height="12" fill="${col}"/>`); } return line(`M-2 ${y}H${w + 2}`) + o; }
  if (kind === 6) { const k = n(210), p = w / k; let d = `M-2 ${y}`, o = ''; const h = [0, -14, 10, -20, 4, -6, 0]; for (let i = 0; i < k; i++) h.forEach((v, j) => { if (!j) return; const x = i * p + p * j / 6; d += `L${x} ${y + v}`; if (j < 6) o += `<circle cx="${x}" cy="${y + v}" r="8" fill="#4F2759" stroke="${col}" stroke-width="4"/>`; }); return line(d + `H${w + 2}`) + o; }
  if (kind === 8) return `<path d="M4 ${y}H${w}" stroke="${col}" stroke-width="8" stroke-dasharray="1 20" stroke-linecap="round"/>`;
  return line(`M-2 ${y}H${w * .3}`) + `<path d="M${w * .3} ${y}C${w * .46} ${y} ${w * .5} ${y - (big ? 60 : 96)} ${w * .56} ${y - (big ? 120 : 150)}" fill="none" stroke="${col}" stroke-width="6" stroke-dasharray="2 15" stroke-linecap="round"/><ellipse cx="${w * .56}" cy="${y + 8}" rx="${Math.min(90, w * .3)}" ry="9" fill="#4f27592e"/>`;
}
const ro = new ResizeObserver(es => es.forEach(e => { const w = e.contentRect.width; if (w > 4) { const s = e.target.firstElementChild; s.setAttribute('viewBox', `0 0 ${w} 88`); s.innerHTML = road(+e.target.dataset.road, w, e.target.classList.contains('herol')); } }));
const roadBox = (i, cls) => `<div class="${cls}" data-road="${i}" aria-hidden="true"><svg></svg></div>`;

// If most of the robot's floor is off screen when someone presses go, bring it back so they see the run.
document.addEventListener('click', e => { const g = e.target.closest?.('[data-go], [data-m="go"]'), v = g && g.closest('.sim')?.querySelector('.view'); if (!v) return; const r = v.getBoundingClientRect(), top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0; if (Math.min(r.bottom, innerHeight) - Math.max(r.top, top) < r.height * .6) v.scrollIntoView({ block: 'start' }); }, true);

/* ---------- Home ---------- */
const FIT = [ // how each robot sits in its panel: width, collapsed scale, collapsed nudge, open nudge
  ['96%', .62, '0', '4%'], ['92%', .6, '0', '4%'], ['76%', .74, '0', '10%'], ['70%', .78, '0', '10%'], ['78%', .72, '0', '8%'], ['88%', .64, '0', '8%'], ['104%', .58, '0', '4%'], ['96%', .62, '0', '4%']];
// A class that is part way through a year gets a short way back to its next lesson. Nothing shows until a lesson is ticked.
function nextUp() {
  const part = (key, len) => { return taught(key).some(n => n <= len) && upTo(key, len) <= len; }, out = [];
  YEARS.forEach((y, i) => {
    if (i === 5) {
      const all = LEGO.flatMap(u => u[2]), short = store.get('wes-robot-lego') === 'short', path = all.map((l, k) => [k + 1, l]).filter(([, l]) => !short || l[4]), left = path.filter(([n]) => !taught('lego').includes(n));
      if (left.length && left.length < path.length) out.push([i, '#y5/lessons', 'LEGO lesson', left[0][1][0]]);
    }
    [lessonSet(i), DRONE[i] && lessonSet(i, true)].forEach(L => { if (!L || !part(L.key, L.list.length)) return; const n = upTo(L.key, L.list.length); out.push([i, L.at(n), `${L.key[0] === 'd' ? 'Drone lesson' : i === 5 ? 'Extra lesson' : 'Lesson'} ${n}`, L.list[n - 1][0]]); });
  });
  return out.length ? `<nav class="resume${out.length > 3 ? ' many' : ''}" aria-labelledby="resh"><h2 id="resh">Next lesson</h2><ul>${out.map(([i, h, l, t]) => `<li><a href="${h}"><span class="yr" style="${vars(YEARS[i])}"><span class="sr">${i ? 'Year ' : ''}</span>${i ? i : '<span aria-hidden="true">P</span><span class="sr">Prep</span>'}<span class="sr">, </span></span><span>${l}<span class="t">, ${t}</span></span>${ic('go')}</a></li>`).join('')}</ul></nav>` : '';
}
function home() {
  app.innerHTML = `<h1 class="sr">Robotics scope and sequence, Prep to Year 6</h1>
  <div class="first">${nextUp()}<section class="stage intro" aria-label="Choose a year">
  ${YEARS.map((y, i) => `<a class="panel${i ? '' : ' on'}${y.light ? '' : ' on-dark'}" href="#y${i}" style="${vars(y)};--w:${FIT[i][0]};--small:${FIT[i][1]};--shift:${FIT[i][2]};--open:${FIT[i][3]}">
    <span class="num" aria-hidden="true">${y.short}</span>
    ${roadBox(i, 'ln')}
    <span class="rb"><img data-r="${i}" src="${IMG['r' + i]}" alt=""></span>
    <span class="say"><b class="sr">${y.label}. </b><strong>${y.head}</strong><span>${y.idea}</span><i class="btn" style="font-style:normal">Open ${y.label} ${ic('go')}</i></span>
    <span class="nm">${i === 5 ? 'LEGO CS & AI' : i === 6 ? 'SPIKE Prime' : y.robot}${y.plus ? '<small>, plus CoDrone EDU</small>' : ''}</span></a>`).join('')}
  </section></div>
  <section class="tripw" aria-labelledby="triph"><div class="wrap"><div class="head"><h2 id="triph">One trip, seven ways to say it</h2><p>The robot always needs to reach the library. What grows is the thinking the child does before it moves.</p></div></div><div class="trip" id="trip"></div></section>
  <section class="wrap"><div class="head"><h2>The whole sequence at a glance</h2><p>Each year adds one new idea to the year before. By Year 6, students use all of them in one machine.</p></div>
    <div class="gl-h" aria-hidden="true"><span>Year</span><span>Robot</span><span>The big idea</span><span>New this year</span><span>They finish by</span></div>
    <div class="glance">${YEARS.map((y, i) => `<a href="#y${i}" style="${vars(y)}"><span class="n"><span class="sr">${i ? 'Year ' : 'Prep '}</span>${y.short}</span><img src="${IMG['r' + i]}" alt=""><span class="bi"><b>${y.head}</b><small>${y.robot}${y.plus ? ', plus ' + y.plus : ''}</small></span><span class="fresh">${y.fresh}</span><span class="cap">${y.end}</span></a>`).join('')}</div>
    <div class="three"><div><h3>Teaching it this week?</h3><p>Open your year and try the robot on screen. Each of our lessons has a full 45-minute plan with slides for your board, and most include a printable sheet or cards. Year 5 follows LEGO's lessons.</p></div>
    <div><h3>Planning a unit?</h3><p><a href="#units">Units that fit</a> shows which units at your campus benefit from a robot, and why. It also says when to leave the robot out.</p></div>
    <div><h3>New to robotics?</h3><p>Start with <a href="#teaching">Teaching well</a>. You do not need to be a coder to teach any year in this guide. You can also <a href="${COACH}" target="_blank" rel="noopener">book a digital learning coach</a>.</p></div></div>
  </section>`;
  const ps = $$('.panel'), on = p => ps.forEach(x => x.classList.toggle('on', x === p));
  fitPanels(); stopSim = [trip($('#trip'))];
  ps.forEach(p => {
    p.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') on(p); });
    p.addEventListener('focus', () => { if (p.matches(':focus-visible')) on(p); });
    p.addEventListener('click', e => { if (e.pointerType === 'touch' && innerWidth > 860 && !p.classList.contains('on')) { e.preventDefault(); on(p); } });
  });
}

// The open panel's robot must sit below its words, never under them.
function fitPanels() { $$('.panel').forEach(p => { const s = $('.say', p); p.style.setProperty('--avail', Math.max(110, p.clientHeight - (s.offsetTop + s.offsetHeight) - 118) + 'px'); }); }
addEventListener('resize', () => { if ($('.stage')) fitPanels(); if ($('.pin')) fitPins(); });
// Pin labels must stay on screen and must not sit on each other.
function fitPins() {
  $$('.fig, .inbox').forEach(f => {
    const hb = (f.closest('.hero') || document.documentElement).getBoundingClientRect(), L = Math.max(hb.left, 0) + 8, R = Math.min(hb.right, innerWidth) - 8, side = p => p.classList.contains('r') || p.classList.contains('l');
    const ps = $$('.pin', f);
    ps.forEach(p => { const s = $('span', p); p.className = 'pin ' + p.dataset.side; p.style.removeProperty('--ln'); s.style.translate = ''; s.style.maxWidth = ''; });
    ps.forEach(p => {
      const s = $('span', p); let r = s.getBoundingClientRect();
      if (side(p)) {
        const room = q => q.classList.contains('r') ? R - s.getBoundingClientRect().left : s.getBoundingClientRect().right - L;
        if (room(p) < r.width) { const here = room(p); if (here >= 96) s.style.maxWidth = Math.floor(here) + 'px'; else { p.classList.toggle('r'); p.classList.toggle('l'); const there = room(p); if (there < s.getBoundingClientRect().width) s.style.maxWidth = Math.max(80, Math.floor(there)) + 'px'; } }
      } else { const dx = r.right > R ? R - r.right : r.left < L ? L - r.left : 0; if (dx) s.style.translate = dx + 'px 0'; }
    });
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
      const A = $('span', ps[i]), B = $('span', ps[j]), a = A.getBoundingClientRect(), b = B.getBoundingClientRect();
      const ow = Math.min(a.right, b.right) - Math.max(a.left, b.left), oh = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ow <= 0 || oh <= 0) continue;
      const [lo, hi] = a.left <= b.left ? [A, B] : [B, A], hiR = hi.getBoundingClientRect(), loR = lo.getBoundingClientRect(), push = ow + 8;
      const tx = el => parseFloat(el.style.translate) || 0;
      if (hiR.right + push <= R && !side(hi.parentNode)) hi.style.translate = tx(hi) + push + 'px 0';
      else if (loR.left - push >= L && !side(lo.parentNode)) lo.style.translate = tx(lo) - push + 'px 0';
      else { const up = a.top <= b.top ? ps[i] : ps[j], u = $('span', up).getBoundingClientRect(), pr = up.getBoundingClientRect(); if (up.classList.contains('t')) up.style.setProperty('--ln', Math.round(pr.bottom - 9 - u.bottom + oh + 8) + 'px'); }
    }
  });
}

/* ---------- One year ---------- */
// The unit comes first, because that is what a teacher scans for. Then why it fits, then what to do.
const fitCard = (f, y, solo) => { const u = unit(f.u); return `<article class="fit${solo ? ' solo' : ''}" style="${vars(y)}"><h3>${u.ci}</h3><p class="theme">${u.theme}</p>
  <dl><div><dt>${f.fit === 'good' ? 'Why it fits' : 'Why part of it fits'}</dt><dd>${f.why}</dd></div>${f.limit ? `<div><dt>What it leaves out</dt><dd>${f.limit}</dd></div>` : ''}<div class="do"><dt>${f.title}</dt><dd>${f.idea}</dd></div></dl></article>`; };
const leaveList = L => `<ul class="leave">${L.map(x => `<li><b>${unit(x.u).ci}</b><span>${x.why}</span></li>`).join('')}</ul>`;
const noFit = i => `<p class="nofit">No match is listed for ${YEARS[i].label} at ${CAMPUS[campus]} yet. Teach the lessons on their own rather than bending a unit to suit the robot.</p>`;
// Every match and near miss for one year at the chosen campus.
const yearFits = i => { const f = FITS.filter(x => x.c === campus && x.y === i && !x.drone), no = LEAVE.filter(x => x.c === campus && x.y === i); return `${f.length ? `<div class="fits">${f.map(x => fitCard(x, YEARS[i], f.length === 1)).join('')}</div>` : noFit(i)}${no.length ? `<h3 class="leaveh">Leave the robot out of ${no.length > 1 ? 'these' : 'this one'}</h3>${leaveList(no)}` : ''}`; };
const campusSeg = () => `<div class="seg" role="group" aria-label="Campus">${CAMPUS.map((c, i) => `<button type="button" data-campus="${i}" aria-pressed="${i === campus}">${c}</button>`).join('')}</div>`;
const pins = y => y.pins.map(p => `<span class="pin ${p.side}" data-side="${p.side}" style="--x:${p.x};--y:${p.y}${p.l ? ';--l:' + p.l : ''}${p.o ? ';--o:' + p.o : ''}${p.w ? `;--w:${p.w}px` : ''}${p.m ? ';--m:' + p.m : ''}"><span>${p.t}</span></span>`).join('');
// On a phone there is no room beside the robot, so the dots carry numbers and this list explains them.
const pinKey = y => `<ol class="pinkey">${y.pins.map(p => `<li>${p.t}</li>`).join('')}</ol>`;
const HW = ['600px', '620px', '470px', '440px', '500px', '600px', '690px', '650px'];
const STOP = ['10px', '16px', '0', '50%', '50%', '8px', '8px', '50%'];

function droneSection(i) {
  const D = DRONE, T = D[i], dd = `--lb:${D.bg};--lf:${D.ink};--stop:50%`;
  return `<section class="dsec" id="drone" style="${vars(D)}"><div class="wrap">
    <div class="dh"><div><h2>${T.head}</h2><p class="yr">Also in ${YEARS[i].label}: CoDrone EDU</p><p class="why">${T.why}</p></div>
      ${pinKey(D)}<div class="fig dfig"><img class="drone" src="${IMG.r7}" alt="A CoDrone EDU drone">${pins(D)}</div></div>
    <div class="dgrid"><div><h3>Three drone lessons</h3><ol class="road mini" style="${dd}">${roadItems(lessonSet(i, true))}</ol>${planButton(i, true)}</div>
      <div><h3>What flying adds</h3><dl class="dsk">${T.skills.map(s => `<dt>${s[0]}</dt><dd>${s[1]}</dd>`).join('')}</dl>
      <h3>Before anyone flies</h3><ul class="ticks">${D.before.map(b => `<li>${ic('tick')}${b}</li>`).join('')}</ul></div></div>
    ${i === 5 ? `<h3 class="dsimh">${SIMS[7].title}</h3><p class="dlead">${SIMS[7].lead}</p><div class="sim" id="dsim"></div>` : `<p class="dlead">Want a practice flight first? <a href="#y5/drone">Try the drone on the Year 5 page</a>.</p>`}
    <div class="dwhen"><div><h3>When to fly it</h3><div id="dseg">${campusSeg()}</div></div><div id="dfits"></div></div>
    <p class="links">${D.links.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('')}</p>
  </div></section>`;
}
// Lessons as stops on the road. The robot waits at the first one this class has not done.
const roadItems = L => L.list.map((l, n) => `<li data-n="${n + 1}"><span class="stop" aria-hidden="true"><span>${n + 1}</span>${ic('tick')}</span><div><h3><a href="${L.at(n + 1)}">${l[0]}</a>${l[3] ? `<span class="none">No ${L.what === 'lesson' ? 'robot' : 'drone'} needed</span>` : ''}</h3>${l[4] ? `<p class="slot">${l[4]}</p>` : ''}<p>${l[1]}</p><p class="can">Students can: ${lower(l[2])}</p><p class="open"><a href="${L.at(n + 1)}" aria-label="Open the full plan: ${l[0]}">Open the full plan ${ic('go')}</a>${tickBox(L.key, n + 1, l[0])}</p></div>${L.what === 'lesson' ? `<span class="here"><img src="${L.img}" alt=""></span>` : ''}</li>`).join('');
function paintRoad(L, box) {
  const up = upTo(L.key, L.list.length); $$('li[data-n]', box).forEach(li => { li.classList.toggle('did', taught(L.key).includes(+li.dataset.n)); li.classList.toggle('up', +li.dataset.n === up); });
  const fin = $('.fin', box); if (fin) fin.classList.toggle('up', up > L.list.length);
  return up;
}
// Year 5 follows LEGO's own lessons. The list links straight to each one.
function legoSection() {
  let n = 0; const all = LEGO.flatMap(u => u[2]);
  return `<section class="lessons lego" id="lessons" style="--lb:${YEARS[5].bg};--lf:${YEARS[5].ink};--stop:${STOP[5]}"><div class="wrap les"><div class="side"><h2>Follow LEGO's lessons</h2><p>LEGO wrote ${all.length} lessons for this kit, and they form the core sequence for Year 5. Work through the units in order, because each one builds on the last.</p>
    <div class="seg" role="group" aria-label="How many lessons to show"><button type="button" data-path="all" aria-pressed="true">All ${all.length}</button><button type="button" data-path="short" aria-pressed="false">Short path of ${all.filter(l => l[4]).length}</button></div>
    <p class="pathn" aria-live="polite"></p><p class="nextn" aria-live="polite"></p><p class="small">You will need a free LEGO account to open them. Strike a Pose opens without one, so look there first.</p></div>
    <ol class="road">${LEGO.map((u, k) => `<li><span class="stop" aria-hidden="true"><span>${k + 1}</span></span><div><h3>${u[0]}</h3><p>${u[1]}</p><ul class="lg5">${u[2].map((l, m) => { n++; return `<li class="${l[4] ? 'core' : 'extra'}"><div><a href="https://teach.legoeducation.com/en-au/computer-science/lesson/${l[1]}" target="_blank" rel="noopener">${l[0]}</a><p>${l[2]}</p>${l[3] || m === 4 ? `<p class="tag">${[m === 4 ? 'Design challenge, two sessions' : '', l[3] ? 'No computer needed' : ''].filter(Boolean).join('. ')}</p>` : ''}</div>${tickBox('lego', n, l[0])}</li>`; }).join('')}</ul></div></li>`).join('')}</ol></div></section>`;
}
function wireLego() {
  const box = $('.lego'), say = { all: 'Allow 36 sessions of 45 minutes, which is most of a year at one a week.', short: 'If time is tight, we suggest eight sessions that touch on every unit. LEGO has not set this path, so check that each lesson still makes sense without the ones you skip.' };
  // The first lesson on the chosen path without a tick.
  const next = () => {
    const path = $$('.lg5 li', box).filter(li => !box.classList.contains('short') || li.classList.contains('core')), done = li => $('[data-done]', li).checked, li = path.find(x => !done(x)), a = li && $('a', li);
    $('.nextn', box).innerHTML = !path.some(done) ? 'Tick each lesson as you teach it, and this page will show the next one.' : a ? `Next: <a href="${a.href}" target="_blank" rel="noopener">${a.textContent}</a>, in ${$('h3', li.closest('.road > li')).textContent}` : `All ${path.length} taught. Well done.`;
  };
  const show = k => { box.classList.toggle('short', k === 'short'); $('.pathn', box).textContent = say[k]; next(); $$('[data-path]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.path === k)); store.set('wes-robot-lego', k); };
  $('.seg', box).onclick = e => { const b = e.target.closest('[data-path]'); if (b) show(b.dataset.path); };
  show(store.get('wes-robot-lego') === 'short' ? 'short' : 'all'); onTick(box, next);
}
function year(i) {
  const y = YEARS[i], dark = y.light ? '' : ' on-dark', lb = y.light ? y.bg : y.deep, lf = y.light ? y.ink : '#fff';
  const pr = i > 0 ? YEARS[i - 1] : null, nx = YEARS[i + 1];
  const words = COUNT[y.lessons.length], own = i === 5 ? 'extras' : 'lessons';
  app.innerHTML = `<div style="${vars(y)}">
  <section class="hero${dark}"><span class="big" aria-hidden="true">${y.short}</span>${roadBox(i, 'herol')}
    <div class="txt"><h1>${y.head}</h1><p class="yr">${y.label} with ${y.robot}${y.plus ? ', plus ' + y.plus : ''}</p><p class="idea">${y.idea}</p><p class="intro">${y.intro}</p>
      <div class="acts"><a class="btn" href="#y${i}/try">Try it yourself ${ic('down')}</a><a class="btn line" href="#y${i}/lessons">See ${i === 5 ? "LEGO's" : 'the ' + words.toLowerCase()} lessons</a></div></div>
    <div class="bot">${i === 5 ? '' : pinKey(y)}<div class="fig" style="--hw:${HW[i]}"><img src="${i === 5 ? IMG.r5 : IMG['r' + i]}" alt="${y.robot}">${i === 5 ? '' : pins(y)}</div></div></section>
  <nav class="sub" aria-label="On this page"><a href="#y${i}/try">Try it</a><a href="#y${i}/skills">What to teach</a><a href="#y${i}/lessons">${i === 5 ? 'LEGO lessons' : words + ' lessons'}</a>${i === 5 ? '<a href="#y5/extras">Our extras</a>' : ''}<a href="#y${i}/when">Units that fit</a><a href="#y${i}/look">What to look for</a><a href="#y${i}/kit">Robot know-how</a><a href="#y${i}/curriculum">Curriculum</a>${DRONE[i] ? `<a href="#y${i}/drone">CoDrone</a>` : ''}<button type="button" id="print">${ic('print')}Print</button></nav>
  <section class="try" id="try"><div class="wrap"><div class="head"><h2>${SIMS[i].title}</h2><p>${SIMS[i].lead}</p></div><div class="sim" id="sim"></div><div class="learnt"><b>${SIMS[i].word}</b><p>${SIMS[i].means}</p></div></div></section>
  <section id="skills"><div class="wrap"><div class="head"><h2>What to teach</h2><p>${i ? `The same five skills as ${pr.label}, each taken one step further.` : 'These five skills stay the same through to Year 6, building a little each year.'}</p></div>
    ${STRANDS.map(s => `<div class="skill"><h3>${s.name}</h3><p class="do">${y.skills[s.k][0]}</p><p class="see"><b>You might see</b>${y.skills[s.k][1]}</p></div>`).join('')}
    <p class="grow"><a class="btn line" href="#skills">See how each skill grows ${ic('go')}</a></p></div></section>
  ${i === 5 ? legoSection() : ''}
  <section class="lessons${dark}" id="${own}" style="--lb:${i === 5 ? '#fff' : lb};--lf:${i === 5 ? 'var(--purple)' : lf};--stop:${STOP[i]}"><div class="wrap les"><div class="side"><h2>${i === 5 ? 'Our three extra lessons' : words + ' lessons, in order'}</h2><p>${i === 5 ? "These add what we think matters most about AI: fair examples, honest testing and knowing when not to use it. Teach them alongside LEGO's lessons. Allow 45 minutes each." : 'Allow about 45 minutes each, with no robot needed for the first. Repeat a lesson before you skip one.'}</p><div class="upto" id="upto" aria-live="polite"></div>${planButton(i)}</div>
    <ol class="road" id="road">${roadItems(lessonSet(i))}
    <li class="fin" role="presentation"><div><span class="here"><img src="${IMG['r' + i]}" alt=""></span><p>${y.end}</p></div></li></ol>${i === 5 ? study(STUDY5) : ''}</div></section>
  <section id="when"><div class="wrap"><div class="head"><h2>Units that fit, and why</h2><div id="cseg">${campusSeg()}</div></div><div id="fits"></div><p class="note">These are 2026 units, and they may change for 2027. Check your planner first.</p></div></section>
  <section class="lookf" id="look"><div class="wrap"><div class="head"><h2>What to look for</h2><p>Watch and listen while groups work. You will learn more from what they say than from where the robot ends up.</p></div>
    <div class="look3"><div><h3>Starting out</h3><p>${y.look[0]}</p></div><div><h3>On track</h3><p>${y.look[1]}</p></div><div><h3>Ready for more</h3><p>${y.look[2]}</p></div></div>
    <h3 class="mixh">Two common mix-ups</h3><dl class="mix">${y.mix.map(m => `<div><dt>${m[0]}</dt><dd>${m[1]}</dd></div>`).join('')}</dl>${i === 2 ? study(STUDY2) : ''}</div></section>
  <section class="kit${i === 6 ? ' retired' : ''}" id="kit"><figure><img src="${IMG['p' + i]}" alt="${y.alt}"><figcaption>Photo: ${y.photoCredit}</figcaption></figure><div class="kt"><h2>Robot know-how</h2><p>${y.groups}</p><h3>Before class</h3><ul>${y.before.map(b => `<li>${ic('tick')}${b}</li>`).join('')}</ul><h3>Guides from the maker</h3><p class="links">${y.links.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('')}</p><h3>Would you like some help?</h3><p class="links"><a href="${COACH}" target="_blank" rel="noopener">Book a digital learning coach</a></p><h3>${i === 6 ? 'How long will it last?' : 'Keep in mind'}</h3><p class="care">${y.care}</p>${i === 5 ? `<h3>Key parts in the kit</h3>${pinKey(y)}<div class="fig inbox"><img src="${IMG.kit5}" alt="LEGO double motor, colour sensor and connection card">${pins(y)}</div>` : ''}<h3>Words to use out loud</h3><p class="kw">${y.words.map(w => `<span>${w}</span>`).join('')}</p></div></section>
  <section id="curriculum"><div class="wrap"><details class="cur"><summary>Curriculum this year works towards ${ic('down')}</summary><div class="curn">${y.acNote ? `<p><b>${y.acNote}</b></p>` : ''}<p>Most content descriptions are shared across a band of years, so each year teaches part of them. The robot lessons do not cover them in full.</p></div><div class="cur2">${[['Australian Curriculum v9', y.ac], ['Victorian Curriculum 2.0', y.vc]].map(([t, c]) => `<div><h3>${t}</h3><dl>${c.map(k => `<div class="cd"><dt>${k}</dt><dd>${AC[k]}</dd></div>`).join('')}</dl></div>`).join('')}</div></details></div></section>
  ${DRONE[i] ? droneSection(i) : ''}
  <nav class="next" aria-label="Other years">${[pr, nx].map((o, k) => o ? `<a class="${!pr || !nx ? 'solo' : ''}" href="#y${o.id}" style="${vars(o)}"><img src="${IMG['r' + o.id]}" alt=""><b>${o.head}</b><span>${k ? 'Next, ' + o.label : 'Before this, ' + o.label}</span></a>` : '').join('')}</nav></div>`;
  const paint = () => { $('#fits').innerHTML = `<p class="pcamp">Units at ${CAMPUS[campus]}</p>${yearFits(i)}`;
    const d = $('#dfits'); if (d) { const g = FITS.filter(x => x.c === campus && x.drone); d.innerHTML = `<p class="pcamp">Units at ${CAMPUS[campus]}</p>` + g.map(x => x.y === i ? fitCard(x, DRONE, 1) : `<p class="elsew">At ${CAMPUS[campus]}, the unit that suits the drone is in <a href="#y${x.y}/drone">Year ${x.y}</a>.</p>`).join(''); } };
  const both = () => { paint(); keepPlace(); }; paint(); wireCampus($('#cseg'), both); if ($('#dseg')) wireCampus($('#dseg'), both);
  const L = lessonSet(i), keepPlace = () => { const up = paintRoad(L, $('#road')), n = taught(L.key).length; if (i === 5) wireLego(); $('#upto').innerHTML = up > L.list.length ? '<p>All ' + words.toLowerCase() + ' taught. ' + (FITS.some(f => f.c === campus && f.y === i && !f.drone) ? 'Time to finish inside a unit.' : 'Well done.') + '</p><a class="btn" href="#y' + i + '/when">See the units that fit ' + ic('go') + '</a>' : `<p>${n ? i === 5 ? `Next is ${L.list[up - 1][0]}. ${L.list[up - 1][4]}` : `Your class is up to lesson ${up}.` : 'Tick each lesson as you teach it, and the robot will keep your place on this computer.'}</p>${i === 5 ? '' : `<a class="btn" href="${L.at(up)}">${n ? 'Open' : 'Start with'} lesson ${up} ${ic('go')}</a>`}`; };
  keepPlace(); onTick($('#road'), keepPlace);
  if (DRONE[i]) { const D = lessonSet(i, true), box = $('#drone .road'), air = () => paintRoad(D, box); air(); onTick(box, air); }
  $('#print').onclick = () => { clearSheet(); print(); }; $$('[data-plans]').forEach(b => b.onclick = () => printPlans(i, b.dataset.plans === 'd'));
  requestAnimationFrame(fitPins); document.fonts && document.fonts.ready.then(() => $('.pin') && fitPins()); $$('.fig img, .inbox img').forEach(m => m.complete || m.addEventListener('load', fitPins, { once: true }));
  stopSim = [SIMS[i].mount($('#sim'), y)]; if ($('#dsim')) stopSim.push(SIMS[7].mount($('#dsim'), DRONE));
  sectionMenu();
}
// The menu that stays under the main one: marks the section you are reading. Used by the year pages and the units page.
function sectionMenu() {
  const links = $$('.sub a'), sub = $('.sub');
  // The menu is wider than a phone. Fade only the side that has more, and keep the section you are reading in view.
  const more = () => { sub.classList.toggle('lt', sub.scrollLeft > 4); sub.classList.toggle('rt', sub.scrollLeft < sub.scrollWidth - sub.clientWidth - 4); };
  sub.addEventListener('scroll', more, { passive: true }); more(); new ResizeObserver(more).observe(sub); document.fonts && document.fonts.ready.then(more);
  const mark = id => links.forEach(a => { const on = a.hash.endsWith('/' + id); a.classList.toggle('here', on); on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'); if (on && sub.scrollWidth > sub.clientWidth) sub.scrollTo({ left: a.offsetLeft - (sub.clientWidth - a.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' }); });
  const secs = $$('section[id]');
  spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) mark(e.target.matches('.next, footer') ? secs[secs.length - 1].id : e.target.id); }), { rootMargin: '-35% 0px -60% 0px' });
  // the top of the page belongs to no section, and the foot belongs to the last one
  [$('.hero, .uintro'), ...secs, $('.next'), $('footer')].forEach(s => s && spy.observe(s));
}
function wireCampus(box, then) { box.addEventListener('click', e => { const b = e.target.closest('[data-campus]'); if (!b) return; campus = +b.dataset.campus; store.set('wes-robot-campus', campus); $$('[data-campus]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.campus === campus)); then(); }); }

/* ---------- Skills map ---------- */
const LIVE = 'https://wesdlpteam.github.io/robotics-scope-and-sequence/'; // last resort when the page is opened as a single file
let lastFilm; // a film taken off the page holds its connection open, which can stall the next film for 15 seconds, so film() empties it
function film(s) {
  const f = FILM[s.k], v = document.createElement('video'), tr = v.addTextTrack('captions', 'English', 'en-AU');
  v.controls = v.playsInline = true; v.preload = 'none'; v.poster = IMG['film-' + s.k] || ''; v.setAttribute('aria-label', `Video: ${s.name}`);
  v.innerHTML = ['', 'guide/', LIVE].map(b => `<source src="${b}videos/${s.k}.mp4" type="video/mp4">`).join('');
  f.cues.forEach(c => tr.addCue(new VTTCue(c[0], c[1], c[2])));
  tr.mode = 'hidden';
  v.lastChild.onerror = () => { if (!v.isConnected) return; const had = document.activeElement === v; $('.fv').innerHTML = '<p class="note" role="status">This video needs the internet, or the videos folder that sits beside this page. You can still read the words.</p>'; if (had) $('.film summary').focus(); };
  $('.fv').replaceChildren(v);
  if (lastFilm) { lastFilm.pause(); lastFilm.replaceChildren(); lastFilm.load(); }
  lastFilm = v;
  $('.fl').textContent = `Watch the ${Math.floor(f.s / 60)} minute ${f.s % 60} second video to see what this skill is, and why it is worth teaching. No coding needed.`;
  const ps = []; f.cues.forEach(c => { (ps[c[3]] = ps[c[3]] || []).push(c[2]); });
  $('.fw').innerHTML = ps.map(p => `<p>${p.join(' ')}</p>`).join(''); $('.fw').scrollTop = 0;
}
function skills(k) {
  let cur = STRANDS.find(s => s.k === k) || STRANDS[0];
  app.innerHTML = `<section class="wrap"><div class="head"><h1 style="font-size:clamp(40px,5.4vw,80px);font-weight:1000;color:var(--purple)">Watch a skill develop</h1><p>Choose a skill and watch its short video. Then follow it from Prep to Year 6 to see where your class has come from and where they are heading.</p></div>
  <div class="tabs" role="group" aria-label="Skill">${STRANDS.map(s => `<button type="button" data-s="${s.k}" aria-pressed="${s === cur}">${s.name}</button>`).join('')}</div>
  <div class="film"><div class="fv"></div><div class="fx"><p class="ask" aria-live="polite"></p><p class="fl"></p><details class="cur"><summary>Read the transcript ${ic('down')}</summary><div class="fw" tabindex="0" role="region" aria-label="Words of the video"></div></details></div></div>
  <div class="stairs">${YEARS.map((y, i) => `<a class="stair" href="#y${i}/skills" style="${vars(y)}"><span class="si"><img src="${IMG['r' + i]}" alt=""></span><b>${y.label}</b><span class="t"></span></a>`).join('')}</div></section>
  <section class="wrap wall" style="padding-top:0"><div class="head"><h2><span class="onscr">All five skills on one page</span><span class="onpap">Robotics skills, Prep to Year 6</span></h2><div><p>One row per year. It prints on one A4 page for your planning wall.</p><button type="button" class="btn line" id="print">${ic('print')} Print this table</button></div></div><div class="gridw" tabindex="0" role="region" aria-label="All skills by year"><table class="all"><thead><tr><th>Year</th>${STRANDS.map(s => `<th>${s.name}</th>`).join('')}</tr></thead><tbody>${YEARS.map((y, i) => `<tr style="${vars(y)}"><td><a class="y" href="#y${i}" aria-label="${y.label}">${y.short}</a></td>${STRANDS.map(s => `<td>${y.skills[s.k][0]}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
  const paint = () => { $('.ask').textContent = cur.q; film(cur); $$('.stair .t').forEach((t, i) => { t.textContent = YEARS[i].skills[cur.k][0]; t.classList.remove('new'); void t.offsetWidth; t.classList.add('new'); }); };
  paint(); $('#print').onclick = () => print();
  $('.tabs').onclick = e => { const b = e.target.closest('button'); if (!b || b.dataset.s === cur.k) return; cur = STRANDS.find(s => s.k === b.dataset.s); $$('.tabs button').forEach(x => x.setAttribute('aria-pressed', x === b)); history.replaceState(null, '', '#skills/' + cur.k); paint(); };
}

/* ---------- Units that fit ---------- */
function units() {
  app.innerHTML = `<section class="wrap uintro"><div class="head"><h1 style="font-size:clamp(40px,5.4vw,80px);font-weight:1000;color:var(--purple)">Which units fit, and why</h1><p>A robot earns its place when it shows students something about the unit that paper cannot. Teach the robot lessons first, then finish inside one of these.</p></div><div id="cseg">${campusSeg()}</div><p class="note">These matches are our judgement, based on 2026 units that may change for 2027. Check your planner, as you know your unit best.</p></section>
  <nav class="sub usub" aria-label="Units by year">${YEARS.map((y, i) => `<a href="#units/u${i}">${y.label}</a>`).join('')}</nav>
  <section class="wrap ulist"><p class="pcamp"></p><div class="uyrs">${YEARS.map((y, i) => `<section class="uy" id="u${i}" style="${vars(y)}"><header><a href="#y${i}"><img src="${IMG['r' + i]}" alt=""><h2>${y.label}</h2><span>${y.robot}</span></a></header><div class="ufits"></div></section>`).join('')}</div></section>`;
  const paint = () => {
    const mine = FITS.filter(f => f.c === campus);
    $('.ulist .pcamp').textContent = `Units at ${CAMPUS[campus]}`;
    $$('.ufits').forEach((box, i) => { box.innerHTML = yearFits(i) + mine.filter(f => f.y === i && f.drone).map(f => `<div class="udrone"><h3 class="leaveh">For CoDrone EDU</h3>${fitCard(f, DRONE, 1)}</div>`).join(''); });
  };
  paint(); wireCampus($('#cseg'), paint); sectionMenu();
}

/* ---------- Teaching well ---------- */
function teaching() {
  app.innerHTML = `<section class="th on-dark"><div><h1>The robot is not the lesson.</h1><p>Children will be excited whatever you do. These six habits are what turn that excitement into learning, whichever robot is on the table.</p></div><img src="${IMG.p1}" alt="${YEARS[1].alt}"></section>
  <section class="wrap"><div class="head"><h2>Six habits for every year</h2><p>The smaller text explains what the research says, and where the evidence is limited.</p></div>${MOVES.map(m => `<div class="habit${m[2].startsWith('<p>') ? ' long' : ''}"><h3>${m[0]}</h3><p>${m[1]}</p><div class="ev">${ev(m)}</div></div>`).join('')}</section>
  <section class="schools"><div class="wrap"><div class="head"><h2>What other schools do</h2><p>Six schools worth learning from, with one idea to take from each.</p></div><div class="sch">${SCHOOLS.map(s => `<article><h3>${s[0]}</h3><p class="wh">${s[1]}</p><p>${s[2]}</p><p class="bo">${s[3]}</p><a href="${s[4]}" target="_blank" rel="noopener">${s[5] || `Read their story<span class="sr">: ${s[0]}</span>`}</a></article>`).join('')}</div></div></section>
  <section class="wrap"><div class="head"><h2>What to organise before Term 1</h2><p>Doing these early will save lesson time. The first three need a decision before the year begins.</p></div><div class="chk">${CHECKS.map(c => `<div><h3>${c[0]}</h3><p>${c[1]}</p>${c[2] ? '<span class="urg">Needs a decision</span>' : ''}</div>`).join('')}</div></section>`;
}

/* ---------- Routing ---------- */
let last = null;
const pageOf = h => { const [a, b] = h.split('/'); return LESSON.test(b || '') ? a + '/' + b : a; }; // a lesson is a page of its own, other parts of a year are not
function draw(h) {
  if (stopSim) { stopSim.forEach(f => f && f()); stopSim = null; } if (spy) { spy.disconnect(); spy = null; } ro.disconnect();
  const [a, b] = h.split('/');
  let t = 'Robotics, Prep to Year 6';
  const m = LESSON.exec(b || ''), set = m && /^y[0-6]$/.test(a) && lessonSet(+a[1], m[1] === 'flight');
  if (set && set.list[m[2] - 1] && (m[1] !== 'flight' || DRONE[a[1]])) { lesson(+a[1], m[1] === 'flight', +m[2]); t = `${set.list[m[2] - 1][0]}, ${set.name}`; }
  else if (/^y[0-6]$/.test(a)) { year(+a[1]); t = `${YEARS[+a[1]].label}: ${YEARS[+a[1]].robot}`; } else if (a === 'skills') { skills(b); t = 'Skills map'; } else if (a === 'units') { units(); t = 'Units that fit'; } else if (a === 'teaching') { teaching(); t = 'Teaching well'; } else home();
  document.title = t === 'Robotics, Prep to Year 6' ? 'Wesley robotics guide' : t + ' | Wesley robotics guide';
  $$('[data-road]').forEach(x => ro.observe(x));
  $$('.top a').forEach(x => { const on = x.hash === '#' + a && a; on ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'); });
}
// Each step in the browser's history remembers how far down the page you were, so Back returns you to the same spot.
let keepT = 0;
let acts = 0; // counts what the reader does, so a late photo never pulls the page back after they have moved on
['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(n => addEventListener(n, () => acts++, { passive: true, capture: true }));
const keepSpot = from => { clearTimeout(keepT); try { history.replaceState({ y: Math.round(scrollY), from: from || (history.state && history.state.from) }, ''); } catch { /* some browsers limit how often this can be saved */ } };
addEventListener('scroll', () => { clearTimeout(keepT); keepT = setTimeout(() => keepSpot(), 200); }, { passive: true });
function go(e) {
  acts++; clearTimeout(keepT); const was = e && e.type === 'hashchange' && history.state, spot = was ? was.y : null; // only Back and Forward land on a step that already has a spot
  const old = /^#y5\/lesson-(\d)/.exec(location.hash); if (old) { location.replace({ 1: '#y5/extra-1', 5: '#y5/extra-2', 6: '#y5/extra-3' }[old[1]] || '#y5/lessons'); return; }
  if (/^#y7/.test(location.hash)) { location.replace('#y5/drone'); return; }
  const h = location.hash.slice(1), [a, b] = h.split('/'), same = last !== null && pageOf(last) === pageOf(h), first = last === null;
  let landed = false;
  const jump = () => { if (spot !== null) { const put = () => scrollTo({ top: spot, behavior: 'instant' }); put(); requestAnimationFrame(put); const a = was.from && $$('a[href]').find(x => { const r = x.getBoundingClientRect(); return x.getAttribute('href') === was.from && r.bottom > 0 && r.top < innerHeight; }); if (a) { a.focus({ preventScroll: true }); landed = true; } return; } const t = b && (a[0] === 'y' || a === 'units') && document.getElementById(b); if (t) { t.scrollIntoView(); if (!first) { if (!t.hasAttribute('tabindex')) t.tabIndex = -1; t.focus({ preventScroll: true }); landed = true; } const n = acts; if (!same) Promise.all($$('img', app).map(m => m.decode ? m.decode().catch(() => {}) : 0)).then(() => requestAnimationFrame(() => n === acts && t.isConnected && t.scrollIntoView({ behavior: 'instant' }))); } else if (!same || !b) scrollTo({ top: 0, behavior: 'instant' }); };
  if (same) { last = h; jump(); return; }
  const along = LESSON.test(b || '') && !first && LESSON.test(last.split('/')[1] || '') && last.split('/')[0] === a && last.split('/')[1][0] === b[0];
  last = h;
  const next = /^y[0-6]$/.test(a) ? +a[1] : -1;
  const mark = () => { const r = $('.hero .fig img'), f = $('.hero'); if (r) { r.style.viewTransitionName = 'robot'; f.style.viewTransitionName = 'field'; } };
  if (!first && next > -1 && document.startViewTransition && !calm && !b) {
    const p = $(`.panel[href="#y${next}"]`);
    if (p) { p.style.viewTransitionName = 'field'; $('img', p).style.viewTransitionName = 'robot'; } else mark();
    const vt = document.startViewTransition(() => { draw(h); jump(); mark(); }); vt.ready.catch(() => {}); vt.finished.catch(() => {}).then(() => { const r = $('.hero .fig img'), f = $('.hero'); if (r) r.style.viewTransitionName = f.style.viewTransitionName = ''; });
  } else if (along && document.startViewTransition && !calm) { // from one lesson to the next, the robot drives to its new stop
    const name = v => { const r = $('.stops .rob'); if (r) r.style.viewTransitionName = v; };
    name('robot'); const vt = document.startViewTransition(() => { draw(h); jump(); name('robot'); }); vt.ready.catch(() => {}); vt.finished.catch(() => {}).then(() => name(''));
  } else { draw(h); jump(); }
  if (!first && !landed) app.focus({ preventScroll: true });
}
$('.yrs').innerHTML = YEARS.map((y, i) => `<a href="#y${i}" style="${vars(y)}" aria-label="${y.label}, ${y.robot}">${y.short}</a>`).join('');
$$('[data-img]').forEach(i => i.src = IMG[i.dataset.img]);
// The research under a habit. Long notes show our judgement first and fold the studies away, open when printed.
function ev(m) { const l = m.slice(3).map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join(''), k = m[2].indexOf('<p><b>Our judgement.'); return k < 0 ? m[2] + l : `${m[2].slice(k)}<details><summary>What the research says ${ic('down')}</summary><div class="evs">${m[2].slice(0, k)}${l}</div></details>`; }
let opened = []; // paper cannot be opened with a click, so open the folded parts, then put the page back as it was
addEventListener('beforeprint', () => { const shut = $$('.habit details, #curriculum details').filter(d => !d.open); shut.forEach(d => d.open = true); opened.push(...shut); });
addEventListener('afterprint', () => { opened.forEach(d => d.open = false); opened = []; });
addEventListener('hashchange', go);
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey) return; if (a.hash === location.hash) { e.preventDefault(); go(); } else keepSpot(a.getAttribute('href')); });
go();
