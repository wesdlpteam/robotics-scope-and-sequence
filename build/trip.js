// Home page: the same trip to the library, told the way each year would tell it. Wording is in lessons.js (TRIP).
TOP.lego = '<g><rect x="-26" y="-36" width="24" height="11" rx="5" fill="#2B281F"/><rect x="-26" y="25" width="24" height="11" rx="5" fill="#2B281F"/><rect x="-34" y="-25" width="60" height="50" rx="5" fill="#fff" stroke="#C9C4CF" stroke-width="2"/><rect x="-34" y="-8" width="60" height="16" fill="#5B2C9F"/><circle cx="-22" cy="-16" r="3.5" fill="#DAD7D1"/><circle cx="-8" cy="-16" r="3.5" fill="#DAD7D1"/><circle cx="6" cy="-16" r="3.5" fill="#DAD7D1"/><circle cx="-22" cy="16" r="3.5" fill="#DAD7D1"/><circle cx="-8" cy="16" r="3.5" fill="#DAD7D1"/><circle cx="6" cy="16" r="3.5" fill="#DAD7D1"/><rect x="24" y="-10" width="12" height="20" rx="4" fill="#2B281F"/><circle cx="33" cy="0" r="4" fill="#8FD3F4"/></g>';
TOP.spike = '<g><rect x="-20" y="-38" width="30" height="13" rx="6" fill="#4FC1DD"/><rect x="-20" y="25" width="30" height="13" rx="6" fill="#4FC1DD"/><rect x="-34" y="-25" width="58" height="50" rx="6" fill="#FFD500"/><rect x="-28" y="-19" width="40" height="38" rx="4" fill="#fff"/><g fill="#4F2759"><circle cx="-18" cy="-9" r="3"/><circle cx="-8" cy="-9" r="3"/><circle cx="2" cy="-9" r="3"/><circle cx="-18" cy="1" r="3"/><circle cx="2" cy="1" r="3"/><circle cx="-8" cy="10" r="3"/></g><rect x="22" y="-16" width="14" height="32" rx="5" fill="#2B281F"/><circle cx="32" cy="-7" r="4.5" fill="#fff"/><circle cx="32" cy="7" r="4.5" fill="#fff"/></g>';
TOP.bolt = `<image href="${IMG.r4}" x="-31" y="-32" width="62" height="64"/>`;

function trip(el) {
  const C = 104, ctr = (c, r) => [20 + c * C + C / 2, 20 + r * C + C / 2], [SX, SY] = ctr(1, 3), [JX, JY] = ctr(1, 1), [GX, GY] = ctr(3, 1), LEG = C * 2;
  const F = 'font-family="Wes Display,Segoe UI,sans-serif" font-weight="900"', tag = (x, y, t, c, w = 84) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-21" width="${w}" height="42" rx="7" fill="${c}"/><text text-anchor="middle" y="7" fill="#fff" font-size="20" ${F}>${t}</text></g>`;
  const tile = ([x, y], c) => `<rect x="${x - 40}" y="${y - 40}" width="80" height="80" rx="8" fill="#fff" stroke="#DAD7D1"/><rect x="${x - 32}" y="${y - 32}" width="64" height="64" rx="3" fill="${c}"/>`;
  // a student giving a signal. Different sizes and shirts on purpose: varied examples are the point of Year 5.
  const pose = (k, c, h = 1) => `<g transform="translate(32 60) scale(${h}) translate(-32 -60)" fill="none" stroke="#4F2759" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"><path d="M27 60V42M37 60V42"/><path d="${k === 'R' ? 'M37 27H57M27 27L18 41' : k === 'U' ? 'M38 27L48 10M26 27L16 10' : 'M38 27L46 41M26 27L18 41'}"/><rect x="24" y="23" width="16" height="21" rx="5" fill="${c}" stroke="none"/><circle cx="32" cy="12" r="7.5" fill="#4F2759" stroke="none"/></g>`;
  const eg = (...a) => `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="9" fill="#fff"/>${pose(...a)}</svg>`;
  const brick = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#983859"/><path d="${w > h ? Array.from({ length: Math.floor(w / 26) }, (_, i) => `M${x + 20 + i * 26} ${y}v${h}`).join('') : Array.from({ length: Math.floor(h / 26) }, (_, i) => `M${x} ${y + 20 + i * 26}h${w}`).join('')}" stroke="#fff" stroke-width="2" opacity=".55"/>`;
  let checks = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) checks += `<rect x="${20 + c * C + 2}" y="${20 + r * C + 2}" width="${C - 4}" height="${C - 4}" rx="9" fill="${(r + c) % 2 ? '#FFF6E6' : '#fff'}"/>`;
  let ruled = ''; for (let i = 0; i < 6; i++) ruled += `<path d="M${20 + i * C} 20V436" stroke="#fff" stroke-width="2.5"/>`; for (let i = 0; i < 5; i++) ruled += `<path d="M20 ${20 + i * C}H540" stroke="#fff" stroke-width="2.5"/>`;
  const paper = '<rect x="20" y="20" width="520" height="416" rx="8" fill="#fff"/>', chip = (n, k, c, t) => `<span class="chip" data-k="${k}" style="background:${c}" role="img" aria-label="${t}">${ic(n)}</span>`;
  // floor: what is under the robot. code: what the child writes; data-k lights up as the robot reaches that part.
  const MAPALT = 'A map seen from above. The robot starts at the bottom, drives up, turns right at the corner and drives to the library books.';
  const V = [
    { r: 'tale', f: '#FFDAB5', floor: checks, code: `<div class="strip">${chip('fwd', 0, '#24783A', 'Forward')}${chip('fwd', 1, '#24783A', 'Forward')}${chip('right', 2, '#2478C8', 'Turn right')}${chip('fwd', 3, '#24783A', 'Forward')}${chip('fwd', 4, '#24783A', 'Forward')}</div>` },
    { r: 'indi', f: '#E6E2DD', floor: tile([SX, SY], '#8CD05A') + tile([JX, JY], '#5BB7EE') + tile([GX, GY], '#BFA0EA'), code: `<div class="tt"><span data-k="0" style="--c:#8CD05A">Green<br>go</span><span data-k="1" style="--c:#5BB7EE">Blue<br>turn right</span><span data-k="2" style="--c:#BFA0EA">Purple<br>celebrate</span></div>` },
    { r: 'ari', f: '#FFE9ED', floor: `${paper}<path d="M${SX} ${SY}V74M74 ${JY}H${GX + 10}" stroke="#17131A" stroke-width="13" fill="none"/>${['#1183C6', '#EC2027', '#49B749'].map((c, i) => `<rect x="${JX - 7}" y="${JY + 84 - i * 14}" width="14" height="14" fill="${c}"/>`).join('')}${tag(JX, 50, 'Pool', '#2F60C7')}${tag(66, JY, 'Park', '#4C7A40', 76)}`, code: `<p class="rule1" data-k="0"><span class="sw"><i style="background:#1183C6"></i><i style="background:#EC2027"></i><i style="background:#49B749"></i></span>At this corner, turn right.</p>` },
    { r: 'ari', f: '#FBE3E8', floor: paper, code: `<div class="blk rep"><div class="row">repeat 2 times</div><div class="in"><div class="nest"><span>repeat 4 times</span><div class="in"><div data-k="0">drive forward 20 cm</div><div class="iff" data-k="1">if something is close, stop</div></div></div><div data-k="2">turn right 90 degrees</div></div></div>` },
    { r: 'bolt', f: '#CBDAFF', floor: ruled + `<path d="M${SX - 58} ${SY}V${JY}M${SX - 68} ${SY}h20M${SX - 68} ${JY}h20M${JX} ${JY - 58}H${GX}M${JX} ${JY - 68}v20M${GX} ${JY - 68}v20" stroke="#2B4A94" stroke-width="3" fill="none"/><text x="${SX - 70}" y="${(SY + JY) / 2 + 6}" text-anchor="end" font-size="19" fill="#2B4A94" ${F}>80 cm</text><text x="${(JX + GX) / 2}" y="${JY - 70}" text-anchor="middle" font-size="19" fill="#2B4A94" ${F}>80 cm</text>`, code: `<table class="runs"><thead><tr><th>Roll</th><th>Heading</th><th>Speed</th><th>Time</th></tr></thead><tbody><tr data-k="0"><td>1</td><td>0 degrees</td><td>40</td><td>2.2 s</td></tr><tr data-k="1"><td>2</td><td>90 degrees</td><td>40</td><td>2.2 s</td></tr></tbody></table>` },
    { r: 'lego', f: '#E1F1E4', alt: ' At the corner a student holds one arm out, and the robot is 94% sure that means turn.', floor: `${paper}<g transform="translate(${JX - 42} 34) scale(1.32)">${pose('R', '#DC3859')}</g>`, code: `<div class="egs"><div data-k="0"><b>Turn</b><em class="sr">Three drawings of students, each with one arm held out to the side.</em><span>${eg('R', '#DC3859')}${eg('R', '#2F60C7', .84)}${eg('R', '#C59F40', .94)}</span></div><div><b>Do not turn</b><em class="sr">Three drawings of students. Two have their arms down and one has both arms up.</em><span>${eg('D', '#2F60C7')}${eg('U', '#6E9D60', .9)}${eg('D', '#DC3859', .82)}</span></div></div>` },
    { r: 'spike', f: '#EFEDED', floor: `${paper}${brick(JX - 62, 98, 124, 20)}`, code: `<div class="blk rep plain"><div class="in"><div data-k="0">drive until closer than 10 cm</div><div data-k="1">turn right 90 degrees</div><div data-k="2">drive until closer than 10 cm</div></div></div><p class="ten"><span>${Array.from({ length: 10 }, (_, i) => `<i class="${i === 6 ? 'n' : ''}"></i>`).join('')}</span>Example of a good result: 9 out of 10 runs on target</p>` }
  ];
  el.innerHTML = `<div class="tabs7" role="group" aria-label="Choose a year">${YEARS.map((y, i) => `<button type="button" data-y="${i}" style="${vars(y)}" aria-label="${y.label}">${y.short}</button>`).join('')}</div>
    <div class="tp"><div class="map"><svg viewBox="0 0 560 456" role="img"><g class="fl"></g>${ART.puddle(...ctr(2, 2))}${ART.tree(...ctr(4, 3))}${ART.books(...ctr(4, 1))}<path class="tr" fill="none" stroke="#DC3859" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g class="ov"></g><g class="b"></g></svg></div>
    <div class="tw"><div aria-live="polite"><h3></h3><p class="tx"></p></div><div class="sheet"></div><div class="acts"><button type="button" class="btn" data-nx></button><button type="button" class="btn line" data-re>Watch it again</button></div></div></div>`;
  const q = s => $(s, el), bot = q('.b'), ov = q('.ov'), tr = q('.tr'), sheet = q('.sheet'); let cur = 0, A = null;
  const scan = q => { if (cur === 3) lit((io(q) * 4) % 1 < .7 ? 0 : 1); }; // Year 3 checks for obstacles at the end of each 20 cm, by distance and not by time
  const lit = k => $$('[data-k]', sheet).forEach(x => x.classList.toggle('now', +x.dataset.k === k));
  const PI = Math.PI;
  async function drive(i) {
    if (A) A.stop(); const a = A = animator(); bot.style.opacity = 1; tr.setAttribute('d', ''); ov.innerHTML = ''; lit(-1); at(bot, SX, SY, -90);
    const line = i === 3, seen = (x, y) => { if (line) tr.setAttribute('d', y >= JY && x === SX ? `M${SX} ${SY}V${y}` : `M${SX} ${SY}V${JY}H${x}`); };
    const beam = (x, y, up) => { if (i !== 6) return; const len = up ? y - 118 - 34 : GX + 78 - x - 34; ov.innerHTML = len > 4 ? (up ? `<path d="M${x - 7} ${y - 34}L${x - 26} ${y - 34 - len}H${x + 26}L${x + 7} ${y - 34}Z" fill="#FFD157" opacity=".7"/>` : `<path d="M${x + 34} ${y - 7}L${x + 34 + len} ${y - 26}V${y + 26}L${x + 34} ${y + 7}Z" fill="#FFD157" opacity=".7"/>`) : ''; };
    const wob = q => i === 4 ? Math.sin(q * 20) * 4 * (1 - q) : 0, ease = i === 4 ? q => 1 - Math.pow(1 - q, 1.8) : io;
    const up = (y0, y1, ms) => a.run(ms, q => { scan(q); const y = y0 + (y1 - y0) * ease(q); at(bot, SX + wob(q), y, i === 4 ? 0 : -90); seen(SX, y); beam(SX, y, 1); });
    const across = (x0, x1, ms) => a.run(ms, q => { const x = x0 + (x1 - x0) * ease(q); at(bot, x, JY + wob(q), 0); seen(x, JY); beam(x, JY, 0); });
    const turn = () => { ov.innerHTML = ''; return a.run(i === 4 ? 350 : 380, q => at(bot, JX, JY, i === 4 ? 0 : -90 + 90 * io(q))); };
    await a.run(450, () => {});
    if (i === 0) { lit(0); await up(SY, SY - C, 560); lit(1); await up(SY - C, JY, 560); lit(2); await turn(); lit(3); await across(JX, JX + C, 560); lit(4); await across(JX + C, GX, 560); }
    else {
      if (i !== 2 && i !== 5) lit(0); await up(SY, JY, i === 3 || i === 4 ? 2200 : 1300); // Year 4's code says 2.2 seconds a roll
      if (i === 2) { lit(0); await a.run(350, () => {}); } if (i === 1 || i === 6) lit(1); if (i === 3) lit(2);
      if (i === 5) { lit(0); ov.innerHTML = `<g transform="translate(${JX + 146} 72)"><path d="M-78 -2l-14 8 14 8z" fill="#4F2759"/><rect x="-78" y="-27" width="172" height="54" rx="9" fill="#4F2759"/><text x="8" y="7" text-anchor="middle" fill="#fff" font-size="20" ${F}>Turn, 94% sure</text></g>`; const keep = ov.innerHTML; await a.run(900, () => {}); await a.run(380, q => at(bot, JX, JY, -90 + 90 * io(q))); ov.innerHTML = keep; }
      else await turn();
      if (i === 3) lit(0); if (i === 4) lit(1); if (i === 6) lit(2);
      await a.run(i === 3 || i === 4 ? 2200 : 1300, q => { scan(q); const x = JX + LEG * ease(q); at(bot, x, JY + wob(q), 0); seen(x, JY); beam(x, JY, 0); });
      if (i === 3) { lit(2); await a.run(380, q => at(bot, GX, GY, 90 * io(q))); }
      if (i === 1) { lit(2); await a.run(900, q => at(bot, GX, GY, 720 * eo(q))); }
    }
    lit(-1);
  }
  function pick(i, go) {
    cur = i; const y = YEARS[i], v = V[i], n = YEARS[i + 1];
    el.style.cssText = vars(y); el.classList.toggle('on-dark', !y.light);
    $$('.tabs7 button', el).forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    q('h3').textContent = TRIP[i].h; q('.tw .tx').textContent = TRIP[i].p; q('.map').style.background = v.f; q('.map svg').setAttribute('aria-label', MAPALT + (v.alt || '')); q('.fl').innerHTML = v.floor; bot.innerHTML = TOP[v.r]; sheet.innerHTML = v.code;
    q('[data-nx]').innerHTML = n ? `Now try ${n.label} ${ic('go')}` : `Back to Prep ${ic('go')}`;
    if (go) drive(i); else at(bot, SX, SY, i === 4 ? 0 : -90);
  }
  el.onclick = e => { io2.disconnect(); const b = e.target.closest('[data-y]'); if (b) pick(+b.dataset.y, 1); else if (e.target.closest('[data-nx]')) pick((cur + 1) % 7, 1); else if (e.target.closest('[data-re]')) drive(cur); };
  pick(0);
  const io2 = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io2.disconnect(); drive(cur); } }, { threshold: .5 }); io2.observe(q('.map'));
  return () => { io2.disconnect(); if (A) A.stop(); };
}
