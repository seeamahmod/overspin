import { useState, type ReactNode } from "react";
import { EnvelopeOutline18, PhoneOutline18, UserOutline18 } from "./icons";

/* ------------------------------------------------------------------ */
/* Shared "how do we reach you" fields for bookings and sign-ups.       */
/* Front-end only: validates and returns the values, nothing is sent.  */
/* ------------------------------------------------------------------ */

export type Contact = { name: string; email: string; phone: string };
type Errors = Partial<Record<keyof Contact, string>>;

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const phoneOk = (v: string) => /^\+?[\d\s().-]{7,}$/.test(v.trim()) && v.replace(/\D/g, "").length >= 7;

export function useContact() {
  const [values, setValues] = useState<Contact>({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Errors>({});

  const set = (k: keyof Contact, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e: Errors = {};
    if (values.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!emailOk(values.email)) e.email = "Please enter a valid email address.";
    if (!phoneOk(values.phone)) e.phone = "Please enter a phone number we can call or WhatsApp.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const reset = () => {
    setValues({ name: "", email: "", phone: "" });
    setErrors({});
  };

  return { values, errors, set, validate, reset };
}

type Tone = "dark" | "light";

const tones: Record<Tone, { field: string; label: string; icon: string; hint: string }> = {
  dark: {
    field: "border-white/12 bg-white/4 text-white focus-within:border-lime",
    label: "text-mist",
    icon: "text-lime",
    hint: "text-mist",
  },
  light: {
    field: "border-line bg-white text-ink focus-within:border-forest",
    label: "text-muted",
    icon: "text-forest",
    hint: "text-muted",
  },
};

export function Field({
  id,
  label,
  icon,
  error,
  tone = "dark",
  children,
}: {
  id: string;
  label: string;
  icon?: ReactNode;
  error?: string;
  tone?: Tone;
  children: ReactNode;
}) {
  const t = tones[tone];
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={`text-sm leading-5 font-medium ${t.label}`}>
        {label}
      </label>
      <div
        className={`flex h-[52px] items-center gap-3 rounded-2xl border-2 px-4 transition-colors duration-300 ${t.field} ${
          error ? "border-red-400/80!" : ""
        }`}
      >
        {icon && <span className={`shrink-0 ${t.icon}`}>{icon}</span>}
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} className="text-sm leading-5 text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = "h-full w-full min-w-0 bg-transparent text-base outline-none placeholder:text-current placeholder:opacity-45";

export function ContactFields({ c, tone = "dark", idPrefix }: { c: ReturnType<typeof useContact>; tone?: Tone; idPrefix: string }) {
  const id = (k: string) => `${idPrefix}-${k}`;
  const aria = (k: keyof Contact) =>
    c.errors[k] ? { "aria-invalid": true as const, "aria-describedby": `${id(k)}-error` } : {};
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Field id={id("name")} label="Full name" icon={<UserOutline18 />} error={c.errors.name} tone={tone}>
          <input
            id={id("name")}
            type="text"
            autoComplete="name"
            placeholder="e.g. Lucía Ferrer"
            value={c.values.name}
            onChange={(e) => c.set("name", e.target.value)}
            className={inputCls}
            {...aria("name")}
          />
        </Field>
      </div>
      <Field id={id("email")} label="Email" icon={<EnvelopeOutline18 />} error={c.errors.email} tone={tone}>
        <input
          id={id("email")}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@email.com"
          value={c.values.email}
          onChange={(e) => c.set("email", e.target.value)}
          className={inputCls}
          {...aria("email")}
        />
      </Field>
      <Field id={id("phone")} label="Phone / WhatsApp" icon={<PhoneOutline18 />} error={c.errors.phone} tone={tone}>
        <input
          id={id("phone")}
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+34 600 000 000"
          value={c.values.phone}
          onChange={(e) => c.set("phone", e.target.value)}
          className={inputCls}
          {...aria("phone")}
        />
      </Field>
    </div>
  );
}
