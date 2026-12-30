// Eight small robots to play with, one for each year. Each mount(el, year) draws into el and returns a stop function.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function animator() { // runs step(t 0..1) over ms, one at a time, and can be cancelled when the page changes
  let id = 0, dead = false;
  return { stop() { dead = true; cancelAnimationFrame(id); }, run(ms, step) { return new Promise(r => { if (dead) return; const a = performance.now(), d = still ? Math.min(ms, 90) : ms; const f = n => { if (dead) return; const t = Math.min(1, (n - a) / d); step(t); t < 1 ? id = requestAnimationFrame(f) : r(); }; id = requestAnimationFrame(f); }); } };
}
const eo = t => 1 - Math.pow(1 - t, 3), io = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const shell = (goal, hint, view, ctl) => `<div class="view">${view}</div><div class="ctl"><div><p class="goal">${goal}</p><p class="hint">${hint}</p></div>${ctl}<div class="msg" role="status"></div></div>`;
function say(el, cls, head, text) { const m = el.querySelector('.msg'); m.className = 'msg ' + cls; m.innerHTML = (head ? `<b>${head}</b>` : '') + text; }
const at = (n, x, y, r = 0) => n.setAttribute('transform', `translate(${x} ${y}) rotate(${r})`);

// little drawings used on the maps
const ART = {
  books: (x, y) => `<g transform="translate(${x} ${y})"><rect x="-30" y="12" width="60" height="15" rx="3" fill="#4F2759"/><rect x="-25" y="-4" width="54" height="15" rx="3" fill="#DC3859"/><rect x="-29" y="-20" width="50" height="15" rx="3" fill="#2F60C7"/><path d="M-22 -12h30M-18 4h34M-22 20h38" stroke="#fff" stroke-width="2.5"/></g>`,
  puddle: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-36 4C-40-18-14-26 0-22 18-32 42-16 37 4 42 24 14 30-2 25-20 32-36 22-36 4Z" fill="#7CA3FF"/><path d="M-16-6c8-5 16-5 24 0M2 10c6-3 12-3 18 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
  tree: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="30" fill="#6E9D60"/><circle cx="-9" cy="-8" r="15" fill="#86C791"/><circle cx="12" cy="9" r="9" fill="#86C791"/></g>`,
  house: (x, y, c = '#DC3859') => `<g transform="translate(${x} ${y})"><path d="M-27 28V-4L0-28 27-4V28Z" fill="#fff" stroke="#4F2759" stroke-width="4" stroke-linejoin="round"/><path d="M-33 0L0-31 33 0" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><rect x="-8" y="7" width="16" height="21" fill="#4F2759"/></g>`
};
// robots seen from above, all drawn facing right
const TOP = {
  tale: '<g><ellipse cx="0" cy="-36" rx="13" ry="9" fill="#F37024"/><ellipse cx="0" cy="36" rx="13" ry="9" fill="#F37024"/><rect x="-35" y="-34" width="70" height="68" rx="24" fill="#fff" stroke="#DAD7D1" stroke-width="2"/><circle cx="27" cy="-14" r="8" fill="#17131A"/><circle cx="27" cy="14" r="8" fill="#17131A"/><circle cx="30" cy="-16" r="2.6" fill="#fff"/><circle cx="30" cy="12" r="2.6" fill="#fff"/><circle cx="6" cy="0" r="6" fill="#2F8F45"/><circle cx="-9" cy="0" r="6" fill="#F37024"/><circle cx="-24" cy="0" r="6" fill="#E83534"/><circle cx="-9" cy="-15" r="6" fill="#F2C21A"/><circle cx="-9" cy="15" r="6" fill="#2F87D9"/></g>',
  indi: '<g><rect x="-25" y="-30" width="17" height="60" rx="7" fill="#444B57"/><rect x="11" y="-30" width="17" height="60" rx="7" fill="#444B57"/><rect x="-35" y="-24" width="72" height="48" rx="14" fill="#2FA4DE"/><rect x="24" y="-20" width="13" height="40" rx="6" fill="#E4EAF0"/><rect x="-32" y="-17" width="22" height="34" rx="6" fill="#4A4340"/><circle cx="6" cy="0" r="10" fill="none" stroke="#fff" stroke-width="5"/><circle cx="31" cy="-9" r="3" fill="#fff"/><circle cx="31" cy="9" r="3" fill="#fff"/></g>',
  ari: '<g><circle r="25" fill="#ffffffd9" stroke="#8C8794" stroke-width="2"/><circle r="20" fill="#17131A"/><rect x="-7" y="-9" width="17" height="6" rx="3" fill="#A974FF"/><rect x="-7" y="3" width="17" height="6" rx="3" fill="#A974FF"/><circle cx="23" cy="0" r="4" fill="#17131A"/></g>'
};

const SIMS = [
/* ---------------- Prep: press, go ---------------- */
{ title: 'Get Tale-Bot to the library', lead: 'Same buttons as the real robot. Plan the whole trip first, then press go.', word: 'That is a sequence.', means: 'Put the moves in order and the robot follows them exactly, mistakes included. Every other idea in this guide builds on this one.',
  mount(el) {
    const N = 5, M = 4, C = 100, A = animator(), P = [];
    const ctr = (c, r) => [20 + c * C + C / 2, 20 + r * C + C / 2];
    let grid = ''; for (let r = 0; r < M; r++) for (let c = 0; c < N; c++) grid += `<rect x="${20 + c * C + 2}" y="${20 + r * C + 2}" width="${C - 4}" height="${C - 4}" rx="10" fill="${(r + c) % 2 ? '#FFF6E6' : '#fff'}"/>`;
    const wet = [[0, 2], [1, 2], [3, 1]], goal = [2, 1];
    el.style.setProperty('--floor', '#FFDAB5');
    el.innerHTML = shell('Drive to the books. Stay out of the puddles.', 'Tale-Bot is facing the way its eyes point.', `<svg viewBox="0 0 540 440" role="img" aria-label="A floor mat of squares. Tale-Bot starts at the bottom left. The library books are two squares across and two squares up.">${grid}${wet.map(w => ART.puddle(...ctr(...w))).join('')}${ART.tree(...ctr(4, 0))}${ART.tree(...ctr(4, 3), .8)}${ART.books(...ctr(...goal))}<g class="b">${TOP.tale}</g></svg>`,
      `<div class="strip" aria-label="Your code"></div><div class="pad"><span></span><button data-m="f" style="background:#24783A" aria-label="Forward">${ic('fwd')}</button><span></span><button data-m="l" style="background:#F2C21A;color:#3D1B46" aria-label="Turn left">${ic('left')}</button><button data-m="go" style="background:#C9500C" aria-label="Go">${ic('play')}</button><button data-m="r" style="background:#2478C8" aria-label="Turn right">${ic('right')}</button><span></span><button data-m="b" style="background:#D92D2C" aria-label="Back">${ic('rev')}</button><button data-m="x" style="background:#fff;color:#C92B2B" aria-label="Clear">${ic('cross')}</button></div>`);
    const bot = el.querySelector('.b'), strip = el.querySelector('.strip'), L = { f: ['fwd', '#24783A', 'Forward'], b: ['rev', '#D92D2C', 'Back'], l: ['left', '#F2C21A;color:#3D1B46', 'Turn left'], r: ['right', '#2478C8', 'Turn right'] };
    let c = 0, r = 3, d = 0, busy = false;
    const put = () => at(bot, ...ctr(c, r), d * 90), home = () => { c = 0; r = 3; d = 0; put(); };
    const show = now => strip.innerHTML = P.length ? P.map((m, i) => `<span class="chip${i === now ? ' now' : ''}" style="background:${L[m][1]}" role="img" aria-label="${L[m][2]}">${ic(L[m][0])}</span>`).join('') : '<em>Your moves will line up here</em>';
    home(); show(); say(el, '', 'Start here', 'Press a move. Add up to 12. The orange button is go.');
    el.querySelector('.pad').onclick = async e => {
      const b = e.target.closest('button'); if (!b || busy) return; const m = b.dataset.m;
      if (m === 'x') { P.length = 0; home(); show(); say(el, '', 'All clear', 'On the real robot, hold the cross for more than a second. A quick press only removes the last move.'); return; }
      if (m !== 'go') { if (P.length >= 12) { say(el, 'no', 'That is 12 moves', 'There is no room for more here. Press the cross and look for a shorter path.'); return; } P.push(m); home(); show(); if (P.length === 12) say(el, '', 'That is 12 moves', 'Your code is full. Press go and see where it ends up.'); return; }
      if (!P.length) { say(el, '', 'No moves yet', 'Tale-Bot has nothing to do until you press a move.'); return; }
      busy = true; home();
      for (let i = 0; i < P.length; i++) {
        show(i); const k = P[i];
        if (k === 'l' || k === 'r') { const s = d, t = d + (k === 'r' ? 1 : -1); await A.run(430, q => at(bot, ...ctr(c, r), (s + (t - s) * io(q)) * 90)); d = t; }
        else { const g = k === 'f' ? 1 : -1, h = ((d % 4) + 4) % 4, dx = [1, 0, -1, 0][h] * g, dy = [0, 1, 0, -1][h] * g, [x0, y0] = ctr(c, r), [x1, y1] = ctr(c + dx, r + dy); await A.run(520, q => at(bot, x0 + (x1 - x0) * io(q), y0 + (y1 - y0) * io(q), d * 90)); c += dx; r += dy;
          if (c < 0 || r < 0 || c >= N || r >= M) { say(el, 'no', 'Off the mat!', `Move ${i + 1} went over the edge. Which way was Tale-Bot facing?`); busy = false; show(i); return; }
          if (wet.some(w => w[0] === c && w[1] === r)) { say(el, 'no', 'Splash!', `Move ${i + 1} landed in a puddle. Clear it and try a different path.`); busy = false; show(i); return; } }
      }
      busy = false; show();
      c === goal[0] && r === goal[1] ? say(el, 'ok', 'You made it to the library', `${P.length} moves, in the right order. Now ask a child to say them back to you.`) : say(el, 'no', 'Not there yet', P.length < 12 ? 'Tale-Bot did exactly what you said. What is missing? Press another move and go again.' : 'Tale-Bot did exactly what you said. Press the cross and look for a shorter path.');
    };
    return () => A.stop();
  } },

/* ---------------- Year 1: Indi tiles ---------------- */
{ title: 'Build a road for Indi', lead: 'Choose a colour, then tap a square to lay it down. Indi reads each tile as it rolls over it.', word: 'That is a signal.', means: 'Each colour always means the same thing, so anyone can read your road. Swap one tile and the whole trip changes. On a real floor, keep the tiles close together, because Indi stops by itself if the next one is too far away.',
  mount(el) {
    const W = 6, H = 4, C = 100, A = animator(), map = {}, K = { p: ['Pink', 'turn left', '#FF8CC4'], b: ['Blue', 'turn right', '#5BB7EE'], y: ['Yellow', 'slow down', '#FFE45C'], v: ['Purple', 'celebrate and stop', '#BFA0EA'], r: ['Red', 'stop', '#FF8069'], x: ['Pick up', 'a tile', '#EFEDED'] };
    const ctr = (c, r) => [20 + c * C + C / 2, 20 + r * C + C / 2], water = ['0,1', '1,1', '1,2', '2,2', '0,2', '4,2', '5,3'], goal = ['5,1', '4,0', '5,0']; let cur = 'p', busy = false;
    el.style.setProperty('--floor', '#E6E2DD');
    let cells = ''; for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) { const k = c + ',' + r, wet = water.includes(k); cells += `<rect data-k="${k}" ${wet || k === '0,3' ? '' : 'tabindex="0" role="button" style="cursor:pointer"'} x="${20 + c * C + 3}" y="${20 + r * C + 3}" width="${C - 6}" height="${C - 6}" rx="9" fill="${wet ? 'transparent' : '#F6F4F4'}"/>`; }
    el.innerHTML = shell('Get Indi to the house, then celebrate.', 'Indi rolls straight ahead until a colour tells it something new.', `<svg viewBox="0 0 640 440" role="group" aria-label="A floor of squares, six across and four down. Indi starts bottom left, facing right.">${cells}<g class="t"></g><g style="pointer-events:none">${water.map(k => ART.puddle(...ctr(...k.split(',').map(Number)), 1.15)).join('')}${ART.house(...ctr(5, 0))}<g class="b">${TOP.indi}</g></g></svg>`,
      `<div class="tiles" role="group" aria-label="Tiles">${Object.entries(K).map(([k, v]) => `<button type="button" data-t="${k}" aria-pressed="${k === cur}" style="--c:${v[2]}">${v[0]}<br>${v[1]}</button>`).join('')}</div><div class="row"><button type="button" class="btn" data-go>Roll Indi ${ic('go')}</button><button type="button" class="btn line" data-cl>Clear tiles</button></div>`);
    const bot = el.querySelector('.b'), tl = el.querySelector('.t');
    const name = () => { el.querySelectorAll('[role=button][data-k]').forEach(s => { const k = s.dataset.k, [c, r] = k.split(',').map(Number), t = map[k]; s.setAttribute('aria-label', `Square ${c + 1} across, ${r + 1} down, ${t ? K[t][0].toLowerCase() + ' tile, ' + K[t][1] : 'empty'}${goal.includes(k) ? (k === '5,0' ? ', at the house' : ', beside the house') : ''}`); }); return ''; };
    const paint = () => tl.innerHTML = [['0,3', '#8CD05A'], ...Object.entries(map).map(([k, v]) => [k, K[v][2]])].map(([k, c]) => { const [x, y] = ctr(...k.split(',').map(Number)); return `<g style="pointer-events:none"><rect x="${x - 43}" y="${y - 43}" width="86" height="86" rx="9" fill="#fff" stroke="#DAD7D1"/><rect x="${x - 34}" y="${y - 34}" width="68" height="68" rx="3" fill="${c}"/></g>`; }).join('') + name();
    const home = () => at(bot, ...ctr(0, 3)); paint(); home(); say(el, '', 'Green means go', 'Indi starts on green and heads right. Where should it turn?');
    const tap = t => { const k = t.dataset.k; if (!k || busy || k === '0,3') return; if (water.includes(k)) { say(el, 'no', 'That is the pond', 'Tiles need dry floor.'); return; } if (cur === 'x') delete map[k]; else map[k] = cur; home(); paint(); };
    el.querySelector('svg').onclick = e => tap(e.target); el.querySelector('svg').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(e.target); } };
    el.querySelector('.tiles').onclick = e => { const b = e.target.closest('button'); if (!b) return; cur = b.dataset.t; el.querySelectorAll('.tiles button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
    el.querySelector('[data-cl]').onclick = () => { if (busy) return; for (const k in map) delete map[k]; paint(); home(); say(el, '', 'Fresh floor', 'Indi always starts on green.'); };
    el.querySelector('[data-go]').onclick = async () => {
      if (busy) return; busy = true; home(); let c = 0, r = 3, d = 0, ms = 420, turns = 0, read = 0; say(el, '', 'Rolling', 'Read the colours out loud as it goes.');
      for (let n = 0; n < 40; n++) {
        const h = ((d % 4) + 4) % 4, nc = c + [1, 0, -1, 0][h], nr = r + [0, 1, 0, -1][h], [x0, y0] = ctr(c, r), [x1, y1] = ctr(nc, nr);
        await A.run(ms, q => at(bot, x0 + (x1 - x0) * q, y0 + (y1 - y0) * q, d * 90)); c = nc; r = nr; const k = c + ',' + r;
        if (c < 0 || r < 0 || c >= W || r >= H) { busy = false; return say(el, 'no', 'Indi left the room', 'No tile told it to turn or stop in time. Which square needs one?'); }
        if (water.includes(k)) { busy = false; return say(el, 'no', 'Into the pond', read ? 'Find the last tile Indi crossed. Change that one, or add a tile after it.' : 'Green only says go, so Indi kept rolling straight. Lay a tile before the pond that tells it to turn.'); }
        const t = map[k]; if (t) read++;
        if (t === 'p' || t === 'b') { const s = d; d += t === 'b' ? 1 : -1; turns++; await A.run(320, q => at(bot, x1, y1, (s + (d - s) * io(q)) * 90)); }
        if (t === 'y') ms = 800;
        if (t === 'r' || t === 'v') { if (t === 'v') await A.run(900, q => at(bot, x1, y1, d * 90 + 720 * eo(q))); busy = false; return goal.includes(k) ? (t === 'v' ? say(el, 'ok', 'Special delivery!', `${turns} turns and a party. Cover Indi and see if a friend can read your road.`) : say(el, 'ok', 'Home safe', 'It stopped in the right place. Try purple if you want a party.')) : say(el, 'no', 'Stopped too soon', 'The tile worked, but it is in the wrong spot. The house is top right.'); }
      }
      busy = false; say(el, 'no', 'Going in circles', 'Indi will do this forever. It needs a tile that tells it to stop.');
    };
    return () => A.stop();
  } },

/* ---------------- Year 2: colour codes ---------------- */
{ title: 'Tell Ari which way to turn', lead: 'There are two corners. Put a colour code before each one, or leave it blank and see what Ari does.', word: 'That is a choice.', means: 'With no code, Ari picks a way at random. With a code, you write the rule and Ari follows it every time.',
  mount(el) {
    const A = animator(), R = '#EC2027', G = '#49B749', B = '#1183C6', K = '#17131A', codes = { L: ['Turn left', [G, K, R]], S: ['Go straight', [B, K, R]], T: ['Turn right', [B, R, G]] }, slot = [null, null]; let cur = 0, busy = false; const log = [];
    const y = 225, J = [230, 450], ends = { c: [230, 375, 'Cafe', '#A35333'], p: [230, 75, 'Pool', '#2F60C7'], k: [450, 75, 'Park', '#6E9D60'], l: [450, 375, 'Library', '#4F2759'], s: [605, 225, 'Shops', '#DC3859'] };
    const sw = a => `<span class="sw">${a.map(c => `<i style="background:${c}"></i>`).join('')}</span>`;
    el.style.setProperty('--floor', '#FFE9ED');
    el.innerHTML = shell('Get Ari to the library.', 'Tap a corner to choose it, then pick its code.', `<svg viewBox="0 0 680 450" role="group" aria-label="A map with two corners. Ari starts on the left. At corner 1, left is the pool and right is the cafe. At corner 2, left is the park, right is the library and straight on is the shops."><rect x="18" y="18" width="644" height="414" rx="6" fill="#fff"/><path d="M50 ${y}H575M230 108V342M450 108V342" stroke="${K}" stroke-width="13" fill="none"/>${Object.values(ends).map(e => `<g transform="translate(${e[0]} ${e[1]})"><rect x="-52" y="-25" width="104" height="50" rx="8" fill="${e[3]}"/><text text-anchor="middle" y="7" fill="#fff" font-size="20" font-weight="900" font-family="Wes Display,Segoe UI,sans-serif">${e[2]}</text></g>`).join('')}${J.map((x, i) => `<g class="s" data-i="${i}" tabindex="0" role="button" style="cursor:pointer"><rect x="${x - 112}" y="${y - 46}" width="84" height="92" rx="10" fill="#fff0"/><circle cx="${x - 70}" cy="${y - 50}" r="17" class="n" fill="#4F2759"/><text x="${x - 70}" y="${y - 43}" text-anchor="middle" fill="#fff" font-size="20" font-weight="900" font-family="Wes Display,Segoe UI,sans-serif">${i + 1}</text><g class="c"></g></g>`).join('')}<g class="b">${TOP.ari}</g></svg>`,
      `<div class="codes" role="group" aria-label="Codes">${Object.entries(codes).map(([k, c]) => `<button type="button" data-c="${k}">${sw(c[1])}${c[0]}</button>`).join('')}<button type="button" data-c="">No code, let Ari guess</button></div><button type="button" class="btn" data-go style="align-self:flex-start">Send Ari ${ic('go')}</button>`);
    const bot = el.querySelector('.b'), ss = [...el.querySelectorAll('.s')]; at(bot, 70, y);
    const paint = () => { ss.forEach((g, i) => { const x = J[i] - 70; g.querySelector('.c').innerHTML = slot[i] ? codes[slot[i]][1].map((c, j) => `<rect x="${x - 21 + j * 14}" y="${y - 7}" width="14" height="14" fill="${c}"/>`).join('') : `<rect x="${x - 22}" y="${y - 13}" width="44" height="26" rx="4" fill="#fff" stroke="#4F2759" stroke-width="3" stroke-dasharray="5 5"/>`; g.setAttribute('aria-pressed', i === cur); g.setAttribute('aria-label', `Corner ${i + 1}, ${slot[i] ? codes[slot[i]][0].toLowerCase() : 'no code'}`); g.querySelector('.n').setAttribute('r', i === cur ? 21 : 15); g.querySelector('.n').setAttribute('fill', i === cur ? '#4F2759' : '#8C7393'); }); el.querySelectorAll('.codes button').forEach(b => b.setAttribute('aria-pressed', (slot[cur] || '') === b.dataset.c)); };
    paint(); say(el, '', 'Try it blank first', 'Send Ari a few times with no codes and watch where it ends up.');
    const pick = g => { if (g && !busy) { cur = +g.dataset.i; paint(); } };
    el.querySelector('svg').onclick = e => pick(e.target.closest('.s')); el.querySelector('svg').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e.target.closest('.s')); } };
    el.querySelector('.codes').onclick = e => { const b = e.target.closest('button'); if (!b || busy) return; slot[cur] = b.dataset.c || null; at(bot, 70, y); const was = cur; if (slot[cur] && cur === 0 && !slot[1]) cur = 1; paint(); say(el, '', `Corner ${was + 1} is ready`, slot[was] ? `${codes[slot[was]][0]}. Now check the other corner, or send Ari.` : 'Ari will pick a way on its own.'); };
    el.querySelector('[data-go]').onclick = async () => {
      if (busy) return; busy = true; let x = 70, guess = []; at(bot, x, y); say(el, '', 'Ari is reading the line', '');
      const fwd = async (x1, y0, y1, r) => { const a = x; await A.run(Math.abs(x1 - a) * 5.2 + Math.abs(y1 - y0) * 5.2, q => at(bot, a + (x1 - a) * q, y0 + (y1 - y0) * q, r)); x = x1; };
      let end = 's';
      for (let i = 0; i < 2; i++) { await fwd(J[i], y, y, 0); let s = slot[i]; if (!s) { s = 'LST'[Math.floor(Math.random() * 3)]; guess.push(i + 1); await A.run(500, q => at(bot, x, y, Math.sin(q * Math.PI * 4) * 24)); } if (s !== 'S') { const r = s === 'L' ? -90 : 90; await A.run(240, q => at(bot, x, y, r * io(q))); await fwd(x, y, s === 'L' ? 128 : 322, r); end = i ? (s === 'L' ? 'k' : 'l') : (s === 'L' ? 'p' : 'c'); break; } }
      if (end === 's') await fwd(530, y, y, 0);
      busy = false; log.unshift(ends[end][2]); const trail = log.length > 1 ? ` Last trips: ${log.slice(0, 6).join(', ')}.` : '';
      if (guess.length) say(el, end === 'l' ? '' : 'no', end === 'l' ? 'Library, by luck' : `${ends[end][2]}. A guess.`, `No code at corner ${guess.join(' or ')}, so Ari chose for itself.${trail}`);
      else end === 'l' ? say(el, 'ok', 'Library, every time', 'Straight on, then right. Send it again and it will do exactly the same.') : say(el, 'no', `Ari went to the ${ends[end][2].toLowerCase()}`, 'It followed your codes perfectly. Which corner needs a different one?');
    };
    return () => A.stop();
  } },

/* ---------------- Year 3: repeat and if ---------------- */
{ title: 'Draw a square, then block the road', lead: 'Set the repeat and the turn, and watch the shape appear. Then put a box in the way.', word: 'That is a loop, with a condition inside.', means: 'The repeat block saves you writing the same steps again. The if block watches for the box. With the check inside the loop, Ari looks every time around.',
  mount(el) {
    const A = animator(); let n = 1, busy = false, won = false;
    el.style.setProperty('--floor', '#FBE3E8');
    el.innerHTML = shell('Make Ari draw a square.', 'Change the two numbers until the shape closes.', `<svg viewBox="0 0 640 440"><rect x="16" y="16" width="608" height="408" rx="6" fill="#fff"/><path d="${Array.from({ length: 12 }, (_, k) => `M${35 + k * 50} 16V424`).join('')}${Array.from({ length: 8 }, (_, k) => `M16 ${50 + k * 50}H624`).join('')}" stroke="#F6DCE2" stroke-width="2" fill="none"/><path d="M535 350h50v50h-50z" fill="#FBE3E8" stroke="#4F2759" stroke-width="3"/><text x="525" y="383" text-anchor="end" fill="#4F2759" font-size="24" font-weight="900" font-family="Wes Display,Segoe UI,sans-serif">5 cm</text><path class="tr" fill="none" stroke="#DC3859" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><g class="bx"></g><g class="b">${TOP.ari}</g></svg>`,
      `<div class="blk rep"><div class="row">repeat <button type="button" class="step" data-n="-1" aria-label="Fewer repeats">−</button><output>1</output><button type="button" class="step" data-n="1" aria-label="More repeats">+</button> times</div><div class="in"><div>drive forward 15 cm</div><div>turn right <select aria-label="Turn angle"><option>60</option><option selected>120</option><option>90</option></select> degrees</div><div class="iff" hidden>if something is close, stop and flash</div></div></div><div><label class="tick"><input type="checkbox" data-box>Put a box on the road</label><label class="tick"><input type="checkbox" data-if>Add an if block to check for it</label></div><button type="button" class="btn" data-go style="align-self:flex-start">Run the code ${ic('play')}</button>`);
    const bot = el.querySelector('.b'), tr = el.querySelector('.tr'), bx = el.querySelector('.bx'), sel = el.querySelector('select'), box = el.querySelector('[data-box]'), iff = el.querySelector('[data-if]'), S = 150, X0 = 235, Y0 = 300;
    const pts = () => { const t = +sel.value, p = [[X0, Y0]]; let a = -90, x = X0, y = Y0; for (let i = 0; i < n; i++) { x += S * Math.cos(a * Math.PI / 180); y += S * Math.sin(a * Math.PI / 180); p.push([x, y]); a += t; } return p; };
    const boxAt = () => { const t = -90 + +sel.value; return [X0 + 96 * Math.cos(t * Math.PI / 180), Y0 - S + 96 * Math.sin(t * Math.PI / 180)]; };
    const reset = () => { tr.setAttribute('d', ''); at(bot, X0, Y0, -90); const [x, y] = boxAt(); bx.innerHTML = box.checked ? `<g transform="translate(${x} ${y})"><rect x="-23" y="-23" width="46" height="46" rx="4" fill="#DFAB57"/><path d="M-23-5h46M0-23v18" stroke="#8A4B12" stroke-width="4"/></g>` : ''; el.querySelector('.iff').hidden = !iff.checked; el.querySelector('.blk output').textContent = n; };
    reset(); say(el, '', 'One time around', 'Run it and see what one repeat draws.');
    el.querySelector('.blk').onclick = e => { const b = e.target.closest('[data-n]'); if (!b || busy) return; n = Math.max(1, Math.min(8, n + +b.dataset.n)); reset(); };
    [sel, box, iff].forEach(x => x.onchange = () => { if (!busy) reset(); });
    el.querySelector('[data-go]').onclick = async () => {
      if (busy) return; busy = true; reset(); const t = +sel.value, p = pts(); let d = `M${X0} ${Y0}`, a = -90; const hit = box.checked && n > 1;
      [sel, box, iff].forEach(x => x.disabled = true); const done = () => { busy = false;[sel, box, iff].forEach(x => x.disabled = false); };
      for (let i = 0; i < n; i++) {
        const [x0, y0] = p[i], [x1, y1] = p[i + 1], stop = hit && i === 1, f = stop ? .4 : 1;
        await A.run(620 * f, q => { const x = x0 + (x1 - x0) * q * f, y = y0 + (y1 - y0) * q * f; at(bot, x, y, a); tr.setAttribute('d', d + `L${x} ${y}`); });
        if (stop) { await A.run(260, q => at(bot, x0 + (x1 - x0) * (f - .05 * Math.sin(q * Math.PI * 3)), y0 + (y1 - y0) * f, a)); done(); return say(el, 'no', 'Crunch', 'Ari hit the box because nothing told it to look. Add the if block and run it again.'); }
        d += `L${x1} ${y1}`; const s = a; await A.run(200, q => at(bot, x1, y1, s + t * io(q))); a += t;
        if (box.checked && iff.checked) { await A.run(700, q => bot.style.opacity = Math.floor(q * 7) % 2 ? .35 : 1); bot.style.opacity = 1; done(); return say(el, 'ok', 'Ari saw it and stopped', 'You did not tell Ari where the box was. The if block let it find out for itself.'); }
      }
      done(); const closed = n * t === 360;
      if (t === 90 && n === 4) { say(el, 'ok', 'A perfect square', won ? 'Still perfect. Now put a box on the road.' : `The long way takes eight blocks. You used ${iff.checked ? 'four' : 'three'}. Now put a box on the road.`); won = true; }
      else if (closed) say(el, '', t === 60 ? 'A hexagon!' : 'A triangle!', 'The shape closes neatly. What would you change to get a square?');
      else if (n * t > 360 && t !== 90) say(el, 'no', 'Past the start', 'Ari kept going after the shape was finished. Try fewer repeats.');
      else say(el, 'no', t === 90 ? (n < 4 ? 'The corners are right' : 'Too many laps') : 'Not a square yet', t === 90 ? (n < 4 ? `A square has four sides. You have drawn ${n}.` : 'Ari went over its own line. How many sides does a square have?') : 'Look at the corner Ari makes. Is it a square corner?');
    };
    return () => A.stop();
  } },

/* ---------------- Year 4: heading, speed, time ---------------- */
{ title: 'Roll BOLT onto the target', lead: 'Three numbers control every roll. Change one at a time and compare your results.', word: 'That is a fair test.', means: 'Change one value, measure what happens and use the result to choose the next one. Roll the same code twice and see how much the results vary.',
  mount(el) {
    const A = animator(), X0 = 70, Y0 = 385, px = 2, T = { h: 55, d: 215 }, runs = []; let busy = false; const rad = h => (h - 90) * Math.PI / 180;
    const tx = X0 + T.d * px * Math.cos(rad(T.h)), ty = Y0 + T.d * px * Math.sin(rad(T.h));
    let g = ''; for (let i = 0; i <= 6; i++) g += `<path d="M${X0 + i * 100} 20V420" stroke="#ffffff" stroke-width="2"/><text class="ax" x="${X0 + i * 100}" y="438" font-size="17" text-anchor="middle" fill="#2B4A94" font-weight="700" font-family="Segoe UI,sans-serif">${i * 50}</text>`; for (let i = 0; i < 4; i++) g += `<path d="M20 ${Y0 - i * 100}H700" stroke="#fff" stroke-width="2"/>`;
    el.style.setProperty('--floor', '#CBDAFF');
    el.innerHTML = shell('Land on the target, 215 cm away.', 'The target is at a heading of 55 degrees. 0 is straight up the page.', `<svg viewBox="0 0 720 444">${g}<g transform="translate(${tx} ${ty})"><circle r="32" fill="#fff"/><circle r="24" fill="#DC3859"/><circle r="14" fill="#fff"/><circle r="6" fill="#DC3859"/></g><g class="m"></g><path class="aim" stroke="#4F2759" stroke-width="5" stroke-dasharray="3 11" stroke-linecap="round"/><g class="b"><image href="${IMG.r4}" x="-31" y="-32" width="62" height="64"/></g></svg>`,
      `<div class="slides">${[['h', 'Heading', 0, 120, 5, 90, 'degrees'], ['s', 'Speed', 20, 120, 10, 60, ''], ['t', 'Time', .5, 4, .1, 1.5, 'seconds']].map(s => `<div class="slide"><label for="sl${s[0]}"><span>${s[1]}</span><output data-o="${s[0]}" data-u="${s[6]}"></output></label><input id="sl${s[0]}" data-s="${s[0]}" type="range" min="${s[2]}" max="${s[3]}" step="${s[4]}" value="${s[5]}"></div>`).join('')}</div><button type="button" class="btn" data-go style="align-self:flex-start">Roll ${ic('go')}</button><table class="runs"><thead><tr><th>Heading</th><th>Speed</th><th>Time</th><th>Rolled</th></tr></thead><tbody><tr><td colspan="4">Your results will appear here</td></tr></tbody></table>`);
    const bot = el.querySelector('.b'), v = k => +el.querySelector(`[data-s=${k}]`).value, aim = el.querySelector('.aim'), ms = el.querySelector('.m');
    const paint = () => { el.querySelectorAll('[data-o]').forEach(o => { const k = o.dataset.o; o.textContent = (k === 't' ? v(k).toFixed(1) : v(k)) + (o.dataset.u ? ' ' + o.dataset.u : ''); }); if (!busy) { at(bot, X0, Y0); const a = rad(v('h')); aim.setAttribute('d', `M${X0 + 42 * Math.cos(a)} ${Y0 + 42 * Math.sin(a)}L${X0 + 110 * Math.cos(a)} ${Y0 + 110 * Math.sin(a)}`); } };
    paint(); el.oninput = paint; say(el, '', 'Start with the heading', 'Point BOLT at the target first. Then work on how far it goes.');
    el.querySelector('[data-go]').onclick = async () => {
      if (busy) return; busy = true; const h = v('h'), s = v('s'), t = v('t'), wob = 1 + (Math.random() - .5) * .07, dist = s * t * .92 * wob, a = rad(h), ex = X0 + dist * px * Math.cos(a), ey = Y0 + dist * px * Math.sin(a);
      aim.setAttribute('d', ''); await A.run(350 + t * 480, q => { const e = 1 - Math.pow(1 - q, 1.9); at(bot, X0 + (ex - X0) * e, Y0 + (ey - Y0) * e, Math.sin(q * 26) * 7 * (1 - q)); });
      ms.innerHTML += `<circle cx="${ex}" cy="${ey}" r="6" fill="#4F2759" opacity=".7"/>`; const same = runs.filter(r => r.h === h && r.s === s && r.t === t); runs.unshift({ h, s, t, d: Math.round(dist) });
      el.querySelector('tbody').innerHTML = runs.slice(0, 4).map(r => `<tr><td>${r.h}</td><td>${r.s}</td><td>${r.t.toFixed(1)}</td><td>${r.d} cm</td></tr>`).join('');
      const miss = Math.hypot(ex - tx, ey - ty) / px; busy = false;
      if (miss < 16) /* the edge of the target */ say(el, 'ok', 'On target', same.length ? `Same code, ${runs[0].d} cm this time and ${same[0].d} cm last time. This is why we run it more than once.` : `${runs[0].d} cm. Now roll exactly the same code again. Will it land in the same spot?`);
      else if (Math.abs(h - T.h) >= 5) say(el, 'no', 'Wrong direction', h > T.h ? 'BOLT went too far to the right. Try a smaller heading.' : 'BOLT went too far to the left. Try a bigger heading.');
      else { const gap = Math.round(T.d - dist); say(el, 'no', gap > 0 ? `${gap} cm short` : `${-gap} cm too far`, same.length ? `Last time the same code went ${same[0].d} cm. Change only the speed or only the time.` : 'Good heading. Now change only the speed, or only the time.'); }
    };
    return () => A.stop();
  } },

/* ---------------- Year 5: train it ---------------- */
{ title: 'Train a monster spotter', lead: 'Grumpy monsters have spikes. Friendly ones are round. Somebody trained this model in a hurry, so test it first.', word: 'That is training data.', means: 'The model works out which patterns matter from the examples you choose. When it is wrong, go and look at what it was shown.',
  mount(el) {
    // s = spiky 0..1, c = coral 0..1. A nearest average model, which is simple enough to see through.
    const pool = [[0, 0], [.05, .08], [.08, 0], [0, 1], [.08, .95], [1, 1], [.92, .94], [1, .9], [1, 0], [.94, .06]], lab = [0, 0, 0, null, null, 1, 1, 1, null, null], test = [[.04, 1], [.96, .03], [.02, .03], [.98, .97], [.1, .9], [.9, .1]];
    const mon = ([s, c], k = 0) => { const col = c > .5 ? '#FF7F6B' : '#35B3A4', n = 11, R = 27; let d = ''; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, r = s > .5 ? (i % 2 ? R - 7 : R + 5) : R; d += (i ? 'L' : 'M') + (32 + r * Math.cos(a)).toFixed(1) + ' ' + (33 + r * Math.sin(a)).toFixed(1); } return `<svg viewBox="0 0 64 66" aria-hidden="true">${s > .5 ? `<path d="${d}Z" fill="${col}" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>` : `<circle cx="32" cy="33" r="27" fill="${col}"/>`}<circle cx="23" cy="28" r="6.5" fill="#fff"/><circle cx="41" cy="28" r="6.5" fill="#fff"/><circle cx="${24 + k % 2}" cy="29" r="3" fill="#17131A"/><circle cx="${42 - k % 2}" cy="29" r="3" fill="#17131A"/><path d="${s > .5 ? 'M22 47q10 -8 20 0' : 'M22 42q10 8 20 0'}" stroke="#17131A" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`; };
    const nm = ['Friendly', 'Grumpy'];
    el.style.setProperty('--floor', '#E1F1E4');
    el.innerHTML = shell('Make the model get all six right.', 'This model only looks at shape and colour. Tap a monster to change its label: friendly, grumpy or not used.', `<p class="lab">Examples you are teaching it with</p><div class="mons"></div><p class="lab">New monsters it has never seen</p><div class="testr" style="padding-top:14px"></div>`, `<button type="button" class="btn" data-go style="align-self:flex-start">Train and test ${ic('play')}</button><button type="button" class="btn line" data-rs style="align-self:flex-start">Back to the rushed version</button>`);
    const mg = el.querySelector('.mons'), tg = el.querySelector('.testr'); let tries = 0;
    const name = p => `${p[0] > .5 ? 'spiky' : 'round'} ${p[1] > .5 ? 'coral' : 'teal'}`;
    const paint = () => { mg.innerHTML = pool.map((p, i) => `<button type="button" data-i="${i}" data-l="${lab[i] ?? ''}" aria-label="A ${name(p)} monster, ${lab[i] === null ? 'not used' : nm[lab[i]]}">${mon(p, i)}${lab[i] === null ? 'Not used' : nm[lab[i]]}</button>`).join(''); };
    const blank = () => tg.innerHTML = test.map((p, i) => `<div>${mon(p, i + 1)}<span class="sr">A ${name(p)} monster, not tested yet</span><span aria-hidden="true">?</span></div>`).join('');
    paint(); blank(); say(el, '', 'Test it as it is', 'Press the button and look closely at what it gets wrong.');
    mg.onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; lab[i] = lab[i] === null ? 0 : lab[i] === 0 ? 1 : null; paint(); mg.children[i].focus({ preventScroll: true }); blank(); };
    el.querySelector('[data-rs]').onclick = () => { [0, 0, 0, null, null, 1, 1, 1, null, null].forEach((v, i) => lab[i] = v); paint(); blank(); say(el, '', 'The rushed version', 'Only teal friendly ones and coral grumpy ones.'); };
    el.querySelector('[data-go]').onclick = () => {
      const mean = k => { const q = pool.filter((_, i) => lab[i] === k); return q.length ? [0, 1].map(j => q.reduce((a, p) => a + p[j], 0) / q.length) : null; }, f = mean(0), g = mean(1);
      if (!f || !g) return say(el, 'no', 'It needs both kinds', 'Give it at least one friendly and one grumpy monster.');
      tries++; const D = (p, m) => Math.hypot(p[0] - m[0], (p[1] - m[1]) * 1.25); let ok = 0; const wrong = pool.some((q, i) => lab[i] !== null && lab[i] !== (q[0] > .5 ? 1 : 0));
      tg.innerHTML = test.map((p, i) => { const a = D(p, f), b = D(p, g), guess = a <= b ? 0 : 1, truth = p[0] > .5 ? 1 : 0, sure = Math.round(50 + 50 * Math.abs(a - b) / (a + b + .001)); if (guess === truth) ok++; return `<div class="${guess === truth ? 'y' : 'x'}">${mon(p, i + 1)}<span class="sr">A ${name(p)} monster. The model says </span><span>${nm[guess]}<br>${sure}% sure<br>${guess === truth ? 'Right' : 'Wrong'}</span></div>`; }).join('');
      if (ok === 6) say(el, 'ok', 'Six out of six', 'Colour no longer gave the answer away in your examples, so the model had to use the spikes. That is why it matters which examples you choose.');
      else say(el, 'no', `${ok} out of 6`, wrong ? 'Check the labels on your examples. At least one is the wrong way around.' : 'It is judging by colour, not just spikes. Which kinds of monster did nobody show it?');
    };
    return () => {};
  } },

/* ---------------- Year 6: threshold and trials ---------------- */
{ title: 'Stop before the wall', lead: 'The brief says: stop between 5 and 10 cm from the wall, at least four times out of five. Choose your values, then prove it.', word: 'That is evidence.', means: 'One good run could be luck, so test it five times. Going slower takes longer but makes the stopping distance more consistent. Weighing up a trade-off like that is real engineering.',
  mount(el) {
    const A = animator(), cm = 9, WX = 56, FY = 318, W = 196, H = W * 710 / 1000; let busy = false, dots = [];
    el.style.setProperty('--floor', '#EFEDED');
    const gx = d => WX + d * cm; let rule = ''; for (let d = 0; d <= 60; d += 5) rule += `<path d="M${gx(d)} ${FY + 8}v${d % 10 ? 8 : 15}" stroke="#4F2759" stroke-width="3"/>${d % 10 ? '' : `<text class="ax" x="${gx(d)}" y="${FY + 43}" text-anchor="middle" font-size="17" font-weight="800" fill="#4F2759" font-family="Wes Display,Segoe UI,sans-serif">${d}</text>`}`;
    el.innerHTML = shell('Stop 5 to 10 cm from the wall.', 'The robot keeps rolling for a moment after the sensor says stop.', `<svg viewBox="0 0 720 460"><rect x="0" y="${FY}" width="720" height="8" fill="#4F2759"/><rect x="0" y="120" width="${WX}" height="${FY - 120}" fill="#983859"/><path d="M0 160h56M0 200h56M0 240h56M0 280h56M28 120v40M28 200v40M28 280v38M12 160v40M44 160v40M12 240v40M44 240v40" stroke="#fff" stroke-width="2.5" opacity=".6"/><rect x="${gx(5)}" y="${FY}" width="${5 * cm}" height="8" fill="#58C337"/><rect x="${gx(5)}" y="150" width="${5 * cm}" height="${FY - 150}" fill="#58C337" opacity=".22"/>${rule}<text class="ax" x="${gx(65)}" y="${FY + 43}" font-size="17" font-weight="800" fill="#4F2759" font-family="Wes Display,Segoe UI,sans-serif">cm</text><g class="d"></g><g class="b"><path class="beam" fill="#FFD157" opacity=".65"/><image href="${IMG.r6}" x="-4" y="${-H + 4}" width="${W}" height="${H}"/></g><text class="rd" x="690" y="66" text-anchor="end" font-size="34" font-weight="900" fill="#4F2759" font-family="Wes Display,Segoe UI,sans-serif"></text><text class="ax" x="690" y="94" text-anchor="end" font-size="17" font-weight="700" fill="#5B5548" font-family="Wes Display,Segoe UI,sans-serif">distance sensor</text></svg>`,
      `<div class="slides"><div class="slide"><label for="s6a"><span>Speed</span><output data-o="s"></output></label><input id="s6a" data-s="s" type="range" min="20" max="100" step="5" value="90"></div><div class="slide"><label for="s6b"><span>Stop when closer than</span><output data-o="t"></output></label><input id="s6b" data-s="t" type="range" min="4" max="40" step="1" value="10"></div></div><div class="row"><button type="button" class="btn" data-go="1">Run once</button><button type="button" class="btn line" data-go="5">Run five times</button></div>`);
    const bot = el.querySelector('.b'), rd = el.querySelector('.rd'), beam = el.querySelector('.beam'), dg = el.querySelector('.d'), v = k => +el.querySelector(`[data-s=${k}]`).value;
    const place = (d, b) => { at(bot, gx(d), FY); rd.textContent = Math.max(0, Math.round(d)) + ' cm'; beam.setAttribute('d', b ? `M0 -34L${-d * cm} -62V-6L0 -26Z` : ''); };
    const paint = () => { el.querySelector('[data-o=s]').textContent = v('s'); el.querySelector('[data-o=t]').textContent = v('t') + ' cm'; };
    const plot = () => dg.innerHTML = dots.map((d, i) => `<circle cx="${gx(Math.max(0, d))}" cy="${FY + 72 + (i % 5) * 15}" r="7" fill="${d >= 5 && d <= 10 ? '#2F8F45' : '#C92B2B'}" stroke="#fff" stroke-width="2"/>`).join('');
    paint(); place(48, 1); el.oninput = () => { paint(); if (!busy) { dots = []; plot(); place(48, 1); } }; say(el, '', 'Run it as it is', 'The team chose a fast speed and a limit of 10 cm. Does it meet the brief?');
    el.querySelectorAll('[data-go]').forEach(b => b.onclick = async () => {
      if (busy) return; busy = true; const lock = on => el.querySelectorAll('input').forEach(x => x.disabled = on); lock(true); const s = v('s'), t = v('t'), k = +b.dataset.go; if (k === 5 || dots.length >= 5) dots = []; plot();
      for (let i = 0; i < k; i++) { const slip = s * .17 + (Math.random() - .5) * s * .075, end = Math.round((t - slip) * 10) / 10 /* judged on the number shown */, crash = end <= 0, to = crash ? 0 : end; place(48, 1); await A.run((k > 1 ? 620 : 1150) * (70 / (s + 25)), q => place(48 + (t - 48) * q, 1)); await A.run(k > 1 ? 170 : 330, q => place(t + (to - t) * eo(q), 1)); if (crash) await A.run(180, q => at(bot, gx(0) + Math.sin(q * Math.PI) * 9, FY)); dots.push(to); plot(); await A.run(k > 1 ? 90 : 10, () => {}); }
      busy = false; lock(false); const good = dots.filter(d => d >= 5 && d <= 10).length, near = dots.some(d => d < 5), far = dots.some(d => d > 10), last = dots[dots.length - 1];
      if (dots.length >= 5) good >= 4 ? say(el, 'ok', `${good} out of 5. Brief met.`, s <= 45 ? 'Slow and steady. Could you go faster and still pass?' : 'Fast and accurate. Write those two numbers down, with the reason for each.') : say(el, 'no', `${good} out of 5. Not yet.`, near && far ? 'Some runs stopped too close and some too far away. A slower robot stops in nearly the same place every time.' : near ? 'The misses were all too close to the wall. Raise the limit or slow down, but change only one.' : 'The misses were all too far from the wall. Try a smaller limit and run five more.');
      else last === 0 ? say(el, 'no', 'It hit the wall', 'At this speed it needs more room to stop.') : last < 5 ? say(el, 'no', `${last.toFixed(1)} cm. Too close.`, 'Give it a bigger limit, or slow down.') : last > 10 ? say(el, 'no', `${last.toFixed(1)} cm. Too far.`, 'It stopped early. Try a smaller limit.') : say(el, '', `${last.toFixed(1)} cm. In the zone.`, 'One good run is not proof. Now run it five times.');
    });
    return () => A.stop();
  } },

/* ---------------- Extra: drone ---------------- */
{ title: 'Through the hoop, onto the pad', lead: 'Take-off is always the same. You choose how far up and how far forward to fly. The last block is always land.', word: 'That is a third dimension.', means: 'On the floor, a robot moves forward and turns. In the air, the drone can also move up and down, and every flight has to finish with a safe landing.',
  mount(el) {
    const A = animator(), cm = 2, FY = 400, X0 = 80, W = 130, H = W * 519 / 860, hoop = [150, 130], padX = 270; let busy = false;
    const X = d => X0 + d * cm, Y = h => FY - h * cm;
    el.style.setProperty('--floor', '#E5EDFF'); el.style.setProperty('--lie', 'end'); let rule = ''; for (let h = 50; h <= 150; h += 50) rule += `<path d="M14 ${Y(h)}h14" stroke="#4F2759" stroke-width="3"/><text class="ax" x="34" y="${Y(h) + 6}" font-size="16" font-weight="800" fill="#4F2759" font-family="Wes Display,Segoe UI,sans-serif">${h}</text>`; for (let d = 0; d <= 300; d += 50) rule += `<text class="ax" x="${X(d)}" y="${FY + 34}" text-anchor="middle" font-size="16" font-weight="800" fill="#4F2759" font-family="Wes Display,Segoe UI,sans-serif">${d}</text>`;
    el.innerHTML = shell('Fly through the hoop and land on the pad.', 'Numbers are in centimetres. The take off block lifts the drone to about 80 cm.', `<svg viewBox="0 0 720 450"><rect y="${FY}" width="720" height="50" fill="#CBDAFF"/><path d="M0 ${FY}H720" stroke="#4F2759" stroke-width="5"/>${rule}<rect x="${X0 - 45}" y="${FY - 8}" width="90" height="8" fill="#4F2759"/><rect x="${X(padX) - 48}" y="${FY - 9}" width="96" height="9" fill="#DC3859"/><path d="M${X(hoop[0])} ${Y(hoop[1]) + 46}V${FY}" stroke="#4F2759" stroke-width="5"/><path class="tr" fill="none" stroke="#4F2759" stroke-width="4" stroke-dasharray="2 11" stroke-linecap="round"/><path d="M${X(hoop[0])} ${Y(hoop[1]) - 46}a17 46 0 0 0 0 92" fill="none" stroke="#C59F40" stroke-width="9"/><g class="b"><image href="${IMG.r7}" x="${-W / 2}" y="${-H}" width="${W}" height="${H}"/></g><path d="M${X(hoop[0])} ${Y(hoop[1]) - 46}a17 46 0 0 1 0 92" fill="none" stroke="#F0C75E" stroke-width="9"/></svg>`,
      `<div class="blk rep" style="background:#4F2759"><div class="in" style="margin:0"><div>take off to about 80 cm</div><div>go up <output data-o="u"></output> cm</div><div>go forward <output data-o="f"></output> cm</div><div>land</div></div></div><div class="slides"><div class="slide"><label for="s7u"><span>Up</span></label><input id="s7u" data-s="u" type="range" min="0" max="90" step="10" value="0"></div><div class="slide"><label for="s7f"><span>Forward</span></label><input id="s7f" data-s="f" type="range" min="50" max="300" step="10" value="200"></div></div><button type="button" class="btn" data-go style="align-self:flex-start">Area clear, fly ${ic('go')}</button>`);
    const bot = el.querySelector('.b'), tr = el.querySelector('.tr'), v = k => +el.querySelector(`[data-s=${k}]`).value; let d = '';
    const put = (x, h, r = 0) => { at(bot, X(x), Y(h) - 6, r); if (d) tr.setAttribute('d', d + `L${X(x)} ${Y(h) - 24}`); };
    const paint = () => { el.querySelector('[data-o=u]').textContent = v('u'); el.querySelector('[data-o=f]').textContent = v('f'); if (!busy) { d = ''; tr.setAttribute('d', ''); put(0, 0); } };
    let told = false; const lock = on => el.querySelectorAll('input').forEach(x => x.disabled = on), end = (...m) => { busy = false; lock(false); told = true; say(el, ...m); };
    paint(); el.oninput = () => { paint(); if (told) { told = false; say(el, '', 'New flight plan', 'Check the area is clear, then fly it.'); } }; say(el, '', 'Check the area first', 'Then read the hoop\'s height on the wall. Remember you are already about 80 cm up.');
    el.querySelector('[data-go]').onclick = async () => {
      if (busy) return; busy = true; lock(true); const u = v('u'), f = v('f'), top = 80 + u; d = `M${X(0)} ${Y(0) - 24}`;
      const leg = async (x0, h0, x1, h1, ms, tilt) => { await A.run(ms, q => { const e = io(q); put(x0 + (x1 - x0) * e, h0 + (h1 - h0) * e + Math.sin(q * 9) * .9, tilt * Math.sin(q * Math.PI)); }); d += `L${X(x1)} ${Y(h1) - 24}`; };
      await leg(0, 0, 0, 80, 1000, 0); if (u) await leg(0, 80, 0, top, 260 + u * 7, 0); const thru = Math.abs(top + 12 - hoop[1]) <= 13 && f >= hoop[0] + 10;
      if (!thru && f >= hoop[0] + 10 && Math.abs(top + 12 - hoop[1]) < 34) { await leg(0, top, hoop[0] - 22, top, 1000, 7); await leg(hoop[0] - 22, top, hoop[0] - 45, 0, 700, -16); return end('no', 'Clipped the hoop', top + 12 < hoop[1] ? 'A little too low. Go up some more.' : 'A little too high. Bring it down.'); }
      await leg(0, top, f, top, 500 + f * 5.5, 7); await leg(f, top, f, 0, 300 + top * 7, 0); const pad = Math.abs(f - padX) <= 15;
      if (thru && pad) end('ok', 'Mission complete', 'Through the hoop and down on the pad. In a real lesson, the safety officer calls all clear before anyone steps forward.');
      else if (thru) end('no', 'Good height, wrong spot', f < padX ? 'Through the hoop, but it landed short of the pad.' : 'Through the hoop, but it flew past the pad.');
      else end('no', f < hoop[0] + 10 ? 'It never got through the hoop' : 'It missed the hoop', f < hoop[0] + 10 ? 'Fly further forward.' : top + 12 < hoop[1] ? 'The drone flew underneath. Add some height.' : 'The drone flew over the top. Take some height off.');
    };
    return () => A.stop();
  } }
];
