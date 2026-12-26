import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { coaches, faqs, img, programs, site } from "../data/site";
import { BallTennisOutline18, CalendarOutline18, CheckOutline18, ClockOutline18, GridOutline18, MapPinOutline18, PhoneOutline18, UserOutline18 } from "../components/icons";
import { ContactFields, Field, useContact } from "../components/ContactFields";
import { Wave } from "../components/rail";
import { Button, Eyebrow, Heading } from "../components/ui";

/* ------------------------------------------------------------------ */
/* 10 · Book a court — a working (front-end) booking widget             */
/* ------------------------------------------------------------------ */

/** The next seven days, starting today, so a past date is never offered. */
const days = Array.from({ length: 7 }, (_, i) => {
  const t = new Date();
  t.setHours(12, 0, 0, 0);
  t.setDate(t.getDate() + i);
  return {
    d: i === 0 ? "Today" : t.toLocaleDateString("en-GB", { weekday: "short" }),
    n: t.getDate(),
    m: t.toLocaleDateString("en-GB", { month: "short" }),
    month: t.toLocaleDateString("en-GB", { month: "long", year: "numeric" }),
  };
});
const monthLabel = days[0].month === days[6].month ? days[0].month : `${days[0].m} – ${days[6].month}`;
const times = ["07:00", "08:00", "09:00", "10:00", "17:00", "18:00", "19:00", "20:00"];
const surfaces = ["Red clay", "Hard court"] as const;

/** Deterministic "already booked" slots so every day/surface looks different but stable. */
const isBooked = (day: number, surface: number, t: number) => (day * 7 + surface * 3 + t * 5) % 4 === 1 || (day === 2 && surface === 0 && (t === 1 || t === 3 || t === 6));

const label = "t-eyebrow flex items-center gap-2.5 text-mist";
const select = "h-full w-full min-w-0 cursor-pointer truncate bg-transparent text-base text-white outline-none [&>option]:text-ink";

export function BookingWidget() {
  const [params] = useSearchParams();
  const [day, setDay] = useState(1);
  const [surface, setSurface] = useState(0);
  const [time, setTime] = useState<number | null>(5);
  const [coach, setCoach] = useState(() => (coaches.some((c) => c.slug === params.get("coach")) ? params.get("coach")! : ""));
  const [program, setProgram] = useState(() => (programs.some((p) => p.slug === params.get("program")) ? params.get("program")! : ""));
  const [sent, setSent] = useState<null | { name: string; email: string; phone: string; summary: string }>(null);
  const contact = useContact();

  // Today's slots that have already started can't be booked either.
  const booked = useMemo(() => times.map((t, i) => isBooked(day, surface, i) || (day === 0 && parseInt(t) <= new Date().getHours())), [day, surface]);
  const chosen = time !== null && !booked[time] ? time : null;
  const court = surface === 0 ? `Clay court ${((day + (chosen ?? 0)) % 6) + 1}` : `Hard court ${((day + (chosen ?? 0)) % 2) + 1}`;
  const coachName = coaches.find((c) => c.slug === coach)?.name;
  const programName = programs.find((p) => p.slug === program)?.title;
  const summary = `${days[day].d} ${days[day].n} ${days[day].m} ·${chosen !== null ? times[chosen] : "pick a time"} · ${court}${programName ? ` · ${programName}` : ""}${coachName ? ` · with ${coachName}` : ""}`;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (chosen === null) return;
    if (!contact.validate()) {
      document.getElementById("bk-details")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setSent({ ...contact.values, name: contact.values.name.trim(), summary });
  };

  const again = () => {
    setSent(null);
    contact.reset();
  };

  if (sent)
    return (
      <div className="flex flex-col items-start gap-6 rounded-[24px] border-2 border-lime/40 bg-white/4 p-6 backdrop-blur-sm sm:p-8" role="status" aria-live="polite">
        <span className="flex size-14 items-center justify-center rounded-full bg-lime text-ink">
          <CheckOutline18 width={26} height={26} />
        </span>
        <div className="flex flex-col gap-2">
          <p className="font-display text-[40px] leading-[44px] text-white uppercase">Request received, {sent.name.split(" ")[0]}</p>
          <p className="text-lg leading-7 font-semibold text-lime">{sent.summary}</p>
        </div>
        <p className="max-w-[560px] leading-[26px] text-mist">
          We’re holding the slot for 15 minutes. A confirmation is on its way to <span className="text-white">{sent.email}</span>, and we’ll text{" "}
          <span className="text-white">{sent.phone}</span> if anything changes.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button onClick={again}>Book another slot</Button>
          <Button href={site.phoneHref} variant="ghost">
            Call the club
          </Button>
        </div>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-7 rounded-[24px] border-2 border-white/10 bg-white/4 p-5 backdrop-blur-sm sm:p-7" data-reveal data-delay="0.1">
      <fieldset className="flex flex-col gap-3.5">
        <legend className={`${label} mb-3.5`}>
          <CalendarOutline18 width={20} height={20} className="text-lime" /> {monthLabel}
        </legend>
        <div className="grid grid-cols-7 gap-1.5 sm:gap-3 md:gap-4">
          {days.map((x, i) => {
            const on = i === day;
            return (
              <button
                key={x.n}
                type="button"
                aria-pressed={on}
                aria-label={`${x.d} ${x.n} ${x.month}`}
                onClick={() => setDay(i)}
                className={`flex h-16 w-full max-w-[76px] flex-col items-center justify-center gap-1 justify-self-center rounded-xl sm:aspect-square sm:h-auto sm:gap-0.5 transition-[background-color,border-color,color,scale] duration-300 active:scale-95 sm:rounded-2xl ${
                  on ? "bg-lime text-ink" : "border-2 border-white/12 text-white hover:border-white/40"
                }`}
              >
                <span className={`text-[10px] leading-3 sm:text-xs sm:leading-4 ${on ? "text-ink" : "text-mist"}`}>{x.d}</span>
                <span className="font-display text-xl leading-6 sm:text-[28px] sm:leading-8">{x.n}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="flex flex-wrap items-center gap-3.5">
        <legend className="sr-only">Surface</legend>
        <span className={`${label} basis-full sm:basis-auto sm:flex-1`} aria-hidden="true">
          <GridOutline18 width={20} height={20} className="text-lime" /> Surface
        </span>
        {surfaces.map((s, i) => (
          <button
            key={s}
            type="button"
            aria-pressed={surface === i}
            onClick={() => setSurface(i)}
            className={`rounded-full px-4 py-3 text-sm leading-5 font-medium transition-colors duration-300 ${
              surface === i ? "bg-lime text-ink" : "border-2 border-white/20 text-white hover:border-white/50"
            }`}
          >
            {s}
          </button>
        ))}
      </fieldset>

      <fieldset className="flex flex-col gap-3.5">
        <legend className={`${label} mb-3.5`}>
          <ClockOutline18 width={20} height={20} className="text-lime" /> Available times · 60 min
        </legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-x-4 md:gap-y-3.5 desk:gap-x-[46px]">
          {times.map((t, i) => {
            const b = booked[i];
            const on = chosen === i;
            return (
              <button
                key={t}
                type="button"
                disabled={b}
                aria-pressed={on}
                aria-label={b ? `${t}, booked` : t}
                onClick={() => setTime(i)}
                className={`h-12 rounded-full text-sm leading-5 font-medium transition-[background-color,border-color,color] duration-300 ${
                  b
                    ? "cursor-not-allowed border-2 border-white/8 text-white/32 line-through"
                    : on
                      ? "bg-lime text-ink"
                      : "border-2 border-white/20 text-white hover:border-white/50"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="h-0.5 bg-white/10" />

      <fieldset id="bk-details" className="flex flex-col gap-4">
        <legend className={`${label} mb-4`}>
          <UserOutline18 width={20} height={20} className="text-lime" /> Your details
        </legend>
        <ContactFields c={contact} idPrefix="bk" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="bk-program" label="Program (optional)" icon={<BallTennisOutline18 />}>
            <select id="bk-program" value={program} onChange={(e) => setProgram(e.target.value)} className={select}>
              <option value="">No program, just a court</option>
              {programs.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.title} · {p.tag}
                </option>
              ))}
            </select>
          </Field>
          <Field id="bk-coach" label="Coach (optional)" icon={<UserOutline18 />}>
            <select id="bk-coach" value={coach} onChange={(e) => setCoach(e.target.value)} className={select}>
              <option value="">No coach — court only</option>
              {coaches.map((c) => (
                <option key={c.slug} value={c.slug}>
                  Lesson with {c.name} · {c.rates[0].price}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <p className="text-sm leading-5 text-mist">We only use these to confirm your booking and reach you if anything changes.</p>
      </fieldset>

      <div className="h-0.5 bg-white/10" />

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-0.5">
          <p className="leading-6 font-semibold text-white">{summary}</p>
          <p className="text-sm leading-5 text-mist">€24 members · €32 guests · rackets free</p>
        </div>
        <Button type="submit" disabled={chosen === null} className="self-start sm:self-auto">
          Confirm booking
        </Button>
      </div>
    </form>
  );
}

export function Booking() {
  return (
    <section className="section-y relative isolate overflow-hidden bg-deep">
      <Wave className="-z-10" />
      <div className="wrap flex flex-col gap-12 lg:gap-20">
        <div className="flex flex-col gap-5">
          <Eyebrow tone="light">Court booking</Eyebrow>
          <Heading lead="Book a tennis court in Valencia" accent="in a minute" accentClass="text-lime" className="text-white" />
        </div>
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-20">
        <div className="flex min-w-0 flex-1 flex-col">
          <BookingWidget />
        </div>

        {/* [parallax 0.85] Racket and bottle on clay */}
        <div
          className="relative flex min-h-[520px] flex-col justify-end overflow-hidden rounded-[24px] p-5 sm:p-6 lg:w-[400px] lg:shrink-0 desk:w-[480px]"
          data-parallax-img="0.85"
          data-clip
        >
          <img src={img.bookingRacket} alt="Racket and water bottle resting on a clay court" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" data-parallax-target />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(5,20,15,0)] to-[rgba(5,20,15,0.5)]" />
          {/* [parallax 1.1] Address chip */}
          <a
            href="https://maps.google.com/?q=Passeig+de+l'Albereda+42+Valencia"
            target="_blank"
            rel="noreferrer noopener"
            className="group relative flex items-center gap-3 rounded-[20px] bg-white py-3.5 pr-5 pl-3.5"
            data-parallax="1.1"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-lime text-ink transition-transform duration-500 group-hover:-translate-y-0.5">
              <MapPinOutline18 />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="leading-6 font-semibold text-ink">Overspin Club, Jardí del Túria</span>
              <span className="text-sm leading-5 text-muted">Passeig de l’Albereda 42, 46010 Valencia</span>
            </span>
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 11 · FAQ                                                           */
/* ------------------------------------------------------------------ */

export function Faq() {
  const rows: (typeof faqs)[] = [];
  for (let i = 0; i < faqs.length; i += 2) rows.push(faqs.slice(i, i + 2));
  return (
    <section className="section-y bg-sand">
      <div className="wrap flex flex-col gap-12 lg:gap-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-5 lg:w-[875px]">
            <Eyebrow>FAQ</Eyebrow>
            <Heading lead="Tennis lessons in Valencia" accent="what players ask first" accentClass="block text-forest" />
          </div>
          <div className="flex flex-col gap-3 lg:w-[300px]" data-reveal data-delay="0.2">
            <p className="leading-[26px] text-muted">Still unsure? Our front desk answers within the hour.</p>
            <a href={site.phoneHref} className="u-link flex items-center gap-2 self-start font-semibold text-forest">
              <PhoneOutline18 width={20} height={20} /> {site.phone}
            </a>
          </div>
        </div>

        <div>
          <div className="h-0.5 bg-line" data-line />
          {rows.map((row, r) => (
            <div key={r}>
              <div className="grid gap-8 py-9 lg:grid-cols-2 lg:gap-20">
                {row.map((f, i) => {
                  const n = r * 2 + i + 1;
                  return (
                    <div key={f.q} className="flex gap-6" data-reveal data-delay={i * 0.1}>
                      <span className="w-5 shrink-0 text-sm leading-7 font-medium text-ghost">{String(n).padStart(2, "0")}</span>
                      <div className="flex flex-col gap-3">
                        <h3 className="text-xl leading-7 font-semibold text-ink">{f.q}</h3>
                        <p className="leading-[26px] text-muted">{f.a}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="h-0.5 bg-line" data-line />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
