import { useLayoutEffect, useRef, useState } from "react";
import { coaches, img, plans, stories, focusStyle } from "../data/site";
import { CheckOutline18, StarGlyph18 } from "../components/icons";
import { RailArrows, useRail } from "../components/rail";
import { ArrowCircle, Button, Eyebrow, Heading, TLink } from "../components/ui";
import { gsap, prefersReducedMotion } from "../lib/motion";

/* ------------------------------------------------------------------ */
/* 07 · Coaches                                                        */
/* ------------------------------------------------------------------ */

export function CoachSpotlight() {
  return (
    <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:gap-20">
      <div className="flex flex-1 flex-col gap-8">
        <Eyebrow>Meet your head coach</Eyebrow>
        {/* H2 [split-reveal] Coach name */}
        <h2 className="font-display text-[clamp(88px,8.9vw,128px)] leading-none tracking-[-0.01em] text-ink uppercase" data-split="chars">
          Inés
          <br />
          <span className="text-forest">Marlow</span>
        </h2>
        <p className="max-w-[478px] text-lg leading-7 font-semibold text-forest" data-reveal>
          Head of Performance · former WTA top 150 · RPT Level 3
        </p>
        <p className="text-lg leading-7 text-muted" data-reveal data-delay="0.08">
          Inés played the tour for nine seasons before coming home to Valencia. She now leads our high-performance squad and still takes a
          handful of private adult students every week.
        </p>
        {/* [count-up] Coach stats */}
        <div className="grid grid-cols-3 gap-0.5 overflow-hidden rounded-[20px] bg-line" data-reveal data-delay="0.12">
          {[
            ["14", "years coaching"],
            ["320+", "juniors developed"],
            ["6", "national titles"],
          ].map(([v, l]) => (
            <div key={l} className="flex flex-col gap-0.5 bg-sand px-4 py-5 sm:px-6">
              <span className="font-display text-[40px] leading-[48px] text-ink sm:text-[48px]" data-count>
                {v}
              </span>
              <span className="text-sm leading-5 text-muted">{l}</span>
            </div>
          ))}
        </div>
        <div data-reveal data-delay="0.16">
          <Button to="/coaches/ines-marlow" variant="dark">
            View full profile
          </Button>
        </div>
      </div>

      {/* [parallax 0.88] Portrait — Inés Marlow */}
      <div
        className="relative mx-auto flex aspect-[3/4] w-full max-w-[480px] flex-col justify-end overflow-hidden rounded-[24px] p-5 lg:mx-0 lg:aspect-auto lg:h-[640px] lg:w-[420px] lg:max-w-none lg:shrink-0 desk:w-[480px]"
        data-parallax-img="0.95"
        data-clip
      >
        <img src={img.ines} alt="Inés Marlow on court holding a racket" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-[50%_25%]" data-parallax-target />
        {/* [parallax 1.1] Availability chip */}
        <div className="relative flex items-center gap-2.5 self-start rounded-full bg-white py-2.5 pr-4 pl-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.2)]" data-parallax="1.1">
          <span className="flex size-7 items-center justify-center rounded-full bg-lime text-ink">
            <CheckOutline18 width={16} height={16} />
          </span>
          <span className="text-sm leading-5 font-medium text-ink">2 private slots open this month</span>
        </div>
      </div>
    </div>
  );
}

export function CoachRail() {
  const rail = useRail<HTMLDivElement>();
  return (
    <div className="flex flex-col gap-8 lg:gap-14">
      <div className="flex items-center justify-between gap-6">
        <p className="text-xl leading-7 font-semibold text-ink" data-reveal>
          More of the coaching team
        </p>
        <RailArrows {...rail} label="coach" />
      </div>
      {/* [horizontal-scroll] Coach cards */}
      <div ref={rail.ref} className="no-bar flex snap-x snap-mandatory gap-6 overflow-x-auto" data-stagger="0.1">
        {coaches.filter((c) => c.slug !== "ines-marlow").map((c) => (
          <TLink
            key={c.slug}
            to={`/coaches/${c.slug}`}
            className="group flex w-[88%] shrink-0 snap-start items-center gap-4 rounded-[20px] bg-sand p-4 transition-colors duration-500 hover:bg-line sm:w-[420px] lg:w-[calc((100%-48px)/3)]"
          >
            <span className="size-[88px] shrink-0 overflow-hidden rounded-2xl">
              <img src={c.image} style={focusStyle(c.image)} alt="" loading="lazy" decoding="async" className="zoom-img size-full object-cover" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="text-xl leading-7 font-semibold text-ink">{c.name}</span>
              <span className="text-sm leading-5 text-muted">{c.role}</span>
            </span>
            <ArrowCircle size={44} className="bg-white text-ink transition-colors duration-500 group-hover:bg-lime" />
          </TLink>
        ))}
      </div>
    </div>
  );
}

export function Coaches() {
  return (
    <section className="section-y bg-white">
      <div className="wrap flex flex-col gap-16 lg:gap-14">
        <CoachSpotlight />
        <CoachRail />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 08 · Membership                                                     */
/* ------------------------------------------------------------------ */

function Price({ value, featured }: { value: number; featured?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || shown.current === value) {
      el.textContent = `€${value}`;
      shown.current = value;
      return;
    }
    const s = { v: shown.current };
    const tween = gsap.to(s, {
      v: value,
      duration: 0.9,
      ease: "power3.out",
      onUpdate: () => (el.textContent = `€${Math.round(s.v)}`),
    });
    shown.current = value;
    return () => {
      tween.kill();
    };
  }, [value]);
  return (
    <span ref={ref} className={`font-display text-[72px] leading-[72px] uppercase tabular-nums lg:text-[80px] ${featured ? "text-lime" : "text-ink"}`}>
      €{value}
    </span>
  );
}

export function Plans() {
  const [yearly, setYearly] = useState(false);
  const rail = useRail<HTMLDivElement>();
  return (
    <div className="flex flex-col gap-12 lg:gap-16">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-5 lg:w-[785px]">
          <Eyebrow>Membership</Eyebrow>
          <Heading lead="Club memberships with" accent="court time built in" />
        </div>
        {/* Billing toggle */}
        <div role="radiogroup" aria-label="Billing period" className="relative flex self-start rounded-full bg-white p-1 lg:self-auto" data-reveal data-delay="0.2">
          <span
            className="absolute top-1 bottom-1 left-1 rounded-full bg-ink transition-[translate,width] duration-500 ease-[var(--ease-out-soft)]"
            style={{ width: yearly ? 164 : 92, translate: yearly ? "96px 0" : "0 0" }}
            aria-hidden="true"
          />
          <button
            type="button"
            role="radio"
            aria-checked={!yearly}
            onClick={() => setYearly(false)}
            className={`relative z-10 h-10 w-[92px] rounded-full text-sm font-medium transition-colors duration-500 ${!yearly ? "text-white" : "text-ink"}`}
          >
            Monthly
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={yearly}
            onClick={() => setYearly(true)}
            className={`relative z-10 ml-1 flex h-10 w-[164px] items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors duration-500 ${yearly ? "text-white" : "text-ink"}`}
          >
            Yearly
            <span className="rounded-full bg-lime px-2 py-0.5 text-xs leading-4 font-semibold text-ink">−2 months</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div
          ref={rail.ref}
          className="no-bar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0"
          data-stagger="0.12"
        >
          {plans.map((p) => {
            const f = p.featured;
            return (
              <article
                key={p.name}
                className={`flex w-[86%] max-w-[420px] shrink-0 snap-start flex-col gap-7 rounded-[24px] p-6 transition-transform duration-700 ease-[var(--ease-out-soft)] sm:w-[60%] lg:hover:-translate-y-2 md:w-[46%] lg:min-h-[566px] lg:w-auto lg:max-w-none lg:p-8 ${
                  f ? "bg-forest" : "bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className={`font-display text-[36px] leading-9 uppercase ${f ? "text-white" : "text-ink"}`}>{p.name}</h3>
                  {f && <span className="rounded-full bg-lime px-3 py-1.5 text-xs leading-4 font-semibold text-ink">Most popular</span>}
                </div>
                <div className="flex items-end gap-1.5">
                  <Price value={yearly ? p.monthly * 10 : p.monthly} featured={f} />
                  <span className={`pb-0.5 leading-7 ${f ? "text-mist" : "text-muted"}`}>/ {yearly ? "year" : "month"}</span>
                </div>
                <p className={`leading-6 ${f ? "text-mist" : "text-muted"}`}>{p.blurb}</p>
                <div className={`h-0.5 ${f ? "bg-forest-line" : "bg-line"}`} />
                <ul className="flex flex-1 flex-col gap-3.5">
                  {p.features.map((x) => (
                    <li key={x} className={`flex items-center gap-3 leading-6 ${f ? "text-white" : "text-ink"}`}>
                      <span className={`flex size-6 shrink-0 items-center justify-center rounded-full ${f ? "bg-lime text-ink" : "bg-sand text-ink"}`}>
                        <CheckOutline18 width={16} height={16} />
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
                <Button to={`/membership?plan=${p.name.toLowerCase()}#join`} variant={f ? "primary" : "dark"} className="self-start">
                  Join {p.name}
                </Button>
              </article>
            );
          })}
        </div>
        <div className="lg:hidden">
          <RailArrows {...rail} label="plan" />
        </div>
      </div>
    </div>
  );
}

export function Membership() {
  return (
    <section className="section-y bg-sand">
      <div className="wrap">
        <Plans />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 09 · Player stories                                                 */
/* ------------------------------------------------------------------ */

export function Stories() {
  const rail = useRail<HTMLDivElement>();
  return (
    <section className="section-y bg-white">
      <div className="wrap flex flex-col gap-12 lg:flex-row lg:gap-20">
        <div className="flex flex-col gap-10 lg:w-[400px] lg:shrink-0 lg:gap-12 desk:w-[440px]">
          <div className="flex flex-col gap-5">
            <Eyebrow>Player stories</Eyebrow>
            <Heading lead="From first rally to" accent="first trophy" className="leading-[0.945]!" />
          </div>
          <div className="flex flex-col gap-4" data-reveal data-delay="0.15">
            <div className="flex items-center gap-3">
              <span className="font-display text-[64px] leading-[60px] text-ink" data-count>
                4.9
              </span>
              <span className="flex flex-col gap-1">
                <span className="flex gap-0.5 text-forest" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, i) => (
                    <StarGlyph18 key={i} width={16} height={16} />
                  ))}
                </span>
                <span className="text-sm leading-5 text-muted">612 Google reviews</span>
              </span>
            </div>
            <RailArrows {...rail} label="story" />
          </div>
        </div>

        {/* [horizontal-scroll] Story cards */}
        <div ref={rail.ref} className="no-bar flex min-w-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto md:gap-6" data-stagger="0.12" data-cursor="Drag">
          {stories.map((s, i) => (
            <figure
              key={s.name}
              className={`flex min-h-[440px] w-[88%] shrink-0 snap-start flex-col justify-between gap-8 rounded-[24px] p-7 sm:w-[388px] lg:h-[480px] lg:w-[calc((100%-24px)/2)] lg:p-8 ${
                i % 2 === 0 ? "bg-lime" : "bg-sand"
              }`}
            >
              <span className="font-display text-[96px] leading-16 text-forest" aria-hidden="true">
                “
              </span>
              <blockquote className="text-xl leading-8 font-medium tracking-[-0.01em] text-ink lg:text-[22px]">{s.quote}</blockquote>
              <figcaption className="flex items-center gap-3.5 border-t-2 border-ink/12 pt-5">
                <img src={s.avatar} alt="" width={48} height={48} loading="lazy" className="size-12 rounded-full object-cover" />
                <span className="flex flex-col gap-0.5">
                  <span className="leading-6 font-semibold text-ink">{s.name}</span>
                  <span className="text-sm leading-5 text-muted">{s.meta}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
