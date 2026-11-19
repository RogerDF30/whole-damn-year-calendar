(() => {
  const BUY_URL = 'https://pages.razorpay.com/stores/st_Tyob2V3r5YI2aa';
  const YEAR = 2027;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  $$('[data-buy]').forEach(a => { a.href = BUY_URL; a.target = '_blank'; a.rel = 'noopener'; });

  /* ---------- the calendar, drawn as SVG ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const svg = $('#cal');
  const el = (name, attrs = {}, parent = svg, text) => {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    parent.appendChild(e);
    return e;
  };
  const W = 1240, H = 930;
  const G = { x: 96, y: 100, cw: (1210 - 96) / 31, rh: 62, hh: 11 };
  const cell = (m, d) => ({
    x: G.x + (d - 1) * G.cw, y: G.y + m * G.rh,
    cx: G.x + (d - 0.5) * G.cw, cy: G.y + m * G.rh + G.hh + (G.rh - G.hh) / 2,
  });
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const WINE = '#7B2439', RULE = '#CDB0B4';

  el('rect', { x: 6, y: 10, width: W, height: H, fill: 'rgba(60,20,20,.16)', rx: 3 });
  el('rect', { x: 0, y: 0, width: W, height: H, fill: '#FDFBF9', rx: 3 });
  el('text', { x: 30, y: 62, 'font-size': 44, 'font-weight': 800, fill: WINE, 'letter-spacing': -1 }, svg, 'the whole d@mn year calendar');
  el('image', { href: 'assets/logo.webp', x: 1010, y: 20, width: 200, height: 49.3 });
  el('line', { x1: 30, y1: 84, x2: 1210, y2: 84, stroke: RULE, 'stroke-width': 1 });

  const grid = el('g');
  for (let m = 0; m < 12; m++) {
    const y = G.y + m * G.rh;
    const dim = new Date(YEAR, m + 1, 0).getDate();
    el('rect', { x: 30, y, width: 66, height: G.rh, fill: '#F8F2EE', stroke: RULE, 'stroke-width': .6 }, grid);
    el('text', { x: 63, y: y + G.rh / 2 + 8, 'font-size': 22, 'font-weight': 800, fill: WINE, 'text-anchor': 'middle' }, grid, MONTHS[m]);
    for (let d = 1; d <= 31; d++) {
      const c = cell(m, d);
      if (d > dim) { el('rect', { x: c.x, y, width: G.cw, height: G.rh, fill: '#FDFBF9', stroke: RULE, 'stroke-width': .6 }, grid); continue; }
      const dow = new Date(YEAR, m, d).getDay();
      const we = dow === 0 || dow === 6;
      el('rect', { x: c.x, y, width: G.cw, height: G.rh, fill: we ? '#F6DDD3' : '#FFFEFD', stroke: RULE, 'stroke-width': .6 }, grid);
      el('text', { x: c.x + 2.5, y: y + 8, 'font-size': 6, 'font-weight': 600, fill: '#6b4a4f' }, grid, d);
      el('text', { x: c.x + G.cw - 2.5, y: y + 8, 'font-size': 5.5, fill: '#8a6b6f', 'text-anchor': 'end' }, grid, DAYS[dow]);
    }
    el('line', { x1: G.x, y1: y + G.hh, x2: 1210, y2: y + G.hh, stroke: RULE, 'stroke-width': .5 }, grid);
  }
  el('text', { x: 30, y: 866, 'font-size': 10, 'font-weight': 800, fill: WINE, 'letter-spacing': .4 }, svg, 'KEY GOALS & IMPORTANT DATES 2027');
  [886, 908].forEach(y => el('line', { x1: 30, y1: y, x2: 1210, y2: y, stroke: RULE, 'stroke-width': .8, 'stroke-dasharray': '3 3' }));

  /* ---------- annotation helpers (each belongs to a scene) ---------- */
  const layer = el('g');
  const tag = (e, cls, s, d, t) => {
    e.setAttribute('class', 'ann ' + cls); e.dataset.s = s;
    e.style.setProperty('--d', d + 'ms'); if (t) e.style.setProperty('--t', t + 'ms');
    return e;
  };
  const draw = (d, s, delay, t, cls = '') => tag(el('path', { d, pathLength: 1 }, layer), 'draw ' + cls, s, delay, t);
  const write = (str, x, y, s, delay, size = 22, anchor = 'middle', rot = 0, parent = layer) => {
    const t = el('text', { x, y, 'font-size': size, 'text-anchor': anchor, transform: `rotate(${rot} ${x} ${y})` }, parent);
    tag(t, 'write hand', s, delay);
    [...str].forEach((ch, i) => { el('tspan', {}, t, ch).style.transitionDelay = (delay + i * 45) + 'ms'; });
    return t;
  };
  const sticker = (emoji, x, y, s, delay, size = 22) =>
    tag(el('text', { x, y, 'font-size': size, 'text-anchor': 'middle' }, layer, emoji), 'pop', s, delay);
  const sticky = (x, y, color, lines, s, delay, rot = -4, size = 50) => {
    const outer = el('g', { transform: `translate(${x} ${y}) rotate(${rot})` }, layer);
    const g = tag(el('g', {}, outer), 'slap', s, delay);
    el('rect', { x: 2, y: 4, width: size, height: size, fill: 'rgba(0,0,0,.18)' }, g);
    el('rect', { x: 0, y: 0, width: size, height: size, fill: color }, g);
    const fs = size * .26, y0 = size / 2 - (lines.length - 1) * fs * .5 + fs * .3;
    lines.forEach((l, i) => el('text', { x: size / 2, y: y0 + i * fs, 'font-size': fs, 'text-anchor': 'middle', class: 'hand' }, g, l));
  };
  const arrow = (m, d1, d2, s, delay, label, dy = 10) => {
    const a = cell(m, d1), b = cell(m, d2), y = a.cy + dy, x1 = a.x + 5, x2 = b.x + G.cw - 5;
    draw(`M${x1} ${y} C${x1 + 50} ${y - 4},${x2 - 50} ${y + 4},${x2} ${y}`, s, delay, 800);
    draw(`M${x1 + 8} ${y - 5.5}L${x1} ${y}L${x1 + 8} ${y + 5.5}`, s, delay + 750, 200);
    draw(`M${x2 - 8} ${y - 5.5}L${x2} ${y}L${x2 - 8} ${y + 5.5}`, s, delay + 850, 200);
    write(label, (x1 + x2) / 2, y - 9, s, delay + 950, 24, 'middle', -2);
  };
  const circle = (cx, cy, rx, ry, s, delay) =>
    draw(`M${cx - rx} ${cy + 2}C${cx - rx} ${cy - ry * 1.35},${cx + rx} ${cy - ry * 1.35},${cx + rx} ${cy}C${cx + rx} ${cy + ry * 1.35},${cx - rx} ${cy + ry * 1.4},${cx - rx - 2} ${cy - 5}`, s, delay, 600);
  const pink = '#FF9FB6', yellow = '#FFE169';

  // 0 — block out a trip
  sticker('✈️', cell(2, 17).cx, cell(2, 17).cy + 12, 0, 700, 20);
  arrow(2, 19, 27, 0, 1100, 'Trip to Bali');

  // 1 — circle the small stuff
  { const c = cell(1, 11); circle(c.cx, c.cy, 15, 19, 1, 900); write('Haircut', c.x + G.cw + 8, c.cy + 6, 1, 1500, 19, 'start', -3); }
  { const c = cell(2, 10); circle(c.cx, c.cy, 15, 19, 1, 2300); write('Dentist', c.x + G.cw + 8, c.cy + 6, 1, 2900, 19, 'start', 2); }

  // 2 — sticky notes
  sticky(cell(0, 2).x + 6, G.y + 8, pink, ['Set', 'goals!'], 2, 900, -5);
  sticky(cell(2, 5).x + 4, G.y + 2 * G.rh + 7, yellow, ['Book', 'flights'], 2, 1700, 4);
  sticky(cell(4, 3).x + 8, G.y + 4 * G.rh + 8, yellow, ['Renew', 'passport'], 2, 2500, -3);

  // 3 — cross off the days
  for (let d = 1; d <= 9; d++) {
    const c = cell(3, d), p = 9, t = c.y + G.hh + 7, b = c.y + G.rh - 7, t0 = 800 + (d - 1) * 300;
    draw(`M${c.x + p} ${t}L${c.x + G.cw - p} ${b}`, 3, t0, 140, 'red');
    draw(`M${c.x + G.cw - p} ${t}L${c.x + p} ${b}`, 3, t0 + 130, 140, 'red');
  }
  sticker('🔥', cell(3, 10).cx, cell(3, 10).cy + 9, 3, 3600, 22);

  // 4 — the big days
  { const x = G.x + 15 * G.cw, y = cell(4, 15).cy + 2;
    write('Wedding!', x, y + 8, 4, 800, 26, 'middle', -4);
    circle(x, y, 50, 19, 4, 1400);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + .3, r1x = 58, r1y = 27, r2x = 68, r2y = 36;
      draw(`M${x + Math.cos(a) * r1x} ${y + Math.sin(a) * r1y}L${x + Math.cos(a) * r2x} ${y + Math.sin(a) * r2y}`, 4, 2000 + i * 70, 120);
    }
    sticker('🥂', cell(4, 19).cx + 6, y + 10, 4, 2900, 24);
  }

  // 5 — goals strip
  write('Run a 10K  ·  Save for Bali  ·  Read 12 books', 34, 883, 5, 900, 18, 'start');
  write("Mum's 60th, 14 Aug  ·  Lease renewal, Oct", 34, 905, 5, 3000, 18, 'start');

  // 6 — the rest of the year fills in
  arrow(6, 21, 28, 6, 1200, 'Holiday');
  sticker('🌴', cell(6, 30).cx, cell(6, 30).cy + 10, 6, 2300, 22);
  sticky(cell(7, 4).x + 4, G.y + 7 * G.rh + 7, yellow, ['Anniversary', 'trip?'], 6, 1500, 5);
  arrow(9, 8, 11, 6, 1900, 'Long weekend');
  sticker('⛰️', cell(10, 3).cx, cell(10, 3).cy + 9, 6, 2600, 22);
  { const c = cell(8, 16); circle(c.cx, c.cy, 15, 19, 6, 2200); write('Haircut', c.x + G.cw + 8, c.cy + 6, 6, 2700, 19, 'start', -3); }
  sticky(cell(11, 19).x + 6, G.y + 11 * G.rh + 6, pink, ['Year', 'review'], 6, 3000, -4);
  sticker('🎂', cell(7, 14).cx, cell(7, 14).cy + 9, 6, 2900, 20);

  /* ---------- scenes ---------- */
  const row = (m, f = .5) => G.y + (m + f) * G.rh;
  const SCENES = [
    { chip: 'Block trips', title: 'Block out the trip', text: "Draw one line across the days you're away. You see the gap before you double-book it.", view: [cell(2, 16).x - 6, row(2) - 150, 12 * G.cw + 12, 300], dur: 4600 },
    { chip: 'Circle dates', title: 'Circle the small stuff', text: 'Haircut, dentist, rent. One quick circle and it stops living in your head.', view: [cell(1, 8).x - 8, row(1, 1) - 150, 9 * G.cw + 16, 300], dur: 5200 },
    { chip: 'Stick notes', title: 'Stick on the maybes', text: 'Not fixed yet? Put it on a sticky note and move it when the plan changes.', view: [22, 78, 400, 310], dur: 4800 },
    { chip: 'Track streaks', title: 'Cross off the days', text: 'One X a day. A streak you can see from across the room is hard to break.', view: [22, row(3) - 160, 440, 320], dur: 5400 },
    { chip: 'Mark big days', title: 'Make the big days loud', text: 'Weddings, launches, exams. Give them a burst and the whole year points at them.', view: [G.x + 15 * G.cw - 200, row(4) - 150, 400, 300], dur: 4800 },
    { chip: 'Write goals', title: 'Write down what matters', text: 'A strip along the bottom holds your key goals and important dates.', view: [18, 700, 400, 300], dur: 6200 },
    { chip: 'See it all', title: 'Then step back', text: 'All 365 days. One wall. No flipping pages.', view: [-40, -40, 1320, 1010], dur: 6500 },
  ];
  const FULL = SCENES[6].view;
  const anns = $$('.ann', svg);
  const chipsEl = $('#chips'), stage = $('#stage'), how = $('#how');
  const capBox = $('#caption'), capTitle = $('#capTitle'), capText = $('#capText'), stepEl = $('#step');

  const chips = SCENES.map((s, i) => {
    const b = document.createElement('button');
    b.className = 'chip'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', 'false');
    b.innerHTML = `<em>${i + 1}</em>${s.chip}`;
    b.addEventListener('click', () => { userPaused = false; go(i); });
    chipsEl.appendChild(b);
    return b;
  });

  // camera: tween the viewBox so the vector art stays sharp at every zoom
  let vb = FULL.slice(), camRaf;
  const setVB = v => svg.setAttribute('viewBox', v.map(n => n.toFixed(2)).join(' '));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function camera(to, ms = 1100) {
    cancelAnimationFrame(camRaf);
    if (reduced || ms === 0) { vb = to.slice(); setVB(vb); return; }
    const from = vb.slice(), t0 = performance.now();
    const tick = now => {
      const k = Math.min(1, (now - t0) / ms), e = ease(k);
      vb = from.map((f, i) => f + (to[i] - f) * e);
      setVB(vb);
      if (k < 1) camRaf = requestAnimationFrame(tick);
    };
    camRaf = requestAnimationFrame(tick);
  }

  let cur = -1, timer, inView = false, userPaused = false;
  function go(i) {
    clearTimeout(timer);
    const s = SCENES[i];
    // earlier scenes stay on the wall, later ones are wiped, without replaying
    svg.classList.add('instant');
    anns.forEach(a => a.classList.toggle('on', +a.dataset.s < i));
    svg.getBoundingClientRect();
    svg.classList.remove('instant');
    anns.forEach(a => { if (+a.dataset.s === i) a.classList.add('on'); });

    camera(s.view, cur === -1 ? 0 : 1100);
    cur = i;
    chips.forEach((c, k) => { c.setAttribute('aria-selected', k === i); c.classList.remove('run'); });
    const chip = chips[i];
    chip.style.setProperty('--dur', s.dur + 'ms');
    void chip.offsetWidth; chip.classList.add('run');
    chipsEl.scrollTo({ left: chip.offsetLeft - (chipsEl.clientWidth - chip.offsetWidth) / 2, behavior: 'smooth' });
    capTitle.textContent = s.title; capText.textContent = s.text; stepEl.textContent = `${i + 1} / ${SCENES.length}`;
    capBox.classList.remove('swap'); void capBox.offsetWidth; capBox.classList.add('swap');
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    const playing = inView && !userPaused && !reduced;
    how.classList.toggle('paused', !playing);
    $('#playpause').setAttribute('aria-label', playing ? 'Pause demo' : 'Play demo');
    if (playing) timer = setTimeout(() => go((cur + 1) % SCENES.length), SCENES[cur].dur);
  }
  $('#playpause').addEventListener('click', () => {
    userPaused = !userPaused;
    if (!userPaused) go(cur); else schedule();
  });

  if (reduced) {
    go(6); anns.forEach(a => a.classList.add('on'));
  } else {
    // idle state before the demo scrolls into view: the full, empty year
    capTitle.textContent = SCENES[0].title; capText.textContent = SCENES[0].text;
    chips[0].setAttribute('aria-selected', 'true');
    new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (inView && cur === -1) { cur = 0; setTimeout(() => go(0), 500); }
      else if (cur !== -1) { if (inView && !userPaused) go(cur); else schedule(); }
    }, { threshold: .45 }).observe(stage);
  }
  document.addEventListener('visibilitychange', () => {
    if (cur === -1) return;
    if (document.hidden) { clearTimeout(timer); } else if (inView && !userPaused) go(cur);
  });

  /* ---------- scroll reveal, counters, buy bar ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
  }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach((n, i) => { n.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(n); });

  if (!reduced) $$('[data-count]').forEach(n => {
    const to = +n.dataset.count, t0 = performance.now() + 900, ms = 1400;
    n.textContent = 0;
    const tick = now => {
      const k = Math.max(0, Math.min(1, (now - t0) / ms));
      n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  const bar = $('#buybar'); let pastHero = false, atEnd = false;
  const syncBar = () => bar.classList.toggle('show', pastHero && !atEnd);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; syncBar(); }).observe($('.hero-cta'));
  new IntersectionObserver(([e]) => { atEnd = e.isIntersecting; syncBar(); }, { threshold: .3 }).observe($('#final'));

  /* ---------- size picker ---------- */
  const SIZES = {
    m: { name: 'Medium · 3 × 2 ft', tag: 'For smaller walls.', price: '₹500', mrp: '₹800', w: '3 ft', h: '2 ft' },
    l: { name: 'Large · 4 × 3 ft', tag: 'The statement piece.', price: '₹600', mrp: '₹1,000', w: '4 ft', h: '3 ft' },
  };
  $$('.toggle button').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.size, s = SIZES[k];
    $$('.toggle button').forEach(x => x.setAttribute('aria-selected', x === b));
    $('#wall').dataset.size = k;
    $('#buyName').textContent = s.name; $('#buyTag').textContent = s.tag;
    $('#mrp').textContent = s.mrp; $('#dimW').textContent = s.w; $('#dimH').textContent = s.h;
    const p = $('#price'); p.textContent = s.price;
    p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump');
  }));
})();
