import type { ComponentType, SVGProps } from "react";
import { amenities, img, steps, focusStyle } from "../data/site";
import {
  BoltOutline18,
  CheckOutline18,
  ChartColumnOutline18,
  ClockOutline18,
  TargetOutline18,
  TrophyOutline18,
  VideoOutline18,
} from "../components/icons";
import { Wave } from "../components/rail";
import { Button, Eyebrow, Heading } from "../components/ui";

const stepIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  target: TargetOutline18,
  video: VideoOutline18,
  bolt: BoltOutline18,
  trophy: TrophyOutline18,
};

/* ------------------------------------------------------------------ */
/* 05 · The Overspin method                                            */
/* ------------------------------------------------------------------ */

export function Method() {
  return (
    <section className="section-y relative isolate overflow-hidden bg-forest">
      <Wave className="-z-10" />
      <div className="wrap flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-[42px]">
        {/* [parallax 0.9] Racket close-up */}
        <div
          className="relative flex h-[520px] flex-col justify-end overflow-hidden rounded-[24px] p-5 sm:p-6 md:h-[640px] lg:h-[680px] lg:w-[440px] lg:shrink-0 desk:w-[520px]"
          data-parallax-img="0.9"
          data-clip
        >
          <img
            src={img.methodRacket}
            alt="Player holding a racket up to the camera"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover object-[50%_35%]"
            data-parallax-target
          />
          {/* [parallax 1.15] Session chip */}
          <div className="relative flex items-center gap-3.5 self-start rounded-[20px] bg-white py-3.5 pr-5 pl-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.25)]" data-parallax="1.15">
            <span className="flex size-11 items-center justify-center rounded-full bg-lime text-ink">
              <ChartColumnOutline18 />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-sm leading-5 text-muted">Session score</span>
              <span className="leading-6 font-semibold text-ink">94 / 100 · serve +6 km/h</span>
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-start gap-12">
          <div className="flex flex-col gap-5">
            <Eyebrow tone="light">The Overspin method</Eyebrow>
            <Heading lead="Measured on court," accent="mastered in matches" accentClass="block text-lime" className="text-white" />
            <p className="text-lg leading-7 text-mist" data-reveal data-delay="0.15">
              Four steps every member goes through, whether you play once a week or twice a day.
            </p>
          </div>

          <ol className="grid w-full gap-0.5 sm:grid-cols-2" data-stagger="0.12">
            {steps.map((s) => {
              const Icon = stepIcons[s.icon];
              return (
                <li key={s.n} className="group flex flex-col gap-4 rounded-[20px] p-5 transition-colors duration-500 hover:bg-white/5 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-full border-2 border-lime/50 text-lime transition-colors duration-500 group-hover:bg-lime group-hover:text-ink">
                      <Icon />
                    </span>
                    <span className="text-sm leading-5 font-medium text-mist">{s.n}</span>
                  </div>
                  <h3 className="font-display text-[36px] leading-9 whitespace-nowrap text-white uppercase">{s.title}</h3>
                  <p className="leading-[26px] text-mist">{s.body}</p>
                </li>
              );
            })}
          </ol>

          <div data-reveal>
            <Button to="/book">Book your assessment</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 06 · Courts & facilities (bento)                                    */
/* ------------------------------------------------------------------ */

function Tile({ src, alt, speed, className = "", children, delay }: { src: string; alt: string; speed: number; className?: string; children?: React.ReactNode; delay?: number }) {
  return (
    <div className={`group relative overflow-hidden rounded-[24px] ${className}`} data-parallax-img={speed} data-clip data-delay={delay}>
      <img src={src} style={focusStyle(src)} alt={alt} loading="lazy" decoding="async" className="zoom-img absolute inset-0 size-full object-cover" data-parallax-target />
      {children}
    </div>
  );
}

export function Courts({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section className="section-y bg-sand">
      <div className="wrap flex flex-col gap-12 lg:gap-16">
        {showHeader && (
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-5 lg:w-[793px]">
              <Eyebrow>Courts & facilities</Eyebrow>
              <Heading lead="Eight courts," accent="one riverside club" tail="in Valencia" />
            </div>
            <div data-reveal data-delay="0.2">
              <Button to="/book" variant="dark">
                Book a court
              </Button>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4 md:gap-6">
          <div className="flex flex-col gap-4 md:gap-6 lg:flex-row">
            {/* [parallax 0.9] Clay courts aerial */}
            <Tile src={img.clayAerial} alt="Aerial view of a red clay court between trees" speed={0.9} className="flex h-[400px] flex-col justify-end p-6 md:h-[480px] lg:flex-1 lg:p-7">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(5,20,15,0)] to-[rgba(5,20,15,0.7)]" />
              <p className="relative font-display text-[40px] leading-[48px] text-white uppercase md:text-[48px]">6 red clay courts</p>
              <p className="relative leading-6 text-white/80">Imported Spanish clay, resurfaced every spring</p>
            </Tile>

            <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:flex lg:h-[480px] lg:w-[340px] lg:shrink-0 lg:flex-col desk:w-[384px]">
              <div className="@container flex min-h-[220px] flex-col justify-between rounded-[24px] bg-lime p-7 lg:flex-1" data-reveal data-delay="0.1">
                <p className="t-eyebrow flex items-center gap-2.5 text-ink">
                  <ClockOutline18 width={20} height={20} /> Open every day
                </p>
                {/* [count-up] Hours */}
                <p className="font-display text-[clamp(36px,19.5cqw,64px)] leading-[0.94] whitespace-nowrap text-ink uppercase">
                  <span data-count>7</span> am – <span data-count>11</span> pm
                </p>
              </div>
              {/* [parallax 1.05] Ball on clay line */}
              <Tile src={img.ballClay} alt="Tennis ball resting on a clay court line" speed={1.05} className="h-[220px] lg:h-auto lg:flex-1" delay={0.15} />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {/* [parallax 0.95] Hard court aerial */}
            <Tile src={img.hardAerial} alt="Aerial view of players on a green hard court" speed={0.95} className="h-[300px] lg:h-[360px]" />
            {/* [parallax 0.9] Practice court with ball basket */}
            <Tile src={img.practice} alt="Practice court scattered with tennis balls" speed={0.9} className="h-[300px] lg:h-[360px]" delay={0.1} />
            <div className="flex flex-col justify-center gap-5 rounded-[24px] bg-forest p-7 md:col-span-2 lg:col-span-1 lg:h-[360px]" data-reveal data-delay="0.2">
              <h3 className="font-display text-[36px] leading-9 text-white uppercase">Also at the club</h3>
              <ul className="flex flex-col gap-5">
                {amenities.map((a) => (
                  <li key={a} className="flex items-center gap-3 leading-6 text-white">
                    <CheckOutline18 width={20} height={20} className="shrink-0 text-lime" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
