import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import logoMark from "../assets/svg/logo-mark.svg";
import wordmark from "../assets/svg/wordmark.svg";
import { coaches, img, nav, site } from "../data/site";
import { finePointer, finishIntro, gsap, prefersReducedMotion, ScrollTrigger, useLenis, useScrollFx } from "../lib/motion";
import { Button, Eyebrow, IconButton, TLink, TransitionContext } from "./ui";
import { InstagramGlyph32, MenuOutline18, TiktokGlyph32, XmarkOutline18, XTwitterGlyph32, YoutubeGlyph32 } from "./icons";

/* ------------------------------------------------------------------ */
/* Logo                                                                */
/* ------------------------------------------------------------------ */

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <img src={logoMark} alt="" width={32} height={32} className="size-8" />
      <span className="font-display text-[28px] leading-7 tracking-[0.02em] text-white uppercase">Overspin</span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

function Nav() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 500 && y > last + 2 ? true : y < last - 2 ? false : (h) => h);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Mobile menu: stop the page scrolling and stagger the links in.
  useLayoutEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      const tl = gsap.timeline();
      tl.set(el, { display: "flex" })
        .fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "expo.inOut" })
        .from(el.querySelectorAll("[data-menu-item]"), { yPercent: 120, duration: 0.9, stagger: 0.06 }, "-=0.35");
      return () => {
        tl.kill();
      };
    }
    lenis?.start();
    document.body.style.overflow = "";
    gsap.to(el, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.6,
      ease: "expo.inOut",
      onComplete: () => gsap.set(el, { display: "none" }),
    });
  }, [open, lenis]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-[var(--ease-out-soft)] ${
          hidden && !open ? "-translate-y-[130%]" : ""
        }`}
      >
        <div className="wrap pt-3 lg:pt-4">
          <nav
            aria-label="Main"
            className={`relative flex h-[60px] items-center justify-between rounded-full transition-[background-color,padding,box-shadow,backdrop-filter] duration-500 ${
              scrolled && !open
                ? "bg-ink/70 pr-2 pl-4 shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl"
                : "px-0"
            }`}
          >
            <TLink to="/" aria-label="Overspin home" className="relative z-10">
              <Logo />
            </TLink>

            <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 lg:flex">
              {nav.map((n) => (
                <li key={n.to}>
                  <TLink
                    to={n.to}
                    className={`u-link py-1 text-base font-medium text-white transition-opacity hover:opacity-100 ${
                      pathname.startsWith(n.to) ? "opacity-100" : "opacity-90"
                    }`}
                    aria-current={pathname.startsWith(n.to) ? "page" : undefined}
                  >
                    {n.label}
                  </TLink>
                </li>
              ))}
            </ul>

            <div className="relative z-10 flex items-center gap-2">
              <span className="hidden sm:block">
                <Button to="/book">Book a court</Button>
              </span>
              <IconButton
                label={open ? "Close menu" : "Open menu"}
                tone={open ? "lime" : "white"}
                className="lg:hidden"
                onClick={() => setOpen((o) => !o)}
              >
                {open ? <XmarkOutline18 /> : <MenuOutline18 />}
              </IconButton>
            </div>
          </nav>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        className="fixed inset-0 z-40 hidden flex-col gap-10 overflow-y-auto overscroll-contain bg-forest px-5 pt-28 pb-[calc(env(safe-area-inset-bottom)+7rem)] md:px-8 lg:hidden"
        style={{ clipPath: "inset(0 0 100% 0)" }}
        aria-hidden={!open}
      >
        <ul className="flex flex-col gap-1">
          {[{ label: "Home", to: "/" }, ...nav, { label: "Book a court", to: "/book" }].map((n) => (
            <li key={n.to} className="overflow-hidden">
              <TLink
                to={n.to}
                data-menu-item
                className={`block font-display text-[clamp(44px,12vw,72px)] leading-[1.1] uppercase ${
                  pathname === n.to ? "text-lime" : "text-white"
                }`}
              >
                {n.label}
              </TLink>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-1 border-t-2 border-forest-line pt-6 text-mist" data-menu-item>
          <a href={site.phoneHref} className="text-lg font-semibold text-white">
            {site.phone}
          </a>
          <span>{site.address.join(", ")}</span>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* CTA band + footer                                                   */
/* ------------------------------------------------------------------ */

function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return setState("error");
    setState("done");
    setEmail("");
  };
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-2">
      <div
        className={`flex items-center justify-between gap-2 rounded-full border-2 py-1.5 pr-1.5 pl-6 transition-colors focus-within:border-lime ${
          state === "error" ? "border-red-400/70" : "border-white/16"
        }`}
      >
        <label htmlFor="nl-email" className="sr-only">
          Your email address
        </label>
        <input
          id="nl-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setState("idle");
          }}
          placeholder="Your email address"
          className="w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-mist/70"
        />
        <Button type="submit">Subscribe</Button>
      </div>
      <p className="min-h-5 pl-6 text-sm text-mist" role="status" aria-live="polite">
        {state === "error" && "Please enter a valid email address."}
        {state === "done" && "Thank you. This is a concept website, so nothing was sent."}
      </p>
    </form>
  );
}

const footerCols = [
  {
    title: "Play",
    links: [
      { label: "Junior academy", to: "/programs" },
      { label: "Adult clinics", to: "/programs" },
      { label: "High performance", to: "/programs" },
      { label: "Private lessons", to: "/coaches" },
    ],
  },
  {
    title: "Club",
    links: [
      { label: "Coaches", to: "/coaches" },
      { label: "Courts & facilities", to: "/courts" },
      { label: "Membership", to: "/membership" },
      { label: "Journal", to: "/journal" },
    ],
  },
];

const socials = [
  { label: "Instagram", Icon: InstagramGlyph32, href: "https://instagram.com" },
  { label: "TikTok", Icon: TiktokGlyph32, href: "https://tiktok.com" },
  { label: "YouTube", Icon: YoutubeGlyph32, href: "https://youtube.com" },
  { label: "X", Icon: XTwitterGlyph32, href: "https://x.com" },
];

function CtaFooter() {
  return (
    <footer className="bg-deep">
      <div className="wrap pt-6">
        {/* [parallax 0.85] CTA — player on green court */}
        <section
          className="relative flex min-h-[560px] flex-col justify-center gap-7 overflow-hidden rounded-[24px] p-6 py-16 sm:p-12 lg:h-[640px] lg:gap-9 lg:rounded-[32px] lg:p-24"
          data-parallax-img="0.85"
          data-clip
        >
          <img
            src={img.cta}
            alt="Tennis player at the net on a green court"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 size-full object-cover object-[50%_0%]"
            data-parallax-target
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-deep/85 via-deep/60 to-deep/30 lg:from-deep/40 lg:via-transparent lg:to-transparent" />
          <div className="relative flex flex-col items-start gap-7 lg:gap-9">
            <Eyebrow tone="light">First lesson free</Eyebrow>
            <h2 className="font-display text-[clamp(56px,8.4vw,120px)] leading-[1.066] text-white uppercase lg:max-w-[754px]" data-split>
              Your first lesson is <span className="text-lime">on us.</span>
            </h2>
            <p className="max-w-[520px] text-lg leading-7 text-white/86" data-reveal>
              Book a free 30-minute assessment with an Overspin coach. We’ll watch you play, pick the right program and leave you with one
              thing to work on.
            </p>
            <div className="flex flex-wrap gap-3" data-reveal data-delay="0.1">
              <Button to="/book">Book my free lesson</Button>
              <Button href={site.phoneHref} variant="ghost">
                Call the club
              </Button>
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-12 pt-20 lg:gap-14 lg:pt-24">
          <div className="grid gap-12 md:grid-cols-2 lg:flex lg:justify-between">
            <div className="flex flex-col gap-5 md:col-span-2 md:max-w-[480px] lg:w-[400px] lg:max-w-none" data-reveal>
              <p className="font-display text-[36px] leading-9 text-white uppercase">Court notes, monthly</p>
              <p className="leading-[26px] text-mist">Drills, club news and open match nights. One email a month, no spam.</p>
              <Newsletter />
            </div>
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-2 lg:contents">
              {footerCols.map((col, i) => (
                <div key={col.title} className="flex flex-col gap-3.5 lg:w-[200px]" data-reveal data-delay={0.08 * (i + 1)}>
                  <p className="t-eyebrow text-lime">{col.title}</p>
                  {col.links.map((l) => (
                    <TLink key={l.label} to={l.to} className="u-link self-start text-white/86 hover:text-white">
                      {l.label}
                    </TLink>
                  ))}
                </div>
              ))}
              <div className="col-span-2 flex flex-col gap-3.5 sm:col-span-1 lg:w-[200px]" data-reveal data-delay="0.24">
                <p className="t-eyebrow text-lime">Visit</p>
                {site.address.map((a) => (
                  <span key={a} className="text-white/86">
                    {a}
                  </span>
                ))}
                <a href={site.phoneHref} className="u-link self-start text-white/86 hover:text-white">
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="u-link self-start text-white/86 hover:text-white">
                  {site.email}
                </a>
              </div>
            </div>
          </div>

          <div className="h-0.5 bg-white/12" data-line />

          <div className="flex flex-col-reverse items-start gap-6 md:flex-row md:items-center md:justify-between">
            <p className="text-sm leading-5 text-mist">
              © 2026 Overspin Tennis Club S.L. · <TLink className="u-link" to="/privacy">Privacy</TLink> ·{" "}
              <TLink className="u-link" to="/cookies">Cookies</TLink> · Designed and developed by Seeam Ahmod
            </p>
            <div className="flex gap-2">
              {socials.map(({ label, Icon, href }) => (
                <IconButton key={label} label={`Overspin on ${label}`} tone="outline" size={44} href={href}>
                  <Icon width={20} height={20} />
                </IconButton>
              ))}
            </div>
          </div>
        </div>

        {/* [parallax 0.7] Giant wordmark */}
        <div className="overflow-hidden pt-16 lg:pt-24">
          <img src={wordmark} alt="Overspin" width={1320} height={382} className="block h-auto w-full" data-rise />
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Preloader + curtain + cursor                                        */
/* ------------------------------------------------------------------ */

function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setGone(true);
      finishIntro();
      return;
    }
    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setGone(true);
      },
    });
    tl.from(el.querySelectorAll("[data-pre]"), { yPercent: 120, duration: 1, stagger: 0.08 })
      .to(
        counter,
        {
          v: 100,
          duration: 1.4,
          ease: "power2.inOut",
          onUpdate: () => {
            if (countRef.current) countRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
          },
        },
        0.1,
      )
      .to(el.querySelector("[data-pre-bar]"), { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 0.1)
      .to(el.querySelectorAll("[data-pre]"), { yPercent: -120, duration: 0.7, stagger: 0.04, ease: "expo.in" })
      .to(el, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, "-=0.2")
      .add(() => finishIntro(), "-=0.55");
    return () => {
      tl.kill();
    };
  }, []);

  if (gone) return null;
  return (
    <div ref={ref} className="fixed inset-0 z-[100] flex flex-col justify-between bg-deep p-5 md:p-10" style={{ clipPath: "inset(0 0 0 0)" }} aria-hidden="true">
      <div className="overflow-hidden">
        <div data-pre>
          <Logo />
        </div>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div className="min-w-0 overflow-hidden">
          <p className="t-eyebrow text-mist" data-pre>
            Tennis academy & club · Valencia
          </p>
        </div>
        <div className="shrink-0 overflow-hidden">
          <span ref={countRef} data-pre className="block font-display text-[clamp(96px,18vw,240px)] leading-[0.85] text-lime tabular-nums">
            000
          </span>
        </div>
      </div>
      <span data-pre-bar className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-lime" />
    </div>
  );
}

function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer() || prefersReducedMotion()) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    let shown = false;
    const move = (e: PointerEvent) => {
      if (!shown) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        shown = true;
      }
      xTo(e.clientX);
      yTo(e.clientY);
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor ?? "");
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div ref={ref} className="pointer-events-none fixed top-0 left-0 z-[95] hidden [@media(pointer:fine)]:block" aria-hidden="true">
      <div
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lime font-semibold text-ink transition-[width,height,opacity] duration-500 ease-[var(--ease-out-soft)] ${
          label ? "size-24 opacity-100" : "size-0 opacity-0"
        }`}
      >
        <span className={`text-sm transition-opacity duration-300 ${label ? "opacity-100" : "opacity-0"}`}>{label}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

const titles: Record<string, string> = {
  "/": "Overspin | Tennis academy & club in Valencia",
  "/programs": "Overspin | Tennis lessons & programs",
  "/coaches": "Overspin | Coaches",
  "/courts": "Overspin | Courts & facilities",
  "/membership": "Overspin | Membership",
  "/journal": "Overspin | Journal",
  "/book": "Overspin | Book a court",
  "/privacy": "Overspin | Privacy",
  "/cookies": "Overspin | Cookies",
};

export function Layout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const lenis = useLenis();
  const rootRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useScrollFx(rootRef, pathname);

  useEffect(() => {
    const coach = coaches.find((c) => pathname === `/coaches/${c.slug}`);
    document.title =
      titles[pathname] ??
      (coach ? `Overspin | ${coach.name}, ${coach.title}` : pathname.startsWith("/journal/") ? "Overspin | Journal" : "Overspin");
  }, [pathname]);

  const go = useCallback(
    (to: string) => {
      if (busy.current) return;
      // Same page (maybe with ?query or #hash): no curtain, just update the URL and glide.
      const [path, hash] = to.split("#");
      if (path.split("?")[0] === pathname) {
        if (path !== pathname || hash) navigate(to, { preventScrollReset: true });
        const target = hash ? document.getElementById(hash) : null;
        if (target) lenis ? lenis.scrollTo(target, { offset: -96, duration: 1.4 }) : target.scrollIntoView({ behavior: "smooth" });
        else lenis ? lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const curtain = curtainRef.current;
      if (!curtain || prefersReducedMotion()) {
        navigate(to);
        window.scrollTo(0, 0);
        return;
      }
      busy.current = true;
      gsap
        .timeline({ onComplete: () => void (busy.current = false) })
        .set(curtain, { display: "flex", clipPath: "inset(100% 0 0 0)" })
        .to(curtain, { clipPath: "inset(0% 0 0 0)", duration: 0.75, ease: "expo.inOut" })
        .add(() => {
          navigate(to);
          lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : window.scrollTo(0, 0);
        })
        .to(curtain, { clipPath: "inset(0 0 100% 0)", duration: 0.85, ease: "expo.inOut", delay: 0.15 })
        .add(() => ScrollTrigger.refresh())
        .set(curtain, { display: "none" });
    },
    [pathname, navigate, lenis],
  );

  return (
    <TransitionContext.Provider value={go}>
      <a href="#main" className="sr-only z-[200] rounded-full bg-lime px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Preloader />
      <Cursor />
      <Nav />
      <div ref={rootRef}>
        <main id="main">
          <Outlet />
        </main>
        <CtaFooter />
      </div>
      <div ref={curtainRef} className="fixed inset-0 z-[90] hidden items-center justify-center bg-lime" aria-hidden="true">
        <span className="font-display text-[clamp(64px,12vw,160px)] leading-none text-ink uppercase">Overspin</span>
      </div>
    </TransitionContext.Provider>
  );
}
