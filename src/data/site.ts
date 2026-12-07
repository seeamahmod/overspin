import hero from "../assets/img/hero.webp";
import philosophy from "../assets/img/philosophy.webp";
import avatar1 from "../assets/img/avatar-1.webp";
import avatar2 from "../assets/img/avatar-2.webp";
import avatar3 from "../assets/img/avatar-3.webp";
import programJunior from "../assets/img/program-junior.webp";
import programAdult from "../assets/img/program-adult.webp";
import programPerformance from "../assets/img/program-performance.webp";
import methodRacket from "../assets/img/method-racket.webp";
import clayAerial from "../assets/img/court-clay-aerial.webp";
import ballClay from "../assets/img/court-ball-clay.webp";
import hardAerial from "../assets/img/court-hard-aerial.webp";
import practice from "../assets/img/court-practice.webp";
import ines from "../assets/img/coach-ines.webp";
import tomas from "../assets/img/coach-tomas.webp";
import leo from "../assets/img/coach-leo.webp";
import ava from "../assets/img/coach-ava.webp";
import lucia from "../assets/img/avatar-lucia.webp";
import marc from "../assets/img/avatar-marc.webp";
import bookingRacket from "../assets/img/booking-racket.webp";
import cta from "../assets/img/cta.webp";

export const img = {
  hero,
  philosophy,
  avatars: [avatar1, avatar2, avatar3],
  methodRacket,
  clayAerial,
  ballClay,
  hardAerial,
  practice,
  ines,
  bookingRacket,
  cta,
};

export const site = {
  name: "Overspin",
  phone: "+34 960 41 22 18",
  phoneHref: "tel:+34960412218",
  email: "hola@overspin.club",
  address: ["Passeig de l’Albereda 42", "46010 Valencia, Spain"],
};

export const nav = [
  { label: "Programs", to: "/programs" },
  { label: "Coaches", to: "/coaches" },
  { label: "Courts", to: "/courts" },
  { label: "Membership", to: "/membership" },
  { label: "Journal", to: "/journal" },
];

export const ticker = [
  "Private coaching",
  "Junior academy",
  "Adult clinics",
  "Clay & hard courts",
  "Match play nights",
  "Video analysis",
];

export type Program = {
  slug: string;
  n: string;
  title: string;
  tag: string;
  meta: string;
  price: string;
  image: string;
  accent?: boolean;
  blurb: string;
  schedule: string[];
};

export const programs: Program[] = [
  {
    slug: "junior-academy",
    n: "01",
    title: "Junior academy",
    tag: "Ages 6–17",
    meta: "Mon–Fri after school · groups of 4",
    price: "From €148 / month",
    image: programJunior,
    accent: true,
    blurb: "Mini-tennis from six, then level-based academy groups from eight. Technique, footwork and match play, with a written report every term.",
    schedule: ["Mon–Fri · 16:30–18:00", "Saturday match play · 10:00", "Term reports for parents"],
  },
  {
    slug: "adult-clinics",
    n: "02",
    title: "Adult clinics",
    tag: "Adults · all levels",
    meta: "Evening & weekend sessions · groups of 6",
    price: "From €96 / month",
    image: programAdult,
    blurb: "Themed 90-minute clinics — serve, return, net play — grouped by level so every rally is a good one. Drop in or commit to a block.",
    schedule: ["Tue & Thu · 19:00–20:30", "Sat & Sun · 09:00–10:30", "Monthly level check"],
  },
  {
    slug: "high-performance",
    n: "03",
    title: "High performance",
    tag: "Ranked players",
    meta: "Daily training · fitness · tournament plan",
    price: "By assessment",
    image: programPerformance,
    blurb: "A full-time squad for ITF and national-ranked juniors and adults: on-court work, strength and movement, and a coach at your tournaments.",
    schedule: ["Mon–Sat · 2 sessions a day", "Strength & physio block", "Tournament travel plan"],
  },
];

export const steps = [
  { n: "01", title: "Assess", icon: "target", body: "A 60-minute on-court baseline: stroke video, footwork and a short match." },
  { n: "02", title: "Analyse", icon: "video", body: "Your coach reviews the footage and sets three goals for the next eight weeks." },
  { n: "03", title: "Train", icon: "bolt", body: "Small-group and private sessions built around those goals — nothing generic." },
  { n: "04", title: "Compete", icon: "trophy", body: "Monthly match nights and club tournaments to test it under pressure." },
] as const;

export const amenities = [
  "2 floodlit acrylic hard courts",
  "Ball machines & video bay",
  "Physio & recovery lounge",
  "Pro shop with racket stringing",
  "Café terrace over the Turia",
];

export type Coach = { name: string; role: string; image: string; bio: string; langs: string };

export const coaches: Coach[] = [
  {
    name: "Tomás Vela",
    role: "Junior academy lead · speaks ES / EN",
    image: tomas,
    bio: "Former Spanish U18 finalist who has run our junior pathway since 2017.",
    langs: "ES · EN",
  },
  {
    name: "Leo Brandt",
    role: "Adult clinics · ex-college player, Texas",
    image: leo,
    bio: "Four years of NCAA tennis, now the voice behind our Thursday clinic.",
    langs: "EN · DE · ES",
  },
  {
    name: "Ava Serrano",
    role: "Fitness & movement · physio-certified",
    image: ava,
    bio: "Builds the strength and movement plans that keep our squad injury-free.",
    langs: "ES · EN · FR",
  },
];

export type Plan = {
  name: string;
  monthly: number;
  blurb: string;
  features: string[];
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Rally",
    monthly: 69,
    blurb: "For social players who want regular court time.",
    features: ["4 court bookings a month", "1 adult clinic a week", "Member match nights", "10% off at the pro shop"],
  },
  {
    name: "Club",
    monthly: 129,
    blurb: "Our most popular plan for improving adults.",
    features: [
      "Unlimited court bookings",
      "2 adult clinics a week",
      "Quarterly video assessment",
      "1 private lesson a month",
      "Recovery lounge access",
    ],
    featured: true,
  },
  {
    name: "Performance",
    monthly: 249,
    blurb: "For competitive juniors and ranked adults.",
    features: ["Daily squad training", "Strength & movement sessions", "Tournament plan & travel", "Monthly match analysis"],
  },
];

export const stories = [
  {
    quote:
      "I joined at thirteen barely able to hold a rally. Three seasons later I’m ranked in the Valencian U16 top ten — and I still look forward to every practice.",
    name: "Lucía Ferrer",
    meta: "Junior academy · U16",
    avatar: lucia,
  },
  {
    quote:
      "I moved here from Lyon knowing nobody. The Thursday clinic gave me a better backhand and, honestly, most of my friends in Valencia.",
    name: "Marc Dupont",
    meta: "Adult clinics · 3.5 level",
    avatar: marc,
  },
  {
    quote:
      "The video sessions changed everything. Seeing my serve frame by frame fixed in two weeks what I’d been fighting for two years.",
    name: "Sofía Navarro",
    meta: "Club member · 4.0 level",
    avatar: avatar1,
  },
  {
    quote:
      "Our son went from hiding behind the fence to asking for extra Saturday match play. The coaches know exactly how to pitch it.",
    name: "Javier Ortega",
    meta: "Parent · Junior academy",
    avatar: avatar3,
  },
];

export const faqs = [
  {
    q: "Do I need my own racket for a first lesson?",
    a: "No. Demo rackets and balls are free for every lesson and court booking, and our pro shop can fit you for your own later.",
  },
  {
    q: "What age can children start at Overspin?",
    a: "Our mini-tennis group starts at six. From eight, juniors move into the academy and are grouped by level, not just age.",
  },
  {
    q: "How much does a private tennis lesson cost in Valencia?",
    a: "A 60-minute private lesson is €38 for members and €48 for guests. Packs of ten bring it down to €34.",
  },
  {
    q: "Can non-members book a court?",
    a: "Yes — guests can book up to seven days ahead at €32 per hour. Members get fourteen days and a lower rate.",
  },
  {
    q: "Are lessons taught in English?",
    a: "Most of our coaches teach in Spanish and English, and two also coach in French and German.",
  },
  {
    q: "What happens if it rains?",
    a: "Clay sessions move to our covered hard courts at no extra cost, or you can reschedule free up to two hours before.",
  },
];

export const journal = [
  {
    slug: "clay-court-footwork",
    title: "Sliding on clay: the footwork drill our juniors do first",
    tag: "Drills",
    date: "28 Nov 2026",
    read: "5 min",
    image: ballClay,
    excerpt: "Clay rewards players who can stop. Here’s the three-step slide progression every Overspin junior learns in week one.",
  },
  {
    slug: "serve-video-analysis",
    title: "What 340 serve videos taught us about first-serve percentage",
    tag: "Method",
    date: "14 Nov 2026",
    read: "7 min",
    image: methodRacket,
    excerpt: "We filmed every member assessment this year. The fix that moved the needle most wasn’t power — it was the toss.",
  },
  {
    slug: "winter-match-nights",
    title: "Winter match nights are back under the floodlights",
    tag: "Club news",
    date: "02 Nov 2026",
    read: "3 min",
    image: practice,
    excerpt: "Every second Friday from December: round-robin doubles, level-matched draws and paella on the terrace after.",
  },
  {
    slug: "choosing-a-racket",
    title: "How to choose your first racket (without overspending)",
    tag: "Gear",
    date: "19 Oct 2026",
    read: "6 min",
    image: bookingRacket,
    excerpt: "Head size, weight and grip explained by our stringer — and why most adult beginners buy too heavy.",
  },
  {
    slug: "riverside-courts",
    title: "Inside the resurfacing of our six red clay courts",
    tag: "Facilities",
    date: "03 Oct 2026",
    read: "4 min",
    image: clayAerial,
    excerpt: "Forty tonnes of Spanish clay, three weeks and one very careful roller. A look behind the spring rebuild.",
  },
  {
    slug: "junior-pathway",
    title: "From mini-tennis to ITF: mapping the junior pathway",
    tag: "Academy",
    date: "21 Sep 2026",
    read: "8 min",
    image: programJunior,
    excerpt: "Where every junior group fits, how we move players up, and what parents can expect at each stage.",
  },
];
