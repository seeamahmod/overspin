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

/** Object-position per photo, so no frame cuts a head or the racket. */
const focus = new Map([
  [ava, "50% 0%"],
  [programAdult, "50% 5%"],
  [programJunior, "50% 20%"],
  [methodRacket, "50% 32%"],
  [practice, "50% 55%"],
]);
export const focusStyle = (image: string) => (focus.has(image) ? { objectPosition: focus.get(image) } : undefined);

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

export type Coach = {
  slug: string;
  name: string;
  first: string;
  last: string;
  title: string;
  role: string;
  image: string;
  bio: string;
  langs: string;
  languages: string[];
  since: number;
  based: string;
  lead: string;
  about: string[];
  quote: string;
  stats: [string, string][];
  specialties: string[];
  focus: { title: string; body: string }[];
  career: { year: string; title: string; body: string }[];
  credentials: string[];
  week: { day: string; slots: string }[];
  programs: string[];
  rates: { label: string; price: string; note: string }[];
  tip: { title: string; body: string };
  status: string;
};

export const coaches: Coach[] = [
  {
    slug: "ines-marlow",
    name: "Inés Marlow",
    first: "Inés",
    last: "Marlow",
    title: "Head of Performance",
    role: "Head of Performance · former WTA top 150",
    image: ines,
    bio: "Leads the high-performance squad and still takes a handful of private adult students every week.",
    langs: "ES · EN · IT",
    languages: ["Spanish", "English", "Italian"],
    since: 2019,
    based: "Clay courts 1–3 · Performance squad",
    lead: "Inés played the tour for nine seasons before coming home to Valencia. She now leads our high-performance squad and still takes a handful of private adult students every week.",
    about: [
      "Inés grew up two streets from the Túria and hit her first balls on the old municipal clay at Viveros. She turned pro at eighteen, reached a career-high WTA ranking of 143, and spent nine seasons on the ITF and WTA circuits — mostly on clay, which still shapes how she coaches.",
      "After retiring in 2018 she completed her RPT Level 3 and a master’s in sports performance at the Universitat de València. She joined Overspin in 2019 to build the high-performance squad from four juniors to the twenty-two players it trains today, six of whom have won national titles.",
      "Her sessions are known for being quiet, precise and very hard. Every drill has a number attached to it, and every player leaves knowing exactly what they’re working on before the next match.",
    ],
    quote: "Talent gets you a ranking. Habits keep it. I coach the habits.",
    stats: [
      ["14", "years coaching"],
      ["320+", "juniors developed"],
      ["6", "national titles"],
    ],
    specialties: ["Clay-court tactics", "Serve mechanics", "Match strategy", "Tournament planning", "Mental performance", "Video analysis"],
    focus: [
      { title: "Point construction", body: "Building patterns that win on clay: height, depth and patience before the finishing shot." },
      { title: "Serve + first ball", body: "Turning the serve into a weapon with placement drills and a planned first forehand." },
      { title: "Competing well", body: "Routines between points, scouting opponents and staying calm when the score turns." },
    ],
    career: [
      { year: "2009", title: "Turns professional", body: "Starts on the ITF circuit after winning the Spanish U18 clay championship." },
      { year: "2014", title: "Career-high WTA 143", body: "Reaches the second round of qualifying at Roland-Garros and Wimbledon." },
      { year: "2018", title: "Retires from the tour", body: "Completes RPT Level 3 and a master’s in sports performance." },
      { year: "2019", title: "Joins Overspin", body: "Founds the high-performance squad with four ranked juniors." },
      { year: "2026", title: "Head of Performance", body: "Oversees all coaching standards, squad selection and coach education." },
    ],
    credentials: ["RPT Level 3 — Registro Profesional de Tenis", "MSc Sports Performance, Universitat de València", "ITF Level 2 Coaching Course", "Sports first aid & safeguarding (2026)"],
    week: [
      { day: "Mon – Fri", slots: "07:00–09:00 private · 15:30–19:30 squad" },
      { day: "Saturday", slots: "09:00–13:00 match play & tournaments" },
      { day: "Sunday", slots: "Rest day" },
    ],
    programs: ["high-performance"],
    rates: [
      { label: "Private · 60 min", price: "€65", note: "Members €58" },
      { label: "Semi-private · 2 players", price: "€40 pp", note: "Same level only" },
      { label: "Match analysis", price: "€90", note: "Filmed match + report" },
    ],
    tip: { title: "Her one drill for clay", body: "Rally crosscourt for ten balls without missing, aiming over the net’s highest point. Height beats pace on clay — every time." },
    status: "2 private slots open this month",
  },
  {
    slug: "tomas-vela",
    name: "Tomás Vela",
    first: "Tomás",
    last: "Vela",
    title: "Junior Academy Lead",
    role: "Junior academy lead · speaks ES / EN",
    image: tomas,
    bio: "Former Spanish U18 finalist who has run our junior pathway since 2017.",
    langs: "ES · EN",
    languages: ["Spanish", "English"],
    since: 2017,
    based: "Courts 4–6 · Junior academy",
    lead: "Tomás reached the Spanish U18 final before a shoulder injury ended his playing career. He has spent the years since building the pathway he wishes he’d had as a junior.",
    about: [
      "Tomás came through the Valencian federation system and reached the final of the Spanish U18 championships in 2011. A shoulder injury two years later sent him into coaching sooner than planned — and he’s never looked back.",
      "He joined Overspin in 2017 as our first full-time junior coach and designed the academy pathway from mini-tennis to ITF juniors. Today he leads a team of four coaches and more than 140 juniors aged six to seventeen.",
      "Parents know him for his term reports, which are long, honest and full of video clips. Kids know him for the Friday ‘king of the court’ games that close every week.",
    ],
    quote: "Kids don’t remember drills. They remember having fun and getting better — in that order.",
    stats: [
      ["9", "years at Overspin"],
      ["140+", "juniors in the academy"],
      ["18", "ITF-ranked graduates"],
    ],
    specialties: ["Mini-tennis (6–8)", "Junior technique", "Footwork & coordination", "Parent communication", "Group coaching", "Junior competition"],
    focus: [
      { title: "Fundamentals first", body: "Grip, contact point and recovery footwork before anyone talks about spin or power." },
      { title: "Learning through games", body: "Most sessions finish with points and challenges so skills transfer to matches." },
      { title: "A clear pathway", body: "Every junior knows which group they’re in, why, and what moves them up." },
    ],
    career: [
      { year: "2011", title: "Spanish U18 finalist", body: "Runner-up at the national junior championships in Madrid." },
      { year: "2013", title: "Moves into coaching", body: "Starts as an assistant coach at the Valencian tennis federation." },
      { year: "2017", title: "Joins Overspin", body: "Builds the junior academy and mini-tennis programme from scratch." },
      { year: "2022", title: "Academy reaches 100 juniors", body: "Adds level-based groups and termly video reports for parents." },
      { year: "2026", title: "Junior Academy Lead", body: "Leads four coaches and 18 ITF-ranked academy graduates." },
    ],
    credentials: ["RPT Level 2 — Registro Profesional de Tenis", "RPT Mini-tennis specialist", "BSc Physical Education, Universitat de València", "Child safeguarding certificate (2026)"],
    week: [
      { day: "Mon – Fri", slots: "16:30–18:00 academy groups · 18:00–20:00 private" },
      { day: "Saturday", slots: "10:00–12:00 junior match play" },
      { day: "Sunday", slots: "Tournament support (on rota)" },
    ],
    programs: ["junior-academy"],
    rates: [
      { label: "Private · 60 min", price: "€48", note: "Members €42" },
      { label: "Junior private · 45 min", price: "€36", note: "Ages 6–12" },
      { label: "Sibling lesson", price: "€30 pp", note: "Two children together" },
    ],
    tip: { title: "His one tip for parents", body: "Ask what they enjoyed, not whether they won. Juniors who love practice end up winning more anyway." },
    status: "Taking new juniors for January",
  },
  {
    slug: "leo-brandt",
    name: "Leo Brandt",
    first: "Leo",
    last: "Brandt",
    title: "Adult Programme Lead",
    role: "Adult clinics · ex-college player, Texas",
    image: leo,
    bio: "Four years of NCAA tennis, now the voice behind our Thursday clinic.",
    langs: "EN · DE · ES",
    languages: ["English", "German", "Spanish"],
    since: 2020,
    based: "Hard courts 7–8 · Adult clinics",
    lead: "Leo played four years of Division I tennis in Texas, then moved to Valencia for a summer and stayed. He runs our adult clinics — the most-booked sessions at the club.",
    about: [
      "Born in Hamburg, Leo earned a tennis scholarship to the University of Texas at Arlington, where he played four seasons of NCAA Division I doubles and finished his senior year at number one singles.",
      "He came to Valencia in 2020 to coach a summer camp, fell for the city and joined Overspin full-time that autumn. He redesigned our adult clinics around themed weeks — serve, return, net play — and level-matched groups.",
      "Adults like him because he explains the why behind every change, keeps sessions moving, and has a talent for making a 4.0 doubles player feel like they belong at the net.",
    ],
    quote: "Adults learn fastest when they understand why. So I explain less, but better.",
    stats: [
      ["6", "years at Overspin"],
      ["1,100+", "adult clinic players"],
      ["4.9", "average session rating"],
    ],
    specialties: ["Adult beginners", "Doubles tactics", "Net play & volleys", "Return of serve", "Technique rebuilds", "Coaching in German"],
    focus: [
      { title: "Doubles that make sense", body: "Positioning, poaching and communication so you win more points as a team." },
      { title: "Efficient technique", body: "Simple, repeatable strokes that hold up when you’re tired in the third set." },
      { title: "Confidence at the net", body: "Volley progressions that take players from fear of the net to finishing points there." },
    ],
    career: [
      { year: "2014", title: "NCAA scholarship", body: "Joins UT Arlington on a tennis scholarship from Hamburg." },
      { year: "2018", title: "Senior year at No. 1", body: "Plays No. 1 singles and earns all-conference doubles honours." },
      { year: "2020", title: "Moves to Valencia", body: "Coaches the Overspin summer camp and joins full-time in September." },
      { year: "2023", title: "Launches themed clinics", body: "Rebuilds the adult programme around weekly themes and level groups." },
      { year: "2026", title: "Adult Programme Lead", body: "Runs eleven clinics a week across all adult levels." },
    ],
    credentials: ["PTR Professional", "RPT Level 2 — Registro Profesional de Tenis", "BA Kinesiology, University of Texas at Arlington", "Cardio tennis instructor"],
    week: [
      { day: "Tue & Thu", slots: "19:00–20:30 adult clinics" },
      { day: "Sat & Sun", slots: "09:00–10:30 clinics · 11:00–14:00 private" },
      { day: "Mon, Wed, Fri", slots: "08:00–12:00 private lessons" },
    ],
    programs: ["adult-clinics"],
    rates: [
      { label: "Private · 60 min", price: "€48", note: "Members €38" },
      { label: "Doubles lesson · 4 players", price: "€22 pp", note: "Bring your partner" },
      { label: "Pack of 10", price: "€340", note: "Members only" },
    ],
    tip: { title: "His one doubles fix", body: "After every return, take two steps in. Most club doubles points are lost by players stuck halfway." },
    status: "3 private slots open this month",
  },
  {
    slug: "ava-serrano",
    name: "Ava Serrano",
    first: "Ava",
    last: "Serrano",
    title: "Fitness & Movement Coach",
    role: "Fitness & movement · physio-certified",
    image: ava,
    bio: "Builds the strength and movement plans that keep our squad injury-free.",
    langs: "ES · EN · FR",
    languages: ["Spanish", "English", "French"],
    since: 2021,
    based: "Recovery lounge & gym · All programmes",
    lead: "Ava is a physiotherapist and strength coach who looks after every Overspin player’s body — from first-year juniors to our national champions.",
    about: [
      "Ava trained as a physiotherapist in Barcelona, then specialised in tennis injuries while working with the Catalan federation’s junior squads. She still sees physio patients two mornings a week in our recovery lounge.",
      "Since joining Overspin in 2021 she has built individual strength and movement plans for every high-performance player, and the club-wide warm-up every junior and adult now does before a session.",
      "Her focus is simple: players who move better hit better and get injured less. Squad injury days have fallen by more than half since she arrived.",
    ],
    quote: "Your legs hit the ball before your racket does. Train them like it.",
    stats: [
      ["5", "years at Overspin"],
      ["−58%", "squad injury days"],
      ["200+", "movement plans written"],
    ],
    specialties: ["Tennis-specific strength", "Footwork & agility", "Injury prevention", "Physiotherapy", "Mobility & recovery", "Return-to-play plans"],
    focus: [
      { title: "Move first", body: "Split step, first-step speed and recovery patterns that make every shot easier." },
      { title: "Bulletproof bodies", body: "Shoulder, hip and ankle programmes built from each player’s screening results." },
      { title: "Smart recovery", body: "Load tracking, mobility and sleep habits so players train hard without breaking." },
    ],
    career: [
      { year: "2015", title: "Qualifies as physiotherapist", body: "Graduates in physiotherapy from the Universitat de Barcelona." },
      { year: "2017", title: "Federation junior squads", body: "Works with the Catalan tennis federation’s U14–U18 players." },
      { year: "2021", title: "Joins Overspin", body: "Opens the recovery lounge and the squad strength programme." },
      { year: "2024", title: "Club-wide warm-up", body: "Introduces the 10-minute movement prep used in every session." },
      { year: "2026", title: "Fitness & Movement Coach", body: "Oversees screening, strength and return-to-play for all players." },
    ],
    credentials: ["Registered Physiotherapist (Colegiada)", "NSCA Certified Strength & Conditioning Specialist", "ITF Tennis Fitness Level 2", "Dry needling & sports taping"],
    week: [
      { day: "Mon, Wed, Fri", slots: "07:00–10:00 squad strength · 17:00–20:00 movement" },
      { day: "Tue & Thu", slots: "09:00–13:00 physio appointments" },
      { day: "Saturday", slots: "10:00–12:00 junior movement class" },
    ],
    programs: ["high-performance", "junior-academy"],
    rates: [
      { label: "Movement screen", price: "€45", note: "60 min + written plan" },
      { label: "Physio session", price: "€50", note: "Members €42" },
      { label: "Strength · 4 weeks", price: "€160", note: "2 sessions a week" },
    ],
    tip: { title: "Her 3-minute warm-up", body: "Skips, side shuffles and ten split steps before you hit a ball. Your first set will thank you." },
    status: "Movement screens available this week",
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
