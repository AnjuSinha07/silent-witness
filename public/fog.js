/* Opening fog for entrance.html: thick fog, parts down the middle, leaves low mist. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  // pointer-events:none keeps your buttons clickable through the fog
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000';
  document.body.appendChild(c);
  const g = c.getContext('2d');

  // one soft puff, drawn once and reused so it stays fast
  const puff = document.createElement('canvas');
  puff.width = puff.height = 256;
  const p = puff.getContext('2d');
  const grad = p.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, 'rgba(160,180,175,.85)');
  grad.addColorStop(.5, 'rgba(110,135,140,.45)');
  grad.addColorStop(1, 'rgba(82,111,112,0)');
  p.fillStyle = grad;
  p.fillRect(0, 0, 256, 256);

  const make = (n, low) => Array.from({ length: n }, (_, i) => ({
    x: Math.random(),
    y: low ? .86 + Math.random() * .2 : Math.random(),
    r: .25 + Math.random() * .3,
    s: .4 + Math.random(),
    side: i % 2 ? 1 : -1
  }));
  const wall = make(90), mist = make(14, true);
  wall.forEach(f => f.x = f.side < 0 ? Math.random() * .55 : .45 + Math.random() * .55);

  const resize = () => { c.width = innerWidth; c.height = innerHeight; };
  addEventListener('resize', resize);
  resize();

  const HOLD = 1.4, PART = 3.6;
  let t = 0, last = performance.now(), speed = 1;
  const hurry = () => speed = 3;
  addEventListener('keydown', e => e.key === 'Enter' && hurry());
  addEventListener('pointerdown', hurry);

  (function frame(now) {
    const dt = Math.max(0, Math.min((now - last) / 1000, .05));
    last = now;
    t += dt * speed;
    const w = c.width, h = c.height, size = Math.max(w, h);
    const k = Math.min(Math.max((t - HOLD) / PART, 0), 1);
    const open = k * k * (3 - 2 * k); // smooth start and stop
    g.clearRect(0, 0, w, h);

    if (k < 1) {
      g.globalAlpha = 1 - open;
      g.fillStyle = '#263B50';
      g.fillRect(0, 0, w, h);
      for (const f of wall) {
        const d = f.r * size;
        const x = f.x * w + f.side * open * w * .85 + Math.sin(t * f.s) * 25;
        g.globalAlpha = 1 - open * .8;
        g.drawImage(puff, x - d / 2, f.y * h - d / 2, d, d);
      }
    }

    for (const f of mist) {
      const d = f.r * size;
      const x = ((f.x + t * f.s * .015) % 1.4 - .2) * w;
      g.globalAlpha = .28;
      g.drawImage(puff, x - d / 2, f.y * h - d / 4, d, d / 2);
    }
    requestAnimationFrame(frame);
  })(last);
})();
