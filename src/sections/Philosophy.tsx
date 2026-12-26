import type { ReactNode } from "react";
import { img, programs, focusStyle } from "../data/site";
import { useRail, RailArrows } from "../components/rail";
import { ArrowCircle, Eyebrow, Heading, TLink } from "../components/ui";

/* ------------------------------------------------------------------ */
/* 03 · Philosophy                                                     */
/* ------------------------------------------------------------------ */

export function Philosophy() {
  return (
    <section className="section-y bg-sand">
      <div className="wrap flex flex-col gap-12 lg:gap-[72px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-20">
          <div className="flex flex-col gap-5 lg:w-[280px] lg:shrink-0">
            <Eyebrow>Our philosophy</Eyebrow>
            <p className="max-w-[320px] leading-[26px] text-muted" data-reveal data-delay="0.1">
              A Valencia tennis academy for players who want a plan, not just a hitting partner.
            </p>
          </div>
          {/* H2 [split-reveal] Statement */}
          <p className="t-statement flex-1 text-ink" data-split="scrub">
            We don’t run drills for the sake of drills. Every session starts with your match data —{" "}
            <span className="text-ghost">and ends with one shot you’ll hit better on Saturday.</span>
          </p>
        </div>

        <div className="flex flex-col gap-6 md:flex-row">
          {/* [parallax 0.9] Player at net on green court */}
          <div className="relative h-[420px] overflow-hidden rounded-[24px] md:h-[480px] md:flex-1 lg:h-[560px]" data-parallax-img="0.9" data-clip>
            <img
              src={img.philosophy}
              alt="Junior player standing at the net on a green court"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover object-[50%_20%]"
              data-parallax-target
            />
          </div>

          <div className="flex flex-col justify-between gap-10 rounded-[24px] bg-forest p-7 md:w-[340px] md:shrink-0 lg:w-[384px] lg:p-9" data-reveal data-delay="0.15">
            <div className="flex flex-col gap-3">
              <p className="t-eyebrow text-mist">Members after 12 weeks</p>
              {/* [count-up] Value */}
              <p className="font-display text-[96px] leading-[1.15] text-lime uppercase lg:text-[112px] lg:leading-[144px]" data-count>
                +18%
              </p>
              <p className="text-lg leading-7 text-white">more first-serve points won, measured on court with our tracking cameras.</p>
            </div>
            <div className="flex items-center gap-3.5">
              <div className="flex">
                {img.avatars.map((a, i) => (
                  <img key={a} src={a} alt="" width={40} height={40} className={`size-10 rounded-full ring-2 ring-forest ${i ? "-ml-3" : ""}`} />
                ))}
              </div>
              <p className="text-sm leading-5 text-mist">
                Based on 340 member
                <br />
                assessments in 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 04 · Programs                                                       */
/* ------------------------------------------------------------------ */

/** Heading row and program cards. Desktop arrows sit in the heading row, phone and tablet arrows below the cards. */
export function ProgramRail({ heading, intro }: { heading: ReactNode; intro?: string }) {
  const rail = useRail<HTMLDivElement>();
  return (
    <div className="flex flex-col gap-12 lg:gap-16">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-5 lg:w-[707px]">{heading}</div>
        <div className="flex flex-col gap-6 lg:max-w-[380px]">
          {intro && (
            <p className="max-w-[380px] leading-[26px] text-muted" data-reveal data-delay="0.2">
              {intro}
            </p>
          )}
          <div className="hidden lg:block">
            <RailArrows {...rail} label="program" />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        {/* The 6px inset on desktop keeps the focus ring visible inside the scroller. */}
        <div
          ref={rail.ref}
          className="no-bar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 md:-mx-8 md:scroll-px-8 md:px-8 lg:-m-1.5 lg:scroll-px-1.5 lg:gap-6 lg:p-1.5"
          data-stagger="0.12"
        >
          {programs.map((p) => (
            <TLink
              key={p.slug}
              to={`/programs#${p.slug}`}
              data-cursor="Explore"
              className="group relative flex h-[480px] w-[82%] max-w-[420px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[24px] p-6 sm:w-[60%] md:h-[520px] md:w-[46%] lg:h-[560px] lg:w-[calc((100%-48px)/3)] lg:max-w-none"
            >
              {/* [parallax 0.95] Program card */}
              <div className="absolute inset-0 -z-0 overflow-hidden" data-parallax-img="0.95" aria-hidden="true">
                <img src={p.image} style={focusStyle(p.image)} alt="" loading="lazy" decoding="async" className="zoom-img absolute inset-0 size-full object-cover" data-parallax-target />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(5,20,15,0)] to-[rgba(5,20,15,0.82)]" />

              <div className="relative flex items-center justify-between">
                <span className="rounded-full border-2 border-white/24 bg-white/16 px-3.5 py-2 text-sm leading-5 font-medium text-white backdrop-blur-[8px]">
                  {p.tag}
                </span>
                <span className="text-sm leading-5 font-medium text-white/72">{p.n}</span>
              </div>
              <div className="relative flex flex-col gap-4">
                <h3 className="font-display text-[36px] leading-[52px] text-white uppercase lg:text-[40px]">{p.title}</h3>
                <p className="leading-6 text-white/80">{p.meta}</p>
                <div className="flex items-center justify-between border-t-2 border-white/24 pt-4">
                  <span className="font-semibold text-lime">{p.price}</span>
                  <ArrowCircle size={44} className="bg-white text-ink transition-colors duration-500 group-hover:bg-lime" />
                </div>
              </div>
            </TLink>
          ))}
        </div>
        <div className="lg:hidden">
          <RailArrows {...rail} label="program" />
        </div>
      </div>
    </div>
  );
}

export function Programs() {
  return (
    <section className="section-y bg-white">
      <div className="wrap">
        <ProgramRail
          heading={
            <>
              <Eyebrow>Programs</Eyebrow>
              <Heading lead="Tennis lessons in Valencia" accent="for every level" />
            </>
          }
          intro="From a six-year-old’s first forehand to a junior chasing an ITF ranking — choose a track, and we’ll match you with the right coach and court time."
        />
      </div>
    </section>
  );
}
