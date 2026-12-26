import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: "expo.out", duration: 1.2 });

export { gsap, ScrollTrigger, SplitText };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const finePointer = () => typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

/* ------------------------------------------------------------------ */
/* Intro gate: the hero waits for the preloader before it plays.        */
/* ------------------------------------------------------------------ */

let releaseIntro: () => void = () => {};
export const introDone = new Promise<void>((resolve) => {
  releaseIntro = resolve;
});
export const finishIntro = () => releaseIntro();

/* ------------------------------------------------------------------ */
/* Smooth scroll: Lenis driven by the GSAP ticker so ScrollTrigger and  */
/* the scroll position never drift apart.                              */
/* ------------------------------------------------------------------ */

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx");
    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/* ------------------------------------------------------------------ */
/* Declarative scroll FX — Webflow-style data attributes               */
/*                                                                     */
/*  data-parallax-img="0.9"   image drifts inside its frame (Figma      */
/*                            [parallax n] on a photo)                  */
/*  data-parallax="1.1"       the element itself drifts (floating chips)*/
/*  data-split                masked line reveal on enter               */
/*  data-split="chars"        masked character reveal                   */
/*  data-split="scrub"        words light up as you scroll              */
/*  data-reveal               fade + rise on enter (data-delay in s)    */
/*  data-stagger              children reveal one after another         */
/*  data-clip                 tile un-clips from its centre             */
/*  data-count                number counts up from 0                   */
/*  data-line                 divider draws left → right               */
/*  data-draw                 SVG path draws with scroll                */
/* ------------------------------------------------------------------ */

const num = (v: string | undefined, d: number) => (v && !Number.isNaN(parseFloat(v)) ? parseFloat(v) : d);

function setupParallaxImages(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-parallax-img]").forEach((frame) => {
    const img = frame.querySelector<HTMLElement>("[data-parallax-target]") ?? frame.querySelector("img");
    if (!img) return;
    // A photo that hangs from its top edge shows a head there: it zooms gently instead of drifting, so the head is never cut.
    if (parseFloat(getComputedStyle(img).objectPosition.split(" ")[1]) <= 25) {
      gsap.fromTo(
        img,
        { scale: 1.08, transformOrigin: "50% 0%" },
        { scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom center", scrub: true, invalidateOnRefresh: true } },
      );
      return;
    }
    const speed = num(frame.dataset.parallaxImg, 0.9);
    const travel = () => Math.round((1 - speed) * frame.offsetHeight * 0.8);
    const apply = () => {
      const t = Math.abs(travel());
      gsap.set(img, { top: -t, height: frame.offsetHeight + t * 2 });
    };
    apply();
    gsap.fromTo(
      img,
      { y: () => -travel() },
      {
        y: () => travel(),
        ease: "none",
        scrollTrigger: {
          trigger: frame,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
          onRefreshInit: apply,
        },
      },
    );
  });
}

function setupParallaxElements(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const speed = num(el.dataset.parallax, 1.1);
    // Chips sit on the bottom edge of a clipped photo, so they only ever drift
    // up from their resting place; drifting down would push them out of frame.
    const t = Math.abs(1 - speed) * 800;
    gsap.fromTo(
      el,
      { y: 0 },
      {
        y: -t,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
}

function setupSplits(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
    const mode = el.dataset.split || "lines";
    const delay = num(el.dataset.delay, 0);

    if (mode === "scrub") {
      SplitText.create(el, {
        type: "words",
        autoSplit: true,
        onSplit(self) {
          gsap.set(el, { visibility: "visible" });
          return gsap.fromTo(
            self.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 45%", scrub: true },
            },
          );
        },
      });
      return;
    }

    const chars = mode === "chars";
    SplitText.create(el, {
      type: chars ? "lines,chars" : "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: "visible" });
        return gsap.from(chars ? self.chars : self.lines, {
          yPercent: 115,
          rotate: chars ? 0 : 2,
          duration: chars ? 1.1 : 1.3,
          stagger: chars ? 0.035 : 0.1,
          delay,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      },
    });
  });
}

function setupReveals(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    gsap.from(el, {
      y: 48,
      opacity: 0,
      duration: 1.3,
      delay: num(el.dataset.delay, 0),
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  root.querySelectorAll<HTMLElement>("[data-stagger]").forEach((el) => {
    const items = Array.from(el.children) as HTMLElement[];
    // A horizontal rail clips anything pushed below it, so rails slide in sideways.
    const rail = /auto|scroll/.test(getComputedStyle(el).overflowX);
    gsap.from(items, {
      ...(rail ? { x: 64 } : { y: 64 }),
      opacity: 0,
      duration: 1.3,
      stagger: num(el.dataset.stagger, 0.12),
      scrollTrigger: { trigger: el, start: "top 86%", once: true },
    });
  });

  root.querySelectorAll<HTMLElement>("[data-clip]").forEach((el) => {
    const r = getComputedStyle(el).borderTopLeftRadius || "24px";
    gsap.fromTo(
      el,
      { clipPath: `inset(14% 10% 14% 10% round ${r})` },
      {
        clipPath: `inset(0% 0% 0% 0% round ${r})`,
        duration: 1.6,
        delay: num(el.dataset.delay, 0),
        ease: "expo.inOut",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      },
    );
  });

  root.querySelectorAll<HTMLElement>("[data-line]").forEach((el) => {
    gsap.from(el, {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.6,
      ease: "expo.inOut",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });
  });
}

function setupCounts(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const text = el.textContent ?? "";
    const m = text.match(/^(.*?)(\d[\d,]*\.?\d*)(.*)$/);
    if (!m) return;
    const [, pre, raw, post] = m;
    const target = parseFloat(raw.replace(/,/g, ""));
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    const state = { v: 0 };
    el.setAttribute("aria-label", text);
    gsap.to(state, {
      v: target,
      duration: 2,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => {
        el.textContent = `${pre}${state.v.toFixed(decimals)}${post}`;
      },
      onStart: () => {
        el.textContent = `${pre}${(0).toFixed(decimals)}${post}`;
      },
    });
  });
}

function setupDraws(root: HTMLElement) {
  root.querySelectorAll<SVGPathElement>("[data-draw]").forEach((path) => {
    const len = path.getTotalLength();
    gsap.fromTo(
      path,
      { strokeDasharray: len, strokeDashoffset: len },
      {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: path.closest("section") ?? path,
          start: "top 75%",
          end: "bottom 60%",
          scrub: 1,
        },
      },
    );
  });
}

function setupRise(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-rise]").forEach((el) => {
    gsap.fromTo(
      el,
      { yPercent: 70 },
      {
        yPercent: 0,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom bottom", scrub: true },
      },
    );
  });
}

function setupMagnetic(root: HTMLElement) {
  if (!finePointer()) return () => {};
  const offs: Array<() => void> = [];
  root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const strength = num(el.dataset.magnetic, 0.3);
    const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    offs.push(() => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    });
  });
  return () => offs.forEach((f) => f());
}

/** Wires every data-attribute effect inside `root`. Re-runs when `key` changes (route). */
export function useScrollFx(rootRef: React.RefObject<HTMLElement | null>, key: string) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (prefersReducedMotion()) {
      root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => (el.style.visibility = "visible"));
      return;
    }
    let ctx: gsap.Context | null = null;
    let offMagnetic = () => {};
    let cancelled = false;

    // Split text needs the real font metrics.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        setupParallaxImages(root);
        setupParallaxElements(root);
        setupSplits(root);
        setupReveals(root);
        setupCounts(root);
        setupDraws(root);
        setupRise(root);
      }, root);
      offMagnetic = setupMagnetic(root);
      ScrollTrigger.refresh();
    });

    // Late-loading images change layout: refresh once they land.
    let t = 0;
    const onLoad = () => {
      clearTimeout(t);
      t = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    const imgs = Array.from(root.querySelectorAll("img"));
    imgs.forEach((img) => !img.complete && img.addEventListener("load", onLoad, { once: true }));

    return () => {
      cancelled = true;
      clearTimeout(t);
      offMagnetic();
      ctx?.revert();
    };
  }, [rootRef, key]);
}
