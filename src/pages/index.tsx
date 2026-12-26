import { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { coaches, img, journal, plans, programs, focusStyle } from "../data/site";
import { PageHero } from "../components/PageHero";
import { Button, Eyebrow, Heading, TLink } from "../components/ui";
import { ArrowUpRightOutline18, CheckOutline18, ClockOutline18, MinusOutline18 } from "../components/icons";
import { Hero, Marquee } from "../sections/Hero";
import { Philosophy, Programs, ProgramRail } from "../sections/Philosophy";
import { Courts, Method } from "../sections/Method";
import { CoachRail, Coaches, CoachSpotlight, Membership, Plans, Stories } from "../sections/Coaches";
import { Booking, Faq } from "../sections/Booking";
import { useLenis } from "../lib/motion";
import { JoinForm } from "../sections/JoinForm";

/* ------------------------------------------------------------------ */
/* Home — the Figma page, top to bottom                                */
/* ------------------------------------------------------------------ */

export function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Philosophy />
      <Programs />
      <Method />
      <Courts />
      <Coaches />
      <Membership />
      <Stories />
      <Booking />
      <Faq />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Programs                                                            */
/* ------------------------------------------------------------------ */

function useHashScroll() {
  const { hash } = useLocation();
  const lenis = useLenis();
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (!el) return;
      lenis ? lenis.scrollTo(el, { offset: -96, duration: 1.6 }) : el.scrollIntoView({ behavior: "smooth" });
    }, 900);
    return () => clearTimeout(t);
  }, [hash, lenis]);
}

export function ProgramsPage() {
  useHashScroll();
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Tennis lessons for"
        accent="every level"
        intro="Eight tracks, one method. Every player starts with an on-court assessment, then trains one to one or in small groups matched by level — not just age."
        image={programs[2].image}
        position="50% 50%"
      >
        <Button to="/book">Book an assessment</Button>
      </PageHero>
      <Marquee />

      <section className="section-y bg-white">
        <div className="wrap">
          <ProgramRail
            heading={
              <>
                <Eyebrow>Choose your track</Eyebrow>
                <Heading lead="Eight programs," accent="one way of training" />
              </>
            }
          />
        </div>
      </section>

      <section className="section-y bg-sand">
        <div className="wrap flex flex-col gap-20 lg:gap-32">
          {programs.map((p, i) => (
            <article key={p.slug} id={p.slug} className={`flex scroll-mt-28 flex-col gap-10 lg:items-center lg:gap-20 ${i % 2 ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
              <div className="relative h-[440px] overflow-hidden rounded-[24px] sm:h-[560px] lg:h-[640px] lg:w-[560px] lg:shrink-0" data-parallax-img="0.88" data-clip>
                <img src={p.image} style={focusStyle(p.image)} alt={`${p.title} session`} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" data-parallax-target />
                <span className="absolute top-6 left-6 rounded-full border-2 border-white/24 bg-white/16 px-3.5 py-2 text-sm font-medium text-white backdrop-blur-[8px]">
                  {p.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col items-start gap-6">
                <span className="t-eyebrow text-forest" data-reveal>
                  {p.n} / {String(programs.length).padStart(2, "0")}
                </span>
                <h2 className="t-h2 text-ink" data-split>
                  {p.title}
                </h2>
                <p className="max-w-[520px] text-lg leading-7 text-muted" data-reveal>
                  {p.blurb}
                </p>
                <ul className="flex w-full flex-col" data-stagger="0.08">
                  {p.schedule.map((s) => (
                    <li key={s} className="flex items-center gap-3 border-b-2 border-line py-4 leading-6 text-ink">
                      <ClockOutline18 width={20} height={20} className="text-forest" />
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-6 pt-2" data-reveal>
                  <span className="font-display text-[32px] leading-10 text-forest uppercase">{p.price}</span>
                  <Button to={`/book?program=${p.slug}`} variant="dark">
                    Start with a free lesson
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Method />
      <Stories />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Coaches                                                             */
/* ------------------------------------------------------------------ */

export function CoachesPage() {
  const team = coaches;
  return (
    <>
      <PageHero
        eyebrow="Coaches"
        title="Former tour players,"
        accent="full-time coaches"
        intro="Every Overspin coach is RPT or PTR certified, filmed and reviewed every term, and coaches in at least two languages."
        image={coaches[3].image}
      >
        <Button to="/book">Book a private lesson</Button>
      </PageHero>

      <section className="section-y bg-white">
        <div className="wrap">
          <CoachSpotlight />
        </div>
      </section>

      <section className="section-y bg-sand">
        <div className="wrap flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col gap-5 lg:w-[760px]">
            <Eyebrow>The team</Eyebrow>
            <Heading lead="Meet the people" accent="behind every rally" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-stagger="0.1">
            {team.map((c) => (
              <TLink key={c.slug} to={`/coaches/${c.slug}`} className="group flex flex-col gap-5" data-cursor="Profile">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                  <img src={c.image} style={focusStyle(c.image)} alt={`Portrait of ${c.name}`} loading="lazy" decoding="async" className="zoom-img size-full object-cover object-top" />
                  <span className="absolute top-4 right-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink">{c.langs}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-[32px] leading-9 text-ink uppercase">{c.name}</h3>
                  <p className="text-sm leading-5 font-semibold text-forest">{c.role}</p>
                  <p className="leading-[26px] text-muted">{c.bio}</p>
                </div>
              </TLink>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="wrap">
          <CoachRail />
        </div>
      </section>
      <Stories />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Courts                                                              */
/* ------------------------------------------------------------------ */

export function CourtsPage() {
  return (
    <>
      <PageHero
        eyebrow="Courts & facilities"
        title="Eight courts, one"
        accent="riverside club"
        intro="Six red clay and two floodlit hard courts in the Jardí del Túria — open every day from 7 am to 11 pm."
        image={img.clayAerial}
        position="50% 45%"
      >
        <Button to="/book">Book a court</Button>
      </PageHero>
      <Courts />
      <Booking />
      <Faq />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Membership                                                          */
/* ------------------------------------------------------------------ */

const compare: Array<[string, (string | boolean)[]]> = [
  ["Court bookings", ["4 / month", "Unlimited", "Unlimited"]],
  ["Booking window", ["7 days", "14 days", "14 days"]],
  ["Adult clinics", ["1 / week", "2 / week", "—"]],
  ["Squad training", [false, false, true]],
  ["Video assessment", [false, "Quarterly", "Monthly"]],
  ["Private lessons", ["€38", "1 included", "4 included"]],
  ["Recovery lounge", [false, true, true]],
  ["Pro shop discount", ["10%", "15%", "20%"]],
];

export function MembershipPage() {
  useHashScroll();
  return (
    <>
      <PageHero
        eyebrow="Membership"
        title="Court time,"
        accent="built in"
        intro="Three plans, no joining fee and a free first lesson. Switch or pause any month from the members app."
        image={img.practice}
      >
        <Button to="/book">Try a free lesson first</Button>
      </PageHero>

      <section className="section-y bg-sand">
        <div className="wrap">
          <Plans />
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="wrap flex flex-col gap-12">
          <div className="flex flex-col gap-5">
            <Eyebrow>Compare</Eyebrow>
            <Heading lead="Every plan," accent="side by side" />
          </div>
          <div className="no-bar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" data-reveal>
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-line">
                  <th className="py-5 pr-4 text-sm font-medium text-muted" scope="col">
                    <span className="sr-only">Feature</span>
                  </th>
                  {plans.map((p) => (
                    <th key={p.name} scope="col" className={`px-4 py-5 font-display text-[28px] leading-8 uppercase ${p.featured ? "rounded-t-2xl bg-forest text-lime" : "text-ink"}`}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.map(([label, vals]) => (
                  <tr key={label} className="border-b-2 border-line">
                    <th scope="row" className="py-5 pr-4 font-semibold text-ink">
                      {label}
                    </th>
                    {vals.map((v, i) => (
                      <td key={i} className={`px-4 py-5 ${plans[i].featured ? "bg-forest text-white" : "text-muted"}`}>
                        {v === true ? (
                          <CheckOutline18 aria-label="Included" className={plans[i].featured ? "text-lime" : "text-forest"} />
                        ) : v === false ? (
                          <MinusOutline18 aria-label="Not included" className="opacity-40" />
                        ) : (
                          v
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <JoinForm />
      <Stories />
      <Faq />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Journal                                                             */
/* ------------------------------------------------------------------ */

function ArticleCard({ a, big = false }: { a: (typeof journal)[number]; big?: boolean }) {
  return (
    <TLink to={`/journal/${a.slug}`} className={`group flex flex-col gap-5 ${big ? "lg:col-span-2" : ""}`} data-cursor="Read">
      <div className={`relative overflow-hidden rounded-[24px] ${big ? "aspect-[4/3] lg:aspect-[16/10]" : "aspect-[4/3]"}`}>
        <img src={a.image} style={focusStyle(a.image)} alt="" loading="lazy" decoding="async" className="zoom-img size-full object-cover" />
        <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink">{a.tag}</span>
      </div>
      <div className="flex flex-col gap-3">
        <p className="t-eyebrow text-muted">
          {a.date} · {a.read} read
        </p>
        <h3 className={`font-display leading-[1.1] text-ink uppercase ${big ? "text-[clamp(32px,3.4vw,48px)]" : "text-[28px]"}`}>
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 group-hover:bg-[length:100%_2px]">
            {a.title}
          </span>
        </h3>
        <p className="leading-[26px] text-muted">{a.excerpt}</p>
      </div>
    </TLink>
  );
}

export function JournalPage() {
  const [first, ...rest] = journal;
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Court"
        accent="notes"
        intro="Drills, club news and the thinking behind how we coach — written by the people on court every day."
        image={img.ballClay}
        position="50% 60%"
      />
      <section className="section-y bg-white">
        <div className="wrap grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3" data-stagger="0.1">
          <ArticleCard a={first} big />
          {rest.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </div>
      </section>
    </>
  );
}

const defaultBody = [
  "Every session at Overspin starts with something we can measure. That might be a serve percentage, a footwork split time or simply how many balls you can keep in play crosscourt. We write it down, we film it, and we come back to it eight weeks later.",
  "The drills themselves are rarely new. What changes is how precisely they’re chosen. A player who misses long under pressure doesn’t need more forehands — they need more forehands at match tempo, with a target, after they’ve already moved.",
  "If you want to try it, book a free assessment. You’ll leave with one number, one goal and one drill to take to your next hit.",
];

export function ArticlePage() {
  const { slug } = useParams();
  const a = journal.find((j) => j.slug === slug);
  if (!a) return <NotFound />;
  const at = journal.indexOf(a);
  const more = [1, 2, 3].map((n) => journal[(at + n) % journal.length]);
  return (
    <>
      <PageHero eyebrow="Journal" title={a.title} intro={`${a.tag} · ${a.date} · ${a.read} read`} image={a.banner?.image ?? a.image} position={a.banner?.position} />
      <article className="section-y bg-white">
        <div className="wrap flex flex-col gap-8 lg:flex-row lg:gap-20">
          <aside className="flex flex-col gap-3 lg:w-[280px] lg:shrink-0" data-reveal>
            <Eyebrow>{a.tag}</Eyebrow>
            <p className="leading-[26px] text-muted">By the Overspin coaching team</p>
          </aside>
          <div className="flex max-w-[760px] flex-col gap-6 text-lg leading-8 text-ink">
            <p className="t-statement" data-split="scrub">
              {a.excerpt}
            </p>
            {(a.body ?? defaultBody).map((p) => (
              <p key={p} data-reveal>
                {p}
              </p>
            ))}
            <div data-reveal>
              <Button to="/book">Book a free assessment</Button>
            </div>
          </div>
        </div>
      </article>
      <section className="section-y bg-sand">
        <div className="wrap flex flex-col gap-12">
          <div className="flex items-end justify-between gap-6">
            <Heading lead="Keep" accent="reading" />
            <TLink to="/journal" className="u-link flex items-center gap-2 font-semibold text-forest">
              All articles <ArrowUpRightOutline18 />
            </TLink>
          </div>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3" data-stagger="0.1">
            {more.map((m) => (
              <ArticleCard key={m.slug} a={m} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Book + 404                                                          */
/* ------------------------------------------------------------------ */

export function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a court"
        title="Your court,"
        accent="in under a minute"
        intro="Members book fourteen days ahead, guests seven. Rackets and balls are free with every booking."
        image={img.bookingRacket}
        position="50% 66%"
      />
      <Booking />
      <Faq />
    </>
  );
}

const legal = {
  privacy: {
    title: "Privacy.",
    text: [
      "Overspin is a concept website for a tennis club that does not exist.",
      "What you type into the booking, membership and newsletter forms stays in this browser tab. It is not sent or saved, and it is gone when you reload the page.",
      "There is no analytics and no advertising. The company that hosts the website may keep short technical logs, such as IP addresses, to keep it running and safe.",
    ],
  },
  cookies: {
    title: "No cookies.",
    text: ["This website sets no cookies and stores nothing in your browser, so there is no banner to click away.", "The fonts and photos come from this website too, not from other companies."],
  },
};

export function LegalPage({ page }: { page: keyof typeof legal }) {
  return (
    <section className="flex min-h-[80svh] items-center bg-deep pt-36 pb-24">
      <div className="wrap flex flex-col items-start gap-8">
        <h1 className="t-h2 text-white">{legal[page].title}</h1>
        {legal[page].text.map((t) => (
          <p key={t} className="max-w-[640px] text-lg leading-7 text-mist">
            {t}
          </p>
        ))}
        <Button to="/">Back to home</Button>
      </div>
    </section>
  );
}

export function NotFound() {
  return (
    <section className="flex min-h-[90svh] items-center bg-deep pt-28">
      <div className="wrap flex flex-col items-start gap-8">
        <p className="font-display text-[clamp(120px,24vw,320px)] leading-[0.8] text-lime">404</p>
        <h1 className="t-h2 text-white">Out of bounds.</h1>
        <p className="max-w-[460px] text-lg leading-7 text-mist">That page went long. Let’s get you back on court.</p>
        <Button to="/">Back to home</Button>
      </div>
    </section>
  );
}
