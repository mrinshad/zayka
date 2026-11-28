// Vanilla slider engine — a direct port of the Blendy spec (blendy.txt §4, §6–§11).
// No framework code in here: it takes the server-rendered DOM and drives it.

const FRAME_W = 1440;
const FRAME_H = 900;
const DURATION = 970; // §7
const AUTOPLAY = 2600; // §9
const PAUSE = 6000; // §9
const SWIPE = 45; // §9
const POUCH_TOP = 136; // design px, matches products.ts

// §7.2 measured coverage table, smoothstep between neighbours.
const COVER_T = [0, 0.031, 0.134, 0.206, 0.278, 0.34, 0.412, 0.485, 0.546, 0.583, 0.62, 0.69, 0.79, 0.85, 0.93, 1];
const COVER_C = [0, 0.006, 0.012, 0.023, 0.047, 0.07, 0.105, 0.158, 0.246, 0.55, 0.825, 0.9, 0.94, 0.956, 0.975, 1];

function cover(t: number) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  let i = 1;
  while (COVER_T[i] < t) i++;
  const k = (t - COVER_T[i - 1]) / (COVER_T[i] - COVER_T[i - 1]);
  const s = 3 * k * k - 2 * k * k * k;
  return COVER_C[i - 1] + (COVER_C[i] - COVER_C[i - 1]) * s;
}

const easeOutQuad = (k: number) => 1 - (1 - k) * (1 - k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// §7.5 parallax factors, in layer stacking order (§5).
const LAYERS = ["word", "shadow", "bottle", "fruit", "corner"] as const;
const FACTOR: Record<(typeof LAYERS)[number], number> = {
  word: 0.4,
  shadow: 0.3,
  bottle: 0.15,
  fruit: 0.55,
  corner: 0.75,
};

const OPEN_EASE = "cubic-bezier(0.22, 0.8, 0.3, 1)"; // §8

export function initSlider(root: HTMLElement): () => void {
  const html = document.documentElement;
  const stage = root.querySelector<HTMLElement>("[data-stage]")!;
  const slides = Array.from(root.querySelectorAll<HTMLElement>("[data-slide]"));
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-tab]"));
  const bar = root.querySelector<HTMLElement>("[data-underline]")!;
  const layersOf = slides.map((s) =>
    LAYERS.map((name) => s.querySelector<HTMLElement>(`[data-layer="${name}"]`)!),
  );
  const words = slides.map((s) => s.querySelector<HTMLElement>("[data-word]")!);
  const edge = root.querySelector<HTMLElement>("[data-edge]")!;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const cleanups: (() => void)[] = [];
  const on = <K extends keyof WindowEventMap>(
    t: Window | HTMLElement | Document,
    ev: K | string,
    fn: (e: never) => void,
    opts?: AddEventListenerOptions,
  ) => {
    t.addEventListener(ev, fn as EventListener, opts);
    cleanups.push(() => t.removeEventListener(ev, fn as EventListener, opts));
  };

  let current = 0;
  let animating = false;
  let lastInteract = -Infinity;
  let u = 1;
  let mobile = false;
  let raf = 0;

  // --- §4 / §10 scaling -----------------------------------------------------
  function frameWidth() {
    return FRAME_W * u;
  }

  function measure() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    mobile = vw <= 820 || vh > vw;
    u = mobile ? Math.min(vw / 640, (vh - 200) / 620) : Math.min(vw / FRAME_W, vh / FRAME_H);
    html.style.setProperty("--u", `${u}px`);
    root.classList.toggle("is-mobile", mobile);
    // §10: nudge the frame 8px down on mobile — more only if the wrapped tab
    // rows would otherwise reach the top of the pouch.
    let fy = 0;
    if (mobile) {
      const tabsBottom = tabs.length ? tabs[tabs.length - 1].getBoundingClientRect().bottom : 0;
      const pouchTop = vh / 2 + (POUCH_TOP - FRAME_H / 2) * u;
      fy = Math.max(8, Math.ceil(tabsBottom + 12 - pouchTop));
    }
    html.style.setProperty("--fy", `${fy}px`);
    layoutWords();
    moveUnderline(current, true);
  }

  // --- §5.1 word fitting ----------------------------------------------------
  const ctx = document.createElement("canvas").getContext("2d")!;

  function layoutWords() {
    ctx.font = '700 100px Poppins, system-ui, sans-serif';
    const vw = window.innerWidth;
    // Desktop: switch above 1330, fit to 1400. Mobile: fit 92% of the visible frame.
    const visible = mobile ? Math.min(FRAME_W, vw / u) * 0.92 : 0;
    const limit = mobile ? visible : 1330;
    const fit = mobile ? visible : 1400;

    words.forEach((el) => {
      const text = el.textContent ?? "";
      const m = ctx.measureText(text);
      const ink100 = m.actualBoundingBoxLeft + m.actualBoundingBoxRight; // at 100px
      const gaps = Math.max(0, text.length - 1);
      const ink = (F: number, ls: number) => F * (ink100 / 100 + ls * gaps);

      let F = 445;
      let ls = 0.005;
      if (ink(445, ls) > limit) {
        ls = -0.035;
        F = Math.min(445, fit / (ink100 / 100 + ls * gaps));
      }
      const baseline = 403.5 + (0.698 * F) / 2;
      const top = baseline - 0.85 * F;
      el.style.fontSize = `calc(${F.toFixed(2)} * var(--u))`;
      el.style.letterSpacing = `${ls}em`;
      // Cancel the trailing letter-space so the ink stays optically centred.
      el.style.textIndent = `${ls}em`;
      el.style.top = `calc(${top.toFixed(2)} * var(--u))`;
    });
  }

  // --- §5.5 underline -------------------------------------------------------
  function moveUnderline(i: number, instant = false) {
    const tab = tabs[i];
    if (!tab) return;
    // --n (§4): 1px on mobile, else clamp(0.5px, min(vw/1440, vh/900), 1.3px).
    const n = mobile
      ? 1
      : Math.min(1.3, Math.max(0.5, Math.min(window.innerWidth / FRAME_W, window.innerHeight / FRAME_H)));
    const y = tab.offsetTop + tab.offsetHeight + 2 * n;
    if (instant) bar.style.transition = "none";
    bar.style.width = `${tab.offsetWidth}px`;
    bar.style.transform = `translate(${tab.offsetLeft}px, ${y}px)`;
    if (instant) {
      void bar.offsetWidth;
      bar.style.transition = "";
    }
    tabs.forEach((t, k) => t.setAttribute("aria-current", k === i ? "true" : "false"));
  }

  // --- §6 idle motion: random duration and phase per piece ------------------
  root.querySelectorAll<HTMLElement>("[data-bob]").forEach((el) => {
    el.style.animationDuration = `${(3.2 + Math.random() * 1.8).toFixed(2)}s`;
    el.style.animationDelay = `${(-Math.random() * 4).toFixed(2)}s`;
  });

  // --- §7 change ------------------------------------------------------------
  function show(i: number) {
    slides.forEach((s, k) => {
      s.classList.toggle("is-current", k === i);
      s.classList.remove("is-next");
      s.style.clipPath = "";
    });
    layersOf.forEach((ls) => ls.forEach((l) => (l.style.transform = "")));
    edge.style.opacity = "0";
  }

  function go(to: number, dir: 1 | -1) {
    if (animating || to === current) return;
    moveUnderline(to); // §7.7: underline starts with the change
    const from = current;

    if (reduce.matches) {
      // §11: instant swap
      current = to;
      show(to);
      return;
    }

    animating = true;
    const A = slides[from];
    const B = slides[to];
    const la = layersOf[from];
    const lb = layersOf[to];
    B.classList.add("is-next");
    const FW = frameWidth();
    const start = performance.now();

    const frame = (now: number) => {
      const t = (now - start) / DURATION;
      const c = cover(t);
      A.style.clipPath = dir > 0 ? `inset(0 ${c * 100}% 0 0)` : `inset(0 0 0 ${c * 100}%)`;
      // Edge shadow rides the clip edge, falling onto the incoming slide.
      const vw = window.innerWidth;
      const ex = dir > 0 ? (1 - c) * vw : c * vw - edge.offsetWidth;
      edge.style.transform = `translate3d(${ex}px,0,0) scaleX(${dir > 0 ? 1 : -1})`;
      edge.style.opacity = String(Math.min(1, c * 10, (1 - c) * 6));
      const drift = -dir * c * 0.14 * FW;
      la.forEach((l) => (l.style.transform = `translate3d(${drift}px,0,0)`));

      const k = easeOutQuad(clamp01((t - 0.5) / 0.42));
      lb.forEach((l, j) => {
        const off = dir * (1 - k) * FACTOR[LAYERS[j]] * FW;
        l.style.transform = `translate3d(${off}px,0,0)`;
      });

      if (t < 1 || k < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        current = to;
        show(to);
        animating = false;
      }
    };
    raf = requestAnimationFrame(frame);
  }

  const next = () => go((current + 1) % slides.length, 1);
  const prev = () => go((current - 1 + slides.length) % slides.length, -1);
  const touch = () => (lastInteract = performance.now());

  // --- §9 controls ----------------------------------------------------------
  tabs.forEach((t, i) =>
    on(t, "click", () => {
      touch();
      if (i !== current) go(i, i > current ? 1 : -1);
    }),
  );
  on(root.querySelector<HTMLElement>("[data-prev]")!, "click", () => {
    touch();
    prev();
  });
  on(root.querySelector<HTMLElement>("[data-next]")!, "click", () => {
    touch();
    next();
  });
  on(window, "keydown", (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      touch();
      next();
    } else if (e.key === "ArrowLeft") {
      touch();
      prev();
    }
  });

  let down: { x: number; y: number } | null = null;
  on(stage, "pointerdown", (e: PointerEvent) => {
    down = { x: e.clientX, y: e.clientY };
  });
  on(window, "pointerup", (e: PointerEvent) => {
    if (!down) return;
    const dx = e.clientX - down.x;
    const dy = e.clientY - down.y;
    down = null;
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) {
      touch();
      if (dx < 0) next();
      else prev();
    }
  });
  on(window, "pointercancel", () => (down = null));

  const timer = window.setInterval(() => {
    if (document.visibilityState !== "visible") return;
    if (performance.now() - lastInteract < PAUSE) return;
    next();
  }, AUTOPLAY);
  cleanups.push(() => clearInterval(timer));

  on(window, "resize", measure);

  // --- §8 opening sequence --------------------------------------------------
  measure();
  show(0);

  let failsafe = 0;
  const finishIntro = () => {
    root.classList.remove("is-intro");
    clearTimeout(failsafe);
  };

  if (reduce.matches) {
    finishIntro();
  } else {
    failsafe = window.setTimeout(() => {
      root.getAnimations({ subtree: true }).forEach((a) => {
        if (a.id === "intro") a.finish();
      });
      finishIntro();
    }, 3000);
    cleanups.push(() => clearTimeout(failsafe));

    document.fonts.ready.then(() => {
      if (!root.isConnected) return;
      measure();
      const FW = frameWidth();
      layersOf[0].forEach((l, j) => {
        const a = l.animate(
          [{ transform: `translateX(${FACTOR[LAYERS[j]] * FW}px)` }, { transform: "translateX(0)" }],
          { duration: 900, easing: OPEN_EASE },
        );
        a.id = "intro";
      });
      const rise: [string, number][] = [
        ["[data-rise=logo]", 250],
        ["[data-rise=tabs]", 330],
        ["[data-rise=account]", 410],
        ["[data-rise=prev]", 490],
        ["[data-rise=shop]", 570],
        ["[data-rise=next]", 650],
      ];
      rise.forEach(([sel, delay]) => {
        const el = root.querySelector<HTMLElement>(sel);
        if (!el) return;
        const a = el.animate(
          [
            { opacity: 0, translate: "0 14px" },
            { opacity: 1, translate: "0 0" },
          ],
          { duration: 1000, delay, easing: OPEN_EASE, fill: "backwards" },
        );
        a.id = "intro";
      });
      // Hidden state is now held by the animations' backwards fill.
      finishIntro();
      measure();
    });
  }

  return () => {
    cancelAnimationFrame(raf);
    cleanups.forEach((f) => f());
  };
}
