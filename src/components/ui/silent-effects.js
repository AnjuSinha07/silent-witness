// Visual effects for Silent Witness. Works on the existing markup: no class names needed.
const CSS = `
[data-sw-reveal]{opacity:0;translate:0 60px;scale:.96;filter:blur(8px);transition:opacity .9s,translate .9s cubic-bezier(.2,.8,.2,1),scale .9s,filter .9s,transform .15s}
[data-sw-reveal][data-sw-in]{opacity:1;translate:0 0;scale:1;filter:none}
h1[data-sw-title]{animation:sw-rise 1.3s cubic-bezier(.2,.8,.2,1) both;text-shadow:0 10px 40px rgba(0,0,0,.35)}
h1[data-sw-title] *:last-child{background:linear-gradient(100deg,#A0B49B 20%,#f4f8ef 40%,#6f9a98 60%,#A0B49B 80%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;text-shadow:none;animation:sw-shine 5s linear infinite}
@keyframes sw-rise{from{clip-path:inset(0 0 100% 0);translate:0 50px}to{clip-path:inset(-10% -10% -10% -10%);translate:0 0}}
@keyframes sw-shine{to{background-position:-250% 0}}
[data-sw-card]{position:relative;transform-style:preserve-3d;will-change:transform}
[data-sw-card]::before{content:'';position:absolute;inset:-1px;border-radius:inherit;padding:1.5px;pointer-events:none;opacity:0;transition:opacity .3s;
 background:radial-gradient(260px circle at var(--mx,50%) var(--my,50%),#dfe9d6,#526F70 40%,transparent 70%);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
[data-sw-card]:hover::before{opacity:1}
[data-sw-card]:hover{box-shadow:0 30px 60px rgba(4,10,22,.55),0 0 40px rgba(160,180,155,.18)}
[data-sw-button]{position:relative;overflow:hidden;transition:translate .2s,box-shadow .3s}
[data-sw-button]::after{content:'';position:absolute;top:0;bottom:0;width:40%;left:-60%;transform:skewX(-20deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);pointer-events:none}
[data-sw-button]:hover{box-shadow:0 10px 35px rgba(160,180,155,.45)}
[data-sw-button]:hover::after{left:130%;transition:left .7s}
[data-sw-radar]{box-shadow:inset 0 0 60px rgba(160,180,155,.12)}
[data-sw-radar]::after{content:'';position:absolute;left:50%;top:50%;width:150%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;pointer-events:none;
 background:conic-gradient(from 0deg,transparent 0 78%,rgba(160,180,155,.28) 99%,#dfe9d6 100%);animation:sw-spin 4s linear infinite}
[data-sw-radar]{overflow:hidden}
@keyframes sw-spin{to{rotate:360deg}}
body::before{content:'';position:fixed;inset:-30%;pointer-events:none;z-index:29;mix-blend-mode:screen;filter:blur(60px);opacity:.55;
 background:radial-gradient(35% 25% at 20% 30%,#526F70,transparent),radial-gradient(30% 30% at 80% 20%,#3d5f86,transparent),radial-gradient(40% 22% at 60% 80%,#6f8c6c,transparent);animation:sw-aurora 14s ease-in-out infinite alternate}
@keyframes sw-aurora{50%{transform:translate(9%,-7%) rotate(12deg) scale(1.15)}100%{transform:translate(-8%,6%) rotate(-10deg)}}
#sw-canvas{position:fixed;inset:0;pointer-events:none;z-index:30;mix-blend-mode:screen}
.sw-mist{position:fixed;left:-20%;width:140%;bottom:-8vh;height:34vh;pointer-events:none;z-index:31;filter:blur(30px);mix-blend-mode:screen;
 background:radial-gradient(30% 60% at 20% 70%,rgba(160,180,155,.3),transparent),radial-gradient(35% 55% at 60% 80%,rgba(82,111,112,.5),transparent),radial-gradient(25% 50% at 88% 65%,rgba(160,180,155,.25),transparent);
 animation:sw-drift 18s ease-in-out infinite alternate,sw-settle 3.5s ease-out both}
@keyframes sw-drift{to{transform:translateX(12%)}}
@keyframes sw-settle{from{height:140vh;opacity:1}}
[data-sw-path]{position:relative}
[data-sw-path]::before{content:'';position:absolute;left:2%;right:2%;top:-18px;height:3px;border-radius:3px;background:linear-gradient(90deg,#526F70,#A0B49B,#f4f8ef);box-shadow:0 0 16px #A0B49B;transform-origin:left;transform:scaleX(var(--sw-p,0))}
[data-sw-flip]{cursor:pointer;transition:rotate .25s,opacity .9s,translate .9s,transform .15s}
[data-sw-flipped]::after{content:attr(data-sw-back);position:absolute;inset:0;border-radius:inherit;display:flex;align-items:center;padding:24px;line-height:1.7;background:linear-gradient(145deg,#526F70,#263B50);color:#f4f8ef}
header a[href="/"] svg *{stroke-dasharray:90;animation:sw-draw 2.2s ease both}
header a[href="/"] img{animation:sw-logo 1.6s cubic-bezier(.2,.8,.2,1) both;filter:drop-shadow(0 0 10px rgba(160,180,155,.45))}
@keyframes sw-logo{from{opacity:0;scale:.4;filter:blur(8px)}}
@keyframes sw-draw{from{stroke-dashoffset:90}to{stroke-dashoffset:0}}
#sw-bar{position:fixed;left:0;top:0;height:3px;z-index:100;pointer-events:none;background:linear-gradient(90deg,#526F70,#A0B49B,#f4f8ef);box-shadow:0 0 14px #A0B49B}
@media(prefers-reduced-motion:reduce){[data-sw-reveal]{opacity:1;translate:0;scale:1;filter:none}h1[data-sw-title],h1[data-sw-title] *,[data-sw-radar]::after{animation:none}}
`;

export function startEffects() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const off = [], on = (el, ev, fn) => { el.addEventListener(ev, fn, { passive: true }); off.push(() => el.removeEventListener(ev, fn)); };
  const style = document.createElement('style'); style.textContent = CSS; document.head.append(style);
  const canvas = document.createElement('canvas'); canvas.id = 'sw-canvas';
  const bar = document.createElement('div'); bar.id = 'sw-bar';
  document.body.append(canvas, bar);
  const tagged = [], tag = (el, name) => { el.setAttribute(name, ''); tagged.push([el, name]); };
  const isExit = el => /quick exit/i.test(el.textContent);   // the exit button must stay instant and still

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.setAttribute('data-sw-in', ''); io.unobserve(e.target); }
  }), { threshold: .12 });
  const reveal = (el, delay = 0) => { el.style.transitionDelay = delay + 's'; tag(el, 'data-sw-reveal'); tagged.push([el, 'data-sw-in']); io.observe(el);
    setTimeout(() => el.style.transitionDelay = '', 1200 + delay * 1000); };

  document.querySelectorAll('h1').forEach(h => tag(h, 'data-sw-title'));
  document.querySelectorAll('h2').forEach(h => reveal(h));

  // cards: large, rounded, bordered boxes
  const cards = [...document.querySelectorAll('div,article,li,a')].filter(el => {
    const s = getComputedStyle(el), r = el.getBoundingClientRect();
    return parseFloat(s.borderTopLeftRadius) >= 10 && parseFloat(s.borderTopWidth) > 0 && r.width > 220 && r.height > 160;
  }).filter((el, _, all) => !all.some(o => o !== el && el.contains(o)) || el.getBoundingClientRect().height > 300);
  const outer = cards.filter(c => !cards.some(o => o !== c && o.contains(c)));
  outer.forEach(c => {
    reveal(c, ([...c.parentElement.children].indexOf(c) % 3) * .15);
    tag(c, 'data-sw-card');
    const power = c.offsetWidth > 800 ? 4 : 14;
    on(c, 'pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      c.style.transform = `perspective(900px) rotateY(${(x - .5) * power}deg) rotateX(${(.5 - y) * power}deg) translateZ(12px)`;
    });
    on(c, 'pointerleave', () => c.style.transform = '');
  });

  // filled buttons: shine and magnetic pull
  document.querySelectorAll('a,button').forEach(b => {
    const s = getComputedStyle(b), r = b.getBoundingClientRect();
    if (isExit(b) || r.height < 36 || r.width > 420 || s.backgroundColor === 'rgba(0, 0, 0, 0)') return;
    tag(b, 'data-sw-button');
    on(b, 'pointermove', e => { const q = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - q.left - q.width / 2) * .15}px ${(e.clientY - q.top - q.height / 2) * .3}px`; });
    on(b, 'pointerleave', () => b.style.translate = '');
  });

  // radar sweep on the map preview
  const label = [...document.querySelectorAll('p,span,div,small')].find(e => e.children.length === 0 && /^map preview$/i.test(e.textContent.trim()));
  for (let el = label?.parentElement; el && el !== document.body; el = el.parentElement)
    if (el.offsetWidth > 320 && el.offsetHeight > 250) { if (getComputedStyle(el).position !== 'static') tag(el, 'data-sw-radar'); break; }

  // castle mist
  const mist = document.createElement('div'); mist.className = 'sw-mist'; document.body.append(mist);

  // typewriter headline (screen readers still get the full text)
  const title = document.querySelector('h1'), words = [];
  let typer;
  if (title) {
    title.setAttribute('aria-label', title.innerText.replace(/\s+/g, ' '));
    title.style.minHeight = title.offsetHeight + 'px'; title.style.animation = 'none';
    const walk = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) words.push([walk.currentNode, walk.currentNode.data]);
    words.forEach(([n]) => n.data = '');
    let w = 0, c = 0;
    typer = setInterval(() => { const it = words[w]; if (!it) return clearInterval(typer);
      it[0].data = it[1].slice(0, ++c); if (c >= it[1].length) { w++; c = 0; } }, 55);
  }

  // glowing path across the How-it-works steps
  const steps = document.querySelector('#how-it-works article')?.parentElement;
  if (steps) { tag(steps, 'data-sw-path');
    const drawPath = () => { const r = steps.getBoundingClientRect(); steps.style.setProperty('--sw-p', Math.min(1, Math.max(0, (innerHeight * .9 - r.top) / (innerHeight * .55)))); };
    on(window, 'scroll', drawPath); drawPath(); }

  // flip cards in the privacy section
  const backs = { 'Private by design': 'Leave names, roll numbers and phone numbers out of your note.',
    'Area-based awareness': 'You choose a broad campus area and a time of day, never an exact spot.',
    'Collective awareness': 'A concern can be published only after at least 5 reports match.' };
  document.querySelectorAll('#privacy article').forEach(card => {
    const back = backs[card.querySelector('h3')?.textContent.trim()];
    if (!back) return;
    tag(card, 'data-sw-flip'); tagged.push([card, 'data-sw-flipped']); card.setAttribute('data-sw-back', back); card.tabIndex = 0;
    const flip = () => { card.style.rotate = 'y 90deg';
      setTimeout(() => { card.toggleAttribute('data-sw-flipped'); card.style.rotate = ''; }, 250); };
    on(card, 'click', flip);
    on(card, 'keydown', e => { if (e.key === 'Enter') flip(); });
  });

  // campus map rebuilt as a rotating 3D hologram (illustrative, like the original)
  const host = document.querySelector('[data-sw-radar]');
  let map, mg, spin = 0;
  if (host) {
    map = document.createElement('canvas');
    map.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;background:radial-gradient(#263B50,#101C32);border-radius:inherit;z-index:5;cursor:grab';
    host.append(map); mg = map.getContext('2d');
    on(map, 'pointermove', e => spin = (e.offsetX / map.clientWidth - .5) * 2.4);
  }
  const blocks = [[-120,-60,50,40,55],[-30,-90,60,35,35],[70,-50,45,55,90],[-90,50,70,40,30],[10,10,55,55,70],[110,60,50,40,45],[-10,95,80,30,25]];
  const drawMap = t => {
    const w = map.width = map.clientWidth, h = map.height = map.clientHeight, k = Math.min(w / 380, h / 290);
    const a = t * .25 + spin, c = Math.cos(a), sn = Math.sin(a);
    const P = (x, y, z) => [w / 2 + (x * c - y * sn) * k, h * .57 + ((x * sn + y * c) * .5 - z) * k];
    const path = (q, fill, stroke) => { mg.beginPath(); q.forEach((v, i) => mg[i ? 'lineTo' : 'moveTo'](...v)); mg.closePath();
      if (fill) { mg.fillStyle = fill; mg.fill(); } mg.strokeStyle = stroke; mg.stroke(); };
    for (let i = -160; i <= 160; i += 32) { path([P(i,-160,0), P(i,160,0)], null, 'rgba(160,180,155,.16)'); path([P(-160,i,0), P(160,i,0)], null, 'rgba(160,180,155,.16)'); }
    for (let r = 0; r < 3; r++) { const R = ((t * .35 + r / 3) % 1) * 170;
      path(Array.from({ length: 48 }, (_, i) => P(Math.cos(i / 7.64) * R, Math.sin(i / 7.64) * R, 0)), null, `rgba(223,233,214,${.6 * (1 - R / 170)})`); }
    [...blocks].sort((p, q) => (p[0] * sn + p[1] * c) - (q[0] * sn + q[1] * c)).forEach(([x, y, bw, bd, bh], i) => {
      const z = bh * (.92 + Math.sin(t * 1.5 + i) * .08), f = [[x-bw/2,y-bd/2],[x+bw/2,y-bd/2],[x+bw/2,y+bd/2],[x-bw/2,y+bd/2]];
      f.map((v, j) => [v, f[(j + 1) % 4]]).sort((u, v) => (u[0][0]+u[1][0])*sn + (u[0][1]+u[1][1])*c - (v[0][0]+v[1][0])*sn - (v[0][1]+v[1][1])*c)
        .forEach(([u, v], j) => path([P(...u,0), P(...v,0), P(...v,z), P(...u,z)], `rgba(82,111,112,${.3 + j * .09})`, 'rgba(160,180,155,.7)'));
      path(f.map(v => P(...v, z)), 'rgba(160,180,155,.55)', '#dfe9d6');
    });
    const top = P(10, 10, 160), base = P(10, 10, 72), beam = mg.createLinearGradient(0, base[1], 0, top[1]);
    beam.addColorStop(0, '#dfe9d6'); beam.addColorStop(1, 'transparent');
    mg.fillStyle = beam; mg.fillRect(base[0] - 3, top[1], 6, base[1] - top[1]);
    mg.fillStyle = '#A0B49B'; mg.font = '600 12px system-ui'; mg.fillText('ILLUSTRATIVE CAMPUS LAYOUT', 16, h - 16);
  };

  // warm torchlight cursor and embers
  const g = canvas.getContext('2d'), m = { x: -999, y: -999 };
  const rnd = (a, b) => a + Math.random() * (b - a);
  const embers = Array.from({ length: 45 }, () => ({ x: Math.random(), y: Math.random(), v: rnd(.0006, .0022), s: rnd(1, 3) }));
  let W, H, raf, rx = 0, ry = 0;
  const size = () => { W = canvas.width = innerWidth; H = canvas.height = innerHeight; };
  size(); on(window, 'resize', size);
  on(window, 'pointermove', e => { m.x = e.clientX; m.y = e.clientY; });
  const progress = () => scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
  on(window, 'scroll', () => bar.style.width = 100 * progress() + '%');
  const h1 = document.querySelector('h1');
  (function draw(now = 0) {
    raf = requestAnimationFrame(draw);
    const t = now / 1000;
    if (m.x > -999) { ry += ((m.x / W - .5) * 1.2 - ry) * .05; rx += ((m.y / H - .5) * .6 - rx) * .05; }
    g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter';
    const glow = g.createRadialGradient(m.x, m.y, 0, m.x, m.y, 260);
    glow.addColorStop(0, `rgba(255,170,90,${.2 + Math.sin(t * 11) * .025 + Math.random() * .015})`); glow.addColorStop(1, 'transparent');
    g.fillStyle = glow; g.fillRect(0, 0, W, H);
    embers.forEach((e, i) => { e.y -= e.v; if (e.y < 0) { e.y = 1; e.x = Math.random(); }
      g.fillStyle = `rgba(255,${150 + i % 5 * 18},90,${e.y * .8})`;
      g.fillRect(e.x * W + Math.sin(t + i) * 14, e.y * H, e.s, e.s); });
    if (h1) h1.style.transform = `perspective(900px) rotateY(${ry * 12}deg) rotateX(${-rx * 14}deg)`;
    if (map && map.clientWidth) drawMap(t);
  })();

  return () => { cancelAnimationFrame(raf); io.disconnect(); off.forEach(f => f()); tagged.forEach(([e, n]) => e.removeAttribute(n)); style.remove(); canvas.remove(); map?.remove(); mist.remove(); clearInterval(typer); words.forEach(([n, s]) => n.data = s); title?.removeAttribute('aria-label'); if (title) title.style.cssText = ''; if (h1) h1.style.transform = ''; bar.remove(); };
}