import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { focusStyle } from "../data/site";
import { TLink } from "./ui";

/** Subpage hero (article titles, which have no accent, are set smaller): lagging background (parallax 0.85), masked title, lifted copy on scroll. */
export function PageHero({
  eyebrow,
  title,
  accent,
  intro,
  image,
  position,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  intro: string;
  image: string;
  position?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const bg = root.querySelector("[data-bg]");
      gsap.fromTo(bg, { scale: 1.25 }, { scale: 1, duration: 2.2, ease: "expo.out" });
      gsap.to(bg, { yPercent: 16, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(root.querySelector("[data-copy]"), {
        y: -100,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative isolate flex min-h-[600px] flex-col overflow-hidden bg-ink lg:h-[82svh] lg:min-h-[680px] desk:max-h-[920px]">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <img src={image} alt="" fetchPriority="high" decoding="async" data-bg className="absolute inset-0 size-full object-cover" style={position ? { objectPosition: position } : focusStyle(image)} />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/10 to-ink/80" />
      </div>
      <div className="wrap flex flex-1 flex-col justify-end gap-6 pt-32 pb-12 lg:pb-16" data-copy>
        <nav aria-label="Breadcrumb" className="t-eyebrow flex items-center gap-2 text-white/70">
          <TLink to="/" className="u-link hover:text-white">
            Home
          </TLink>
          <span aria-hidden="true">/</span>
          <span className="text-lime">{eyebrow}</span>
        </nav>
        <h1 className={`t-hero text-white ${accent ? "max-w-[1000px]" : "max-w-[1080px] max-sm:text-[clamp(52px,14.5vw,64px)] lg:text-[clamp(72px,7.4vw,108px)]"}`} data-split>
          {title} {accent && <span className="text-lime">{accent}</span>}
        </h1>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[520px] text-base leading-7 text-white/86 sm:text-lg" data-reveal data-delay="0.3">
            {intro}
          </p>
          {children && (
            <div className="flex flex-wrap gap-3" data-reveal data-delay="0.4">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
