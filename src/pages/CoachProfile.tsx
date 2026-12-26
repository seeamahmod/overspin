import { useParams } from "react-router-dom";
import { coaches, programs, site, focusStyle } from "../data/site";
import { ArrowCircle, Button, Eyebrow, Heading, TLink } from "../components/ui";
import { CalendarOutline18, CheckOutline18, MapPinOutline18 } from "../components/icons";
import { NotFound } from "./index";

/* ------------------------------------------------------------------ */
/* /coaches/:slug — a coach's full profile                             */
/* ------------------------------------------------------------------ */

export function CoachProfile() {
  const { slug } = useParams();
  const c = coaches.find((x) => x.slug === slug);
  if (!c) return <NotFound />;
  const at = coaches.indexOf(c);
  const others = [1, 2, 3].map((n) => coaches[(at + n) % coaches.length]);
  const leads = programs.filter((p) => c.programs.includes(p.slug));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-deep pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div className="wrap flex flex-col gap-12 lg:flex-row lg:items-end lg:gap-20">
          <div className="flex flex-1 flex-col items-start gap-7">
            <nav aria-label="Breadcrumb" className="t-eyebrow flex flex-wrap items-center gap-2 text-white/70">
              <TLink to="/" className="u-link hover:text-white">
                Home
              </TLink>
              <span aria-hidden="true">/</span>
              <TLink to="/coaches" className="u-link hover:text-white">
                Coaches
              </TLink>
              <span aria-hidden="true">/</span>
              <span className="text-lime">{c.name}</span>
            </nav>
            <p className="t-eyebrow text-mist" data-reveal>
              {c.title} · at Overspin since {c.since}
            </p>
            <h1 className="font-display text-[clamp(80px,10vw,144px)] leading-[0.95] text-white uppercase" data-split="chars">
              {c.first}
              <br />
              <span className="text-lime">{c.last}</span>
            </h1>
            <p className="max-w-[560px] text-lg leading-7 text-white/86" data-reveal data-delay="0.2">
              {c.lead}
            </p>
            <ul className="flex flex-wrap gap-2" data-reveal data-delay="0.3" aria-label="Languages">
              {c.languages.map((l) => (
                <li key={l} className="rounded-full border-2 border-white/16 px-3.5 py-1.5 text-sm font-medium text-white">
                  {l}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3" data-reveal data-delay="0.35">
              <Button to={`/book?coach=${c.slug}`}>Book a lesson with {c.first}</Button>
              <Button href={site.phoneHref} variant="ghost">
                Call the club
              </Button>
            </div>
          </div>

          <div
            className="relative mx-auto flex aspect-[3/4] w-full max-w-[480px] flex-col justify-end overflow-hidden rounded-[24px] p-5 lg:mx-0 lg:w-[420px] lg:shrink-0 desk:w-[480px]"
            data-parallax-img="0.95"
            data-clip
          >
            <img src={c.image} style={focusStyle(c.image)} alt={`Portrait of ${c.name}`} fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover object-[50%_25%]" data-parallax-target />
            <div className="relative flex items-center gap-2.5 self-start rounded-full bg-white py-2.5 pr-4 pl-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.2)]" data-parallax="1.1">
              <span className="flex size-7 items-center justify-center rounded-full bg-lime text-ink">
                <CheckOutline18 width={16} height={16} />
              </span>
              <span className="text-sm leading-5 font-medium text-ink">{c.status}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-lime">
        <div className="wrap grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4 lg:py-12" data-stagger="0.08">
          {c.stats.map(([v, l]) => (
            <div key={l} className="flex flex-col gap-1 border-l-2 border-ink/15 pl-5">
              <span className="font-display text-[48px] leading-[52px] text-ink lg:text-[64px] lg:leading-[64px]" data-count>
                {v}
              </span>
              <span className="text-sm leading-5 text-ink/70">{l}</span>
            </div>
          ))}
          <div className="flex flex-col gap-1 border-l-2 border-ink/15 pl-5">
            <span className="font-display text-[48px] leading-[52px] text-ink lg:text-[64px] lg:leading-[64px]">{c.since}</span>
            <span className="text-sm leading-5 text-ink/70">joined Overspin</span>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section-y bg-white">
        <div className="wrap flex flex-col gap-12 lg:flex-row lg:gap-20">
          <div className="flex flex-col gap-5 lg:w-[280px] lg:shrink-0">
            <Eyebrow>About {c.first}</Eyebrow>
            <p className="flex items-start gap-2 leading-[26px] text-muted" data-reveal>
              <MapPinOutline18 className="mt-1 shrink-0 text-forest" /> {c.based}
            </p>
          </div>
          <div className="flex flex-1 flex-col gap-10">
            <blockquote className="t-statement text-ink" data-split="scrub">
              “{c.quote}”
            </blockquote>
            <div className="grid gap-6 text-lg leading-8 text-muted md:grid-cols-2 md:gap-x-10">
              {c.about.map((p, i) => (
                <p key={i} className={i === 0 ? "md:col-span-2 text-ink" : ""} data-reveal data-delay={i * 0.08}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Specialties + coaching focus */}
      <section className="section-y bg-sand">
        <div className="wrap flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-5 lg:w-[760px]">
              <Eyebrow>How {c.first} coaches</Eyebrow>
              <Heading lead="What a session" accent={`with ${c.first} looks like`} />
            </div>
            <ul className="flex max-w-[520px] flex-wrap gap-2" data-stagger="0.04" aria-label="Specialties">
              {c.specialties.map((s) => (
                <li key={s} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 md:grid-cols-3 md:gap-6" data-stagger="0.1">
            {c.focus.map((f, i) => (
              <article key={f.title} className="flex flex-col gap-5 rounded-[24px] bg-white p-7 transition-transform duration-700 ease-[var(--ease-out-soft)] hover:-translate-y-2 lg:p-8">
                <span className="font-display text-[56px] leading-[56px] text-forest">0{i + 1}</span>
                <h3 className="font-display text-[32px] leading-9 text-ink uppercase">{f.title}</h3>
                <p className="leading-[26px] text-muted">{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Career timeline */}
      <section className="section-y bg-forest">
        <div className="wrap flex flex-col gap-12 lg:flex-row lg:gap-20">
          <div className="flex flex-col gap-5 lg:sticky lg:top-32 lg:w-[400px] lg:shrink-0 lg:self-start">
            <Eyebrow tone="light">Career</Eyebrow>
            <Heading lead="The road" accent="to Overspin" accentClass="block text-lime" className="text-white" />
          </div>
          <ol className="relative flex flex-1 flex-col">
            <span className="absolute top-2 bottom-2 left-[7px] w-0.5 origin-top bg-white/12" aria-hidden="true" />
            {c.career.map((e, i) => (
              <li key={e.year} className="relative flex gap-6 pb-10 last:pb-0 md:gap-10" data-reveal data-delay={i * 0.05}>
                <span className={`relative z-10 mt-2 size-4 shrink-0 rounded-full border-2 ${i === c.career.length - 1 ? "border-lime bg-lime" : "border-lime bg-forest"}`} />
                <div className="flex flex-1 flex-col gap-2 md:flex-row md:gap-10">
                  <span className="font-display text-[40px] leading-10 text-lime md:w-[110px] md:shrink-0">{e.year}</span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-xl leading-7 font-semibold text-white">{e.title}</h3>
                    <p className="leading-[26px] text-mist">{e.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Credentials + weekly schedule */}
      <section className="section-y bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              <Eyebrow>Qualifications</Eyebrow>
              <Heading lead="Certified &" accent="re-checked every year" />
            </div>
            <ul className="flex flex-col" data-stagger="0.06">
              {c.credentials.map((x) => (
                <li key={x} className="flex items-center gap-4 border-b-2 border-line py-4 leading-6 text-ink">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                    <CheckOutline18 width={16} height={16} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              <Eyebrow>On court</Eyebrow>
              <Heading lead="Where to" accent={`find ${c.first}`} />
            </div>
            <div className="overflow-hidden rounded-[24px] bg-sand" data-reveal>
              {c.week.map((w, i) => (
                <div key={w.day} className={`flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:gap-6 ${i ? "border-t-2 border-white" : ""}`}>
                  <span className="flex items-center gap-2.5 font-semibold text-ink sm:w-[160px] sm:shrink-0">
                    <CalendarOutline18 className="text-forest" /> {w.day}
                  </span>
                  <span className="leading-6 text-muted">{w.slots}</span>
                </div>
              ))}
            </div>
            <p className="text-sm leading-5 text-muted" data-reveal>
              Times change during tournament weeks — the front desk always has the latest. {site.phone}
            </p>
          </div>
        </div>
      </section>

      {/* Rates + tip */}
      <section className="section-y bg-sand">
        <div className="wrap flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col gap-5 lg:w-[760px]">
            <Eyebrow>Book {c.first}</Eyebrow>
            <Heading lead="Lessons &" accent="rates" />
          </div>
          <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {c.rates.map((r, i) => (
              <article key={r.label} className="flex flex-col justify-between gap-8 rounded-[24px] bg-white p-7" data-reveal data-delay={i * 0.08}>
                <p className="t-eyebrow text-muted">{r.label}</p>
                <div className="flex flex-col gap-1">
                  <span className="font-display text-[56px] leading-[56px] text-ink">{r.price}</span>
                  <span className="text-sm text-muted">{r.note}</span>
                </div>
              </article>
            ))}
            <article className="flex flex-col justify-between gap-6 rounded-[24px] bg-forest p-7" data-reveal data-delay="0.24">
              <p className="t-eyebrow text-lime">{c.tip.title}</p>
              <p className="leading-[26px] text-white">{c.tip.body}</p>
            </article>
          </div>
          <div className="flex flex-wrap items-center gap-4" data-reveal>
            <Button to={`/book?coach=${c.slug}`} variant="dark">
              Book a lesson with {c.first}
            </Button>
            <span className="text-muted">Your first 30-minute assessment is free.</span>
          </div>
        </div>
      </section>

      {/* Programs this coach leads */}
      {leads.length > 0 && (
        <section className="section-y bg-white">
          <div className="wrap flex flex-col gap-12">
            <div className="flex flex-col gap-5">
              <Eyebrow>Programs</Eyebrow>
              <Heading lead={`Train with ${c.first}`} accent="on a program" />
            </div>
            <div className="grid gap-6 md:grid-cols-2" data-stagger="0.1">
              {leads.map((p) => (
                <TLink key={p.slug} to={`/programs#${p.slug}`} data-cursor="Explore" className="group relative flex h-[420px] flex-col justify-end overflow-hidden rounded-[24px] p-7">
                  <img src={p.image} style={focusStyle(p.image)} alt="" loading="lazy" decoding="async" className="zoom-img absolute inset-0 size-full object-cover" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(5,20,15,0)] to-[rgba(5,20,15,0.85)]" />
                  <div className="relative flex items-end justify-between gap-6">
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-[40px] leading-[48px] text-white uppercase">{p.title}</h3>
                      <p className="text-white/80">{p.meta}</p>
                      <p className="font-semibold text-lime">{p.price}</p>
                    </div>
                    <ArrowCircle size={44} className="bg-white text-ink transition-colors duration-500 group-hover:bg-lime" />
                  </div>
                </TLink>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other coaches */}
      <section className="section-y bg-sand">
        <div className="wrap flex flex-col gap-12">
          <div className="flex items-end justify-between gap-6">
            <Heading lead="Meet the" accent="rest of the team" />
            <TLink to="/coaches" className="u-link shrink-0 font-semibold text-forest">
              All coaches
            </TLink>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-stagger="0.1">
            {others.map((o) => (
              <TLink key={o.slug} to={`/coaches/${o.slug}`} className="group flex flex-col gap-5" data-cursor="Profile">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                  <img src={o.image} style={focusStyle(o.image)} alt={`Portrait of ${o.name}`} loading="lazy" decoding="async" className="zoom-img size-full object-cover object-[50%_25%]" />
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-[32px] leading-9 text-ink uppercase">{o.name}</h3>
                    <p className="text-sm leading-5 font-semibold text-forest">{o.role}</p>
                  </div>
                  <ArrowCircle size={44} className="bg-white text-ink transition-colors duration-500 group-hover:bg-lime" />
                </div>
              </TLink>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
