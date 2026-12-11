/* Landing intro: a floating pixel star you scroll through to reach the home page.
   CELLS is the star as squares [column, row, …], counted from the square the scroll
   flies into. The trip is one way: at the end the intro removes itself, and only a
   refresh brings it back. */
(function () {
  "use strict";
  const root = document.documentElement;
  const el = document.querySelector(".intro");
  const run = document.querySelector(".intro-run");
  if (!root.classList.contains("has-intro") || !el || !run) return;

  const CELLS = [-5,-28,-1,-28,3,-28,-3,-26,1,-26,-5,-24,-3,-24,-1,-24,1,-24,3,-24,-3,-22,-1,-22,1,-22,-2,-21,-9,-20,-5,-20,-3,-20,-1,-20,1,-20,3,-20,7,-20,-4,-19,-2,-19,0,-19,-7,-18,-5,-18,-3,-18,-1,-18,1,-18,3,-18,5,-18,-2,-17,0,-17,2,-17,-9,-16,-7,-16,-5,-16,-3,-16,-1,-16,1,-16,3,-16,5,-16,7,-16,-4,-15,-2,-15,0,-15,2,-15,4,-15,-11,-14,-7,-14,-5,-14,-3,-14,-1,-14,1,-14,3,-14,5,-14,9,-14,-6,-13,-4,-13,-2,-13,0,-13,2,-13,-25,-12,-21,-12,-17,-12,-15,-12,-13,-12,-11,-12,-9,-12,-7,-12,-5,-12,-4,-12,-3,-12,-1,-12,0,-12,1,-12,3,-12,5,-12,7,-12,9,-12,11,-12,13,-12,15,-12,19,-12,23,-12,-8,-11,-6,-11,-4,-11,-2,-11,0,-11,2,-11,4,-11,8,-11,-23,-10,-21,-10,-19,-10,-17,-10,-15,-10,-13,-10,-11,-10,-9,-10,-7,-10,-5,-10,-3,-10,-2,-10,-1,-10,1,-10,3,-10,5,-10,7,-10,9,-10,11,-10,13,-10,15,-10,17,-10,19,-10,21,-10,-14,-9,-10,-9,-8,-9,-6,-9,-4,-9,-2,-9,0,-9,2,-9,4,-9,6,-9,10,-9,14,-9,-25,-8,-23,-8,-21,-8,-19,-8,-17,-8,-15,-8,-13,-8,-11,-8,-9,-8,-8,-8,-7,-8,-5,-8,-4,-8,-3,-8,-1,-8,0,-8,1,-8,3,-8,4,-8,5,-8,7,-8,9,-8,11,-8,13,-8,15,-8,17,-8,19,-8,21,-8,23,-8,-20,-7,-18,-7,-16,-7,-14,-7,-12,-7,-10,-7,-8,-7,-6,-7,-4,-7,-2,-7,0,-7,2,-7,4,-7,6,-7,8,-7,10,-7,12,-7,14,-7,16,-7,-23,-6,-21,-6,-19,-6,-17,-6,-15,-6,-13,-6,-11,-6,-9,-6,-7,-6,-6,-6,-5,-6,-3,-6,-2,-6,-1,-6,1,-6,2,-6,3,-6,5,-6,6,-6,7,-6,9,-6,11,-6,13,-6,15,-6,17,-6,19,-6,21,-6,-18,-5,-16,-5,-14,-5,-12,-5,-10,-5,-8,-5,-6,-5,-4,-5,-2,-5,0,-5,2,-5,4,-5,6,-5,8,-5,10,-5,12,-5,14,-5,18,-5,-25,-4,-23,-4,-21,-4,-19,-4,-17,-4,-15,-4,-13,-4,-12,-4,-11,-4,-9,-4,-8,-4,-7,-4,-5,-4,-4,-4,-3,-4,-1,-4,0,-4,1,-4,3,-4,4,-4,5,-4,7,-4,8,-4,9,-4,11,-4,12,-4,13,-4,15,-4,17,-4,19,-4,21,-4,23,-4,-16,-3,-14,-3,-12,-3,-10,-3,-8,-3,-6,-3,-4,-3,-2,-3,0,-3,2,-3,4,-3,6,-3,8,-3,10,-3,12,-3,14,-3,16,-3,-23,-2,-19,-2,-17,-2,-15,-2,-13,-2,-11,-2,-10,-2,-9,-2,-7,-2,-6,-2,-5,-2,-3,-2,-2,-2,-1,-2,1,-2,2,-2,3,-2,5,-2,6,-2,7,-2,9,-2,11,-2,13,-2,15,-2,17,-2,21,-2,-14,-1,-12,-1,-10,-1,-8,-1,-6,-1,-4,-1,-2,-1,0,-1,2,-1,4,-1,6,-1,8,-1,10,-1,14,-1,-21,0,-19,0,-17,0,-15,0,-13,0,-11,0,-9,0,-8,0,-7,0,-5,0,-4,0,-3,0,-1,0,0,0,1,0,3,0,4,0,5,0,7,0,8,0,9,0,11,0,13,0,15,0,17,0,19,0,-12,1,-10,1,-8,1,-6,1,-4,1,-2,1,0,1,2,1,4,1,6,1,8,1,10,1,12,1,-15,2,-13,2,-11,2,-9,2,-7,2,-6,2,-5,2,-3,2,-2,2,-1,2,1,2,2,2,3,2,5,2,6,2,7,2,9,2,11,2,13,2,-10,3,-8,3,-6,3,-4,3,-2,3,0,3,2,3,4,3,6,3,8,3,10,3,-17,4,-15,4,-13,4,-11,4,-9,4,-8,4,-7,4,-5,4,-4,4,-3,4,-1,4,0,4,1,4,3,4,4,4,5,4,7,4,8,4,9,4,11,4,13,4,15,4,-12,5,-10,5,-8,5,-6,5,-4,5,-2,5,0,5,2,5,4,5,6,5,8,5,10,5,-15,6,-13,6,-11,6,-9,6,-7,6,-6,6,-5,6,-3,6,-2,6,-1,6,1,6,2,6,3,6,5,6,6,6,7,6,9,6,11,6,13,6,-10,7,-8,7,-6,7,-4,7,-2,7,0,7,2,7,4,7,6,7,8,7,10,7,-17,8,-15,8,-13,8,-11,8,-9,8,-8,8,-7,8,-5,8,-4,8,-3,8,-1,8,0,8,1,8,3,8,4,8,5,8,7,8,8,8,9,8,11,8,13,8,15,8,-12,9,-10,9,-8,9,-6,9,-4,9,-2,9,0,9,2,9,4,9,6,9,8,9,10,9,12,9,-15,10,-13,10,-11,10,-9,10,-7,10,-5,10,-3,10,-1,10,1,10,3,10,5,10,7,10,9,10,11,10,13,10,-10,11,-8,11,-6,11,-2,11,2,11,4,11,6,11,8,11,10,11,-17,12,-15,12,-13,12,-11,12,-9,12,-7,12,-5,12,-3,12,-1,12,1,12,3,12,5,12,7,12,9,12,11,12,13,12,15,12,-12,13,-10,13,-8,13,-4,13,0,13,4,13,6,13,8,13,10,13,12,13,-15,14,-13,14,-11,14,-9,14,-7,14,-5,14,-3,14,1,14,3,14,5,14,7,14,9,14,11,14,13,14,-10,15,6,15,10,15,-17,16,-15,16,-13,16,-11,16,-9,16,-7,16,-5,16,-1,16,3,16,5,16,7,16,9,16,11,16,13,16,15,16,-12,17,8,17,-15,18,-13,18,-11,18,-7,18,5,18,9,18,11,18,13,18,-17,20,-13,20,-9,20,7,20,11,20,15,20];
  const ROWS = 49;

  const BG = "#141414", INK = "#FAFAFA";
  const SPIN = Math.PI * 1.25;      // total clockwise turn over the whole scroll
  const FLOAT = 0.1, FLOAT_S = 3.6; // up and down as a share of the star's height, seconds per cycle
  const FILL_AT = 0.76;             // share of the scroll at which the square fills the screen
  const OPEN_AT = 0.6;              // ...and at which the home page starts opening inside it

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = el.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, dpr = 1, travel = 1, p = -1, last = 0;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = el.clientWidth; h = el.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    travel = Math.max(1, run.offsetHeight);
  };
  resize();
  window.addEventListener("resize", resize);
  if (window.siteBarColor) window.siteBarColor(BG);

  const clamp = (v) => Math.max(0, Math.min(1, v));
  // a square of half-width r centred on x, y, turned by the angle whose cos/sin are c, n
  const square = (x, y, r, c, n) => {
    const u = r * c, v = r * n;
    ctx.moveTo(x - u + v, y - v - u); ctx.lineTo(x + u + v, y + v - u);
    ctx.lineTo(x + u - v, y + v + u); ctx.lineTo(x - u - v, y - v + u); ctx.closePath();
  };

  const draw = (now) => {
    const size = Math.min(w * 0.42, h * 0.3);          // star height at rest
    // on phones the canvas also runs behind the browser's toolbar; centre on what's visible
    const mid = Math.min(h, window.innerHeight) / 2;
    const cover = Math.hypot(w / 2, h - mid) * 1.04;         // half-width that covers the screen at any angle
    const r0 = size / ROWS / 2;
    // a steady zoom (equal scroll = equal magnification), easing in from standstill
    // with "reduce motion" on, the star holds still and simply fades into the home page
    const z = still ? 0 : Math.pow(clamp(p / FILL_AT), 1.2);
    if (still) el.style.opacity = 1 - clamp((p - 0.2) / 0.7);
    const half = r0 * Math.exp(Math.log(cover / r0) * z);   // half a square
    const calm = still ? 0 : 1 - clamp(p / 0.15);
    const x = w / 2;
    const bob = Math.sin((now / 1000) * (Math.PI * 2 / FLOAT_S)) * calm * calm;   // -1 high … 1 low
    const y = mid + bob * FLOAT * size;
    const turn = still ? 0 : SPIN * p, cos = Math.cos(turn), sin = Math.sin(turn), step = half * 2;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, w, h);
    // soft shadow on the "floor": tighter and stronger as the star comes down, gone once you scroll
    const ground = 1 - clamp(p / 0.06);
    if (ground > 0) {
      const sw = size * (0.4 - 0.07 * bob);
      ctx.save();
      ctx.translate(x, mid + size * (0.43 + FLOAT + 0.12));
      ctx.scale(sw, sw * 0.17);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      const a = (0.3 + 0.12 * bob) * ground;
      [[0, 1], [0.35, 0.72], [0.65, 0.28], [1, 0]].forEach(([at, k]) => g.addColorStop(at, "rgba(250,250,250," + a * k + ")"));
      ctx.fillStyle = g;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
    }
    ctx.fillStyle = INK;
    ctx.beginPath();
    for (let i = 0; i < CELLS.length; i += 2) {
      const dx = x + (CELLS[i] * cos - CELLS[i + 1] * sin) * step;
      const dy = y + (CELLS[i] * sin + CELLS[i + 1] * cos) * step;
      const r = half * 1.5;
      if (dx + r < 0 || dy + r < 0 || dx - r > w || dy - r > h) continue;
      square(dx, dy, half, cos, sin);
    }
    ctx.fill();
    // the home page shows through a hole that opens inside the square
    const o = still ? 0 : clamp((p - OPEN_AT) / (1 - OPEN_AT));
    if (o > 0) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      square(w / 2, mid, cover * Math.pow(o, 2.2), cos, sin);
      ctx.fill();
    }
  };

  // through: take the intro out of the page, so there is nothing above to scroll back to
  let over = false;
  const finish = () => {
    over = true;
    root.classList.add("intro-over");
    if (window.siteBarColor) window.siteBarColor();
    if (!fingers && !swiped) { collapse(); return; }
    // on a touch screen, wait for the swipe to come to rest before taking the scroll
    // distance out, or the page would jump under the finger. Until then the home page
    // is pinned to the top, so it looks the same either way.
    let moved = performance.now();
    window.addEventListener("scroll", () => { moved = performance.now(); }, { passive: true });
    const settle = () => {
      if (!fingers && performance.now() - moved > 140) collapse();
      else setTimeout(settle, 50);
    };
    settle();
  };
  const collapse = () => {
    const lenis = window.siteLenis;
    const y = Math.max(0, window.scrollY - travel);
    const onward = lenis ? Math.max(0, lenis.targetScroll - travel) : 0;
    root.classList.remove("has-intro", "intro-over");
    window.scrollTo(0, y);
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(y, { immediate: true, force: true });
      if (onward > y + 1) lenis.scrollTo(onward);       // keep the scroll's momentum
    }
    // coming back here from a project returns to this spot, not to the star
    history.scrollRestoration = "auto";
  };

  const frame = (now) => {
    if (over) return;
    requestAnimationFrame(frame);
    const goal = clamp(window.scrollY / travel);
    if (p < 0) p = goal;
    // catch up with the scroll smoothly, at the same pace on 60Hz and 120Hz screens
    p += (goal - p) * (1 - Math.exp(-Math.min(now - last, 200) / 65));
    last = now;
    if (Math.abs(goal - p) < 0.0004) p = goal;
    if (p >= 1) finish();
    else draw(now);
  };
  // a refresh always starts at the star: undo the browser's own jump back to the old spot
  let touched = false, fingers = 0, swiped = false;
  ["touchstart", "touchend", "touchcancel"].forEach((t) =>
    window.addEventListener(t, (e) => { fingers = e.touches.length; swiped = true; }, { passive: true }));
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach((t) =>
    window.addEventListener(t, () => { touched = true; }, { once: true, passive: true }));
  const toTop = () => {
    if (touched || over) return;
    window.scrollTo(0, 0);
    if (window.siteLenis) window.siteLenis.scrollTo(0, { immediate: true, force: true });
    p = 0;
  };
  toTop();
  window.addEventListener("load", () => { toTop(); setTimeout(toTop, 60); });
  requestAnimationFrame(frame);

  // keyboard users who tab into the page behind the star are taken straight to it
  document.addEventListener("focusin", (e) => {
    if (!over && window.scrollY < travel && e.target.matches(":focus-visible")) window.scrollTo(0, travel);
  });
})();
