import { useLayoutEffect, useRef } from "react";
import { img } from "../data/site";
import { gsap, introDone, prefersReducedMotion, SplitText } from "../lib/motion";
import { BallTennisOutline18 } from "../components/icons";
import { ticker } from "../data/site";
import { Button } from "../components/ui";
import { ScrollTrigger } from "../lib/motion";

/* ------------------------------------------------------------------ */
/* 01 · Hero  [parallax 0.85 bg]                                        */
/* ------------------------------------------------------------------ */

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const intro = root.querySelectorAll<HTMLElement>("[data-hero-intro]");
    if (prefersReducedMotion()) {
      intro.forEach((el) => (el.style.visibility = "visible"));
      return;
    }
    const ctx = gsap.context(() => {
      const bg = root.querySelector("[data-hero-bg]");
      const content = root.querySelector("[data-hero-content]");

      // Scroll: background lags (0.85), copy lifts away and fades.
      gsap.to(bg, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(content, {
        y: -140,
        opacity: 0.1,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });

      gsap.set(bg, { scale: 1.3, filter: "brightness(0.4)" });
    }, root);

    let cancelled = false;
    let split: SplitText | null = null;
    Promise.all([introDone, document.fonts.ready]).then(() => {
      if (cancelled) return;
      ctx.add(() => {
        split = SplitText.create(root.querySelector("[data-hero-title]"), { type: "lines,chars", mask: "lines" });
        intro.forEach((el) => (el.style.visibility = "visible"));
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .to(root.querySelector("[data-hero-bg]"), { scale: 1, filter: "brightness(1)", duration: 2.4, ease: "expo.inOut" }, 0)
          .from(split.chars, { yPercent: 110, duration: 1.4, stagger: 0.03 }, 0.7)
          .from(root.querySelectorAll("[data-hero-fade]"), { y: 36, opacity: 0, duration: 1.4, stagger: 0.09 }, 1);
      });
    });

    return () => {
      cancelled = true;
      split?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={ref} className="relative isolate flex h-[100svh] min-h-[640px] flex-col overflow-hidden bg-ink lg:min-h-[760px] desk:max-h-[1200px]">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <img
          src={img.hero}
          alt=""
          fetchPriority="high"
          decoding="async"
          data-hero-bg
          className="absolute inset-0 size-full object-cover object-[68%_30%] lg:object-[30%_28%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/32 via-ink/0 via-[22%] to-ink/0" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent lg:from-ink/40 lg:via-transparent" />
      </div>

      <div className="wrap flex flex-1 flex-col justify-end gap-6 pt-28 pb-8 lg:pb-10" data-hero-content>
        <div className="flex max-w-[604px] flex-col items-start gap-6 lg:gap-7">
          <p className="t-eyebrow tracking-[0.12em] text-lime" data-hero-intro data-hero-fade>
            Tennis academy & club · Valencia
          </p>
          <h1 className="t-hero text-white" data-hero-intro data-hero-title>
            Own every <span className="text-lime">rally.</span>
          </h1>
          <p className="max-w-[460px] text-base leading-7 text-white/86 sm:text-lg" data-hero-intro data-hero-fade>
            Tennis lessons in Valencia for juniors, adults and ranked players — on eight clay and hard courts, with former tour coaches.
          </p>
          <div className="flex flex-wrap gap-3" data-hero-intro data-hero-fade>
            <Button to="/book">Claim a free trial lesson</Button>
            <Button to="/book" variant="ghost">
              Book a court
            </Button>
          </div>
        </div>
        <div
          className="flex flex-col gap-1 text-[13px] leading-5 font-medium tracking-[0.08em] text-white/80 uppercase sm:flex-row sm:justify-between sm:text-sm"
          data-hero-intro
          data-hero-fade
        >
          <p>Est. 2014 · Jardí del Túria, Valencia</p>
          <p>1,200+ players coached</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 02 · [marquee] Program ticker — speeds up & reverses with scroll     */
/* ------------------------------------------------------------------ */

export function Marquee() {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const track = root.querySelector("[data-track]");
      const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
      const balls = root.querySelectorAll("[data-ball]");
      let dir = 1;
      ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onUpdate(self) {
          const v = self.getVelocity();
          if (Math.abs(v) > 10) dir = v > 0 ? 1 : -1;
          const boost = Math.min(6, 1 + Math.abs(v) / 400);
          gsap.to(loop, { timeScale: dir * boost, duration: 0.2, overwrite: true });
          gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.2, ease: "power2.out" });
          gsap.to(balls, { rotate: `+=${v / 12}`, duration: 0.6, overwrite: true });
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center gap-6 pr-6 lg:gap-10 lg:pr-10" aria-hidden={hidden || undefined}>
      {ticker.map((t) => (
        <span key={t} className="flex items-center gap-6 lg:gap-10">
          <span className="font-display text-[32px] leading-[48px] whitespace-nowrap text-ink uppercase lg:text-[44px]">{t}</span>
          <span data-ball className="inline-flex">
            <BallTennisOutline18 width={28} height={28} className="text-ink" />
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div ref={ref} className="overflow-hidden bg-lime py-4 lg:py-6" role="marquee" aria-label={ticker.join(", ")}>
      <div data-track className="flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
