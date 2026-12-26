import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { coaches, plans, programs, site } from "../data/site";
import { BallTennisOutline18, CalendarOutline18, CheckOutline18, UserOutline18 } from "../components/icons";
import { ContactFields, Field, useContact } from "../components/ContactFields";
import { Button, Eyebrow, Heading } from "../components/ui";

const select = "h-full w-full min-w-0 cursor-pointer truncate bg-transparent text-base text-ink outline-none";
const months = ["January 2027", "February 2027", "March 2027", "April 2027"];

/** Membership sign-up: plan + billing + how to reach you. Front-end only. */
export function JoinForm() {
  const [params] = useSearchParams();
  const fromUrl = plans.findIndex((p) => p.name.toLowerCase() === params.get("plan"));
  const [plan, setPlan] = useState(fromUrl >= 0 ? fromUrl : 1);
  const [yearly, setYearly] = useState(false);
  const [start, setStart] = useState(months[0]);
  const [program, setProgram] = useState("");
  const [coach, setCoach] = useState("");
  const [done, setDone] = useState<null | { name: string; email: string }>(null);
  const contact = useContact();

  // Clicking another plan's "Join" button while on this page updates the choice.
  useEffect(() => {
    if (fromUrl >= 0) setPlan(fromUrl);
  }, [fromUrl]);

  const p = plans[plan];
  const price = yearly ? `€${p.monthly * 10} / year` : `€${p.monthly} / month`;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!contact.validate()) return;
    setDone({ name: contact.values.name.trim(), email: contact.values.email.trim() });
  };

  return (
    <section id="join" className="section-y scroll-mt-24 bg-sand">
      <div className="wrap flex flex-col gap-12 lg:flex-row lg:gap-20">
        <div className="flex flex-col gap-6 lg:w-[440px] lg:shrink-0">
          <Eyebrow>Join Overspin</Eyebrow>
          <Heading lead="Start your" accent="membership" />
          <p className="text-lg leading-7 text-muted" data-reveal>
            Pick a plan and tell us how to reach you. The front desk confirms within the hour and books your free first lesson.
          </p>
          <ul className="flex flex-col gap-3" data-reveal data-delay="0.1">
            {["No joining fee", "Pause or switch any month", "First 30-minute lesson free"].map((x) => (
              <li key={x} className="flex items-center gap-3 text-ink">
                <span className="flex size-6 items-center justify-center rounded-full bg-lime">
                  <CheckOutline18 width={16} height={16} />
                </span>
                {x}
              </li>
            ))}
          </ul>
        </div>

        {done ? (
          <div className="flex flex-1 flex-col items-start gap-6 rounded-[24px] bg-forest p-7 sm:p-10" role="status" aria-live="polite">
            <span className="flex size-14 items-center justify-center rounded-full bg-lime text-ink">
              <CheckOutline18 width={26} height={26} />
            </span>
            <p className="font-display text-[40px] leading-[44px] text-white uppercase">Welcome aboard, {done.name.split(" ")[0]}</p>
            <p className="text-lg leading-7 font-semibold text-lime">
              {p.name} · {price} · from {start}
              {program && ` · ${program}`}
              {coach && ` · with ${coach}`}
            </p>
            <p className="max-w-[520px] leading-[26px] text-mist">
              We’ve sent the details to <span className="text-white">{done.email}</span>. The front desk will call you within the hour to book your free
              first lesson — or call us now on {site.phone}.
            </p>
            <Button
              onClick={() => {
                setDone(null);
                contact.reset();
              }}
            >
              Sign up someone else
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-1 flex-col gap-7 rounded-[24px] bg-white p-6 sm:p-8" data-reveal>
            <fieldset className="flex flex-col gap-3">
              <legend className="t-eyebrow mb-3 text-muted">Plan</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {plans.map((x, i) => (
                  <button
                    key={x.name}
                    type="button"
                    aria-pressed={plan === i}
                    onClick={() => setPlan(i)}
                    className={`flex flex-col items-start gap-1 rounded-2xl border-2 p-4 text-left transition-colors duration-300 ${
                      plan === i ? "border-forest bg-forest text-white" : "border-line text-ink hover:border-forest/40"
                    }`}
                  >
                    <span className="font-display text-2xl leading-7 uppercase">{x.name}</span>
                    <span className={`text-sm ${plan === i ? "text-lime" : "text-muted"}`}>
                      €{yearly ? x.monthly * 10 : x.monthly} / {yearly ? "year" : "month"}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm leading-5 font-medium text-muted">Billing</legend>
                <div className="flex h-[52px] rounded-2xl border-2 border-line p-1">
                  {["Monthly", "Yearly · −2 months"].map((b, i) => (
                    <button
                      key={b}
                      type="button"
                      aria-pressed={yearly === (i === 1)}
                      onClick={() => setYearly(i === 1)}
                      className={`flex-1 rounded-xl text-sm font-medium transition-colors duration-300 ${yearly === (i === 1) ? "bg-ink text-white" : "text-ink"}`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </fieldset>
              <Field id="jn-start" label="Start month" icon={<CalendarOutline18 />} tone="light">
                <select id="jn-start" value={start} onChange={(e) => setStart(e.target.value)} className={select}>
                  {months.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </Field>
              <Field id="jn-program" label="Program (optional)" icon={<BallTennisOutline18 />} tone="light">
                <select id="jn-program" value={program} onChange={(e) => setProgram(e.target.value)} className={select}>
                  <option value="">Not sure yet</option>
                  {programs.map((x) => (
                    <option key={x.slug}>{x.title}</option>
                  ))}
                </select>
              </Field>
              <Field id="jn-coach" label="Coach (optional)" icon={<UserOutline18 />} tone="light">
                <select id="jn-coach" value={coach} onChange={(e) => setCoach(e.target.value)} className={select}>
                  <option value="">No preference</option>
                  {coaches.map((x) => (
                    <option key={x.slug}>{x.name}</option>
                  ))}
                </select>
              </Field>
            </div>

            <fieldset className="flex flex-col gap-4">
              <legend className="t-eyebrow mb-3 text-muted">Your details</legend>
              <ContactFields c={contact} tone="light" idPrefix="jn" />
              <p className="text-sm leading-5 text-muted">We only use these to set up your membership and contact you about it.</p>
            </fieldset>

            <div className="h-0.5 bg-line" />

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-0.5">
                <p className="leading-6 font-semibold text-ink">
                  {p.name} · {price}
                </p>
                <p className="text-sm leading-5 text-muted">No joining fee · cancel with 30 days’ notice</p>
              </div>
              <Button type="submit" variant="dark" className="self-start sm:self-auto">
                Join {p.name}
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
