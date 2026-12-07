# Overspin

Website for Overspin, a tennis academy and club in Valencia, built from the Overspin Figma design.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (ScrollTrigger + SplitText) · Lenis smooth scroll · Nucleo icons

## Motion

- Preloader, lime page-transition curtain, and an intro animation on the hero
- Lenis smooth scrolling, driven by the GSAP ticker
- Parallax speeds taken from the Figma layer names (`[parallax 0.85]` and so on), applied with `data-parallax-img` and `data-parallax`
- Masked line and character reveals, a scroll-scrubbed word highlight, count-ups, clip-path tile reveals, and court-line waves that draw as you scroll
- Marquee that speeds up and reverses with scroll velocity, magnetic buttons, and a custom cursor label
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/programs` · `/coaches` · `/courts` · `/membership` · `/journal` · `/journal/:slug` · `/book`

## Scripts

```bash
npm install
npm run dev              # http://localhost:5190
npm run build
npm run optimize:images  # PNG exports in src/assets/img to WebP
```

## License

MIT © 2026 Seeam Ahmod
