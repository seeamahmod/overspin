import hero from "../assets/img/hero.webp";
import philosophy from "../assets/img/philosophy.webp";
import avatar1 from "../assets/img/avatar-1.webp";
import avatar2 from "../assets/img/avatar-2.webp";
import avatar3 from "../assets/img/avatar-3.webp";
import programJunior from "../assets/img/program-junior.webp";
import programAdult from "../assets/img/program-adult.webp";
import programPerformance from "../assets/img/program-performance.webp";
import programPrivate from "../assets/img/program-private.webp";
import programCardio from "../assets/img/program-cardio.webp";
import programDoubles from "../assets/img/program-doubles.webp";
import programCamp from "../assets/img/program-camp.webp";
import programHoliday from "../assets/img/program-holiday.webp";
import methodRacket from "../assets/img/method-racket.webp";
import clayAerial from "../assets/img/court-clay-aerial.webp";
import ballClay from "../assets/img/court-ball-clay.webp";
import hardAerial from "../assets/img/court-hard-aerial.webp";
import practice from "../assets/img/court-practice.webp";
import ines from "../assets/img/coach-ines.webp";
import tomas from "../assets/img/coach-tomas.webp";
import leo from "../assets/img/coach-leo.webp";
import ava from "../assets/img/coach-ava.webp";
import dani from "../assets/img/coach-dani.webp";
import nora from "../assets/img/coach-nora.webp";
import samuel from "../assets/img/coach-samuel.webp";
import carla from "../assets/img/coach-carla.webp";
import lucia from "../assets/img/avatar-lucia.webp";
import marc from "../assets/img/avatar-marc.webp";
import vicent from "../assets/img/avatar-vicent.webp";
import hana from "../assets/img/avatar-hana.webp";
import malik from "../assets/img/avatar-malik.webp";
import elena from "../assets/img/avatar-elena.webp";
import journalShoes from "../assets/img/journal-shoes.webp";
import journalStrings from "../assets/img/journal-strings.webp";
import bookingRacket from "../assets/img/booking-racket.webp";
import cta from "../assets/img/cta.webp";

/** Object-position per photo, so no frame cuts a head or the racket. */
const focus = new Map([
  [ava, "50% 0%"],
  [programAdult, "50% 5%"],
  [programJunior, "50% 20%"],
  [methodRacket, "50% 32%"],
  [practice, "50% 55%"],
  [programPrivate, "50% 12%"],
  [programCardio, "50% 40%"],
  [programDoubles, "35% 8%"],
  [programCamp, "50% 40%"],
  [programHoliday, "60% 38%"],
  [dani, "50% 15%"],
  [nora, "45% 20%"],
  [samuel, "0% 15%"],
  [carla, "50% 0%"],
  [journalShoes, "50% 78%"],
  [journalStrings, "50% 55%"],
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
  {
    slug: "private-lessons",
    n: "04",
    title: "Private lessons",
    tag: "One to one · any level",
    meta: "60 minutes · one coach, one court",
    price: "From €38 / hour",
    image: programPrivate,
    blurb: "An hour that is only about your game. Choose your coach, bring one shot you want to fix, and leave with a short clip of the change and a drill to repeat on your own.",
    schedule: ["Every day · 07:00–21:00", "€38 members · €48 guests with most coaches", "Pack of ten for members · €340"],
  },
  {
    slug: "cardio-tennis",
    n: "05",
    title: "Cardio tennis",
    tag: "Fitness · all levels",
    meta: "One-hour workouts · groups of 8",
    price: "From €56 / month",
    image: programCardio,
    blurb: "Rackets, music and very little standing still. Short rally games are mixed with ladder and shuttle work, and each player has a target heart rate, so beginners and league players can share a court.",
    schedule: ["Tue & Fri · 19:00–20:00", "Sat · 09:00–10:00", "Heart-rate straps to borrow"],
  },
  {
    slug: "doubles-squad",
    n: "06",
    title: "Doubles squad",
    tag: "Adults · level 3.5+",
    meta: "Two evenings a week · 8 players, 2 courts",
    price: "From €84 / month",
    image: programDoubles,
    blurb: "A standing squad for players who already rally well and now want to win as a pair. We work on formations, first volleys and signals, then play two timed sets with a coach on court.",
    schedule: ["Mon & Wed · 20:00–21:30", "New partner every session", "Club doubles ladder all season"],
  },
  {
    slug: "clay-camp",
    n: "07",
    title: "Clay camp",
    tag: "Adults · one week",
    meta: "Five mornings · 15 hours on red clay",
    price: "€390 / week",
    image: programCamp,
    blurb: "One week to learn the surface properly: sliding, height over the net and patient patterns. Visitors are welcome, and the afternoons are free for the beach or a siesta.",
    schedule: ["Mon–Fri · 09:00–12:00", "First full week of the month, March to October", "Groups of 4 · video review on Friday"],
  },
  {
    slug: "holiday-camps",
    n: "08",
    title: "Holiday camps",
    tag: "Ages 7–14",
    meta: "School holidays · groups of 6",
    price: "€195 / week",
    image: programHoliday,
    blurb: "Tennis, team games and lunch on the terrace while school is out. No experience needed: groups are set on the first morning, and Friday ends with a small tournament for families to watch.",
    schedule: ["Mon–Fri · 09:00–14:00, lunch included", "Christmas, Easter, June and July", "Rackets to borrow all week"],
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
  {
    slug: "dani-moreno",
    name: "Dani Moreno",
    first: "Dani",
    last: "Moreno",
    title: "Private Coaching Lead",
    role: "Private lessons & clay camp · serve specialist",
    image: dani,
    bio: "Rebuilds serves one hour at a time, and hosts the clay camp from March to October.",
    langs: "ES · EN",
    languages: ["Spanish", "English"],
    since: 2018,
    based: "Clay courts 2 & 5 · Private lessons",
    lead: "Dani gives more one-to-one lessons than anyone else at the club. Most players come to him for the serve, and stay because he never tries to change three things at once.",
    about: [
      "Dani grew up in Castellón, an hour up the coast, and paid for his studies by stringing rackets and feeding balls at his local club. He played regional league tennis until 2016 and still turns out for our over-30s team.",
      "He joined Overspin in 2018 and soon became the person other coaches sent their serving problems to. He films from two angles, picks a single change and gives you the clip before you leave the court.",
      "From March to October he also runs the clay camp, a week of mornings for adults who have learned on hard courts and want to feel at home on the red stuff.",
    ],
    quote: "Change one thing, then hit two hundred serves. That is the whole secret.",
    stats: [
      ["8", "years at Overspin"],
      ["900+", "private hours a year"],
      ["24", "clay camps hosted"],
    ],
    specialties: ["Serve rebuilds", "Slice & kick serve", "One-handed backhand", "Learning to slide", "Two-angle video", "Adult returners"],
    focus: [
      { title: "A calm toss", body: "Most faults start in the left hand. We steady the toss before touching the swing." },
      { title: "One change a week", body: "You get one cue and one drill, and we only move on once it holds up in a game." },
      { title: "Clay habits", body: "Arriving on balance, sliding into the ball and choosing height when you are late." },
    ],
    career: [
      { year: "2010", title: "Starts in the stringing room", body: "Strings rackets and feeds balls at his home club in Castellón." },
      { year: "2014", title: "First coaching badge", body: "Begins teaching adults while playing regional league tennis." },
      { year: "2018", title: "Joins Overspin", body: "Takes over the weekday private lesson diary." },
      { year: "2023", title: "Opens the clay camp", body: "Runs the first five-morning week with eight visiting players." },
      { year: "2026", title: "Private Coaching Lead", body: "Matches every new private student with the right coach." },
    ],
    credentials: ["RPT Level 2, Registro Profesional de Tenis", "RPT video analysis course", "Certified racket stringer", "Sports first aid (2026)"],
    week: [
      { day: "Mon – Fri", slots: "09:00–13:00 private, or clay camp weeks" },
      { day: "Mon – Thu", slots: "17:00–20:00 private lessons" },
      { day: "Sat & Sun", slots: "Off court, or playing league matches" },
    ],
    programs: ["private-lessons", "clay-camp"],
    rates: [
      { label: "Private · 60 min", price: "€48", note: "Members €38" },
      { label: "Serve check · 30 min", price: "€28", note: "Two-angle video included" },
      { label: "Clay camp", price: "€390", note: "Five mornings, group of 4" },
    ],
    tip: { title: "His serve reset", body: "Toss ten balls and let them drop without swinging. If they don’t land in the same spot, your swing isn’t the problem." },
    status: "4 private slots open this month",
  },
  {
    slug: "nora-lindqvist",
    name: "Nora Lindqvist",
    first: "Nora",
    last: "Lindqvist",
    title: "Doubles Coach",
    role: "Doubles squad · speaks SV / EN / ES",
    image: nora,
    bio: "Teaches pairs to move as one, and sets the draws for our Friday match nights.",
    langs: "SV · EN · ES",
    languages: ["Swedish", "English", "Spanish"],
    since: 2022,
    based: "Hard courts 7–8 · Doubles squad",
    lead: "Nora learned her tennis indoors in Gothenburg, where winter courts are scarce and four players share every hour. Doubles was the only way to play, and it is still what she loves to teach.",
    about: [
      "Nora played doubles for her club in the Swedish league through her twenties, usually on the left side and usually as the one doing the talking. She started coaching the club’s women’s team in 2015.",
      "She moved to Valencia in 2022 with a suitcase and a remote contract she soon gave up. Within a year the doubles squad had grown from one court to two, with a waiting list each September.",
      "On match nights she is the person with the clipboard. She levels the draws herself, and she is strict about one rule: you swap partners every round.",
    ],
    quote: "Good pairs aren’t the best two players. They’re the two who talk before the point.",
    stats: [
      ["4", "years at Overspin"],
      ["48", "squad players a season"],
      ["2", "squad evenings a week"],
    ],
    specialties: ["Doubles formations", "First volley", "Poaching", "Return placement", "Partner signals", "Match-night draws"],
    focus: [
      { title: "Move together", body: "Two players, one rope. We train the distance between partners until it looks after itself." },
      { title: "The first volley", body: "Deep and down the middle first. Angles come later, when the court is open." },
      { title: "Talk early", body: "Simple calls and hand signals, so nobody wonders whose ball it was." },
    ],
    career: [
      { year: "2008", title: "League doubles in Gothenburg", body: "Plays her first season for the club’s senior team." },
      { year: "2015", title: "Starts coaching", body: "Takes on the women’s team and the winter doubles evenings." },
      { year: "2019", title: "PTR Professional", body: "Certifies in English so she can teach abroad." },
      { year: "2022", title: "Joins Overspin", body: "Starts the doubles squad with eight players on one court." },
      { year: "2026", title: "Doubles Coach", body: "Runs the squad, the ladder and the Friday match nights." },
    ],
    credentials: ["PTR Professional", "Swedish club coach diploma", "RPT Level 1, Registro Profesional de Tenis", "Sports first aid (2026)"],
    week: [
      { day: "Mon & Wed", slots: "18:00–20:00 private pairs · 20:00–21:30 squad" },
      { day: "Tue & Thu", slots: "09:00–12:00 private lessons" },
      { day: "Friday", slots: "20:00–23:00 match nights, every second week in season" },
    ],
    programs: ["doubles-squad"],
    rates: [
      { label: "Private · 60 min", price: "€48", note: "Members €38" },
      { label: "Pair lesson · 60 min", price: "€27 pp", note: "Come with your partner" },
      { label: "Squad trial", price: "€15", note: "One evening, level 3.5+" },
    ],
    tip: { title: "Her rule for the middle ball", body: "The player with the forehand takes it. Agree on that before the first point and half of your arguments disappear." },
    status: "2 squad places from January",
  },
  {
    slug: "samuel-rey",
    name: "Samuel Rey",
    first: "Samuel",
    last: "Rey",
    title: "Cardio Tennis Coach",
    role: "Cardio tennis · speaks ES / PT / EN",
    image: samuel,
    bio: "Runs the loudest hour of the week, where beginners and league players sweat together.",
    langs: "ES · PT · EN",
    languages: ["Spanish", "Portuguese", "English"],
    since: 2023,
    based: "Hard court 8 · Cardio tennis",
    lead: "Samuel came to tennis late, through fitness coaching. He builds sessions around heart rate instead of level, so everybody finishes equally tired and nobody waits in a queue.",
    about: [
      "Samuel was born in Las Palmas and worked as a personal trainer in Lisbon for six years. A client dragged him onto a tennis court in 2016, and within two summers he was teaching there.",
      "He joined Overspin in 2023 to start cardio tennis with a speaker, some cones and six curious members. It now fills three sessions a week, and a third of the players had never held a racket before.",
      "He plans every hour like a playlist: a slow opening, three peaks and a proper cool-down. The heart-rate straps are there to hold people back as often as to push them.",
    ],
    quote: "If you’re standing still, I’ve planned the drill badly.",
    stats: [
      ["3", "years at Overspin"],
      ["500+", "balls hit per session"],
      ["1 in 3", "new to tennis"],
    ],
    specialties: ["Cardio tennis", "Heart-rate training", "First-time players", "Agility ladders", "Group energy", "Coaching in Portuguese"],
    focus: [
      { title: "Always moving", body: "No lines and no lectures. You hit, you move and you are back in within ten seconds." },
      { title: "Your own effort", body: "Targets are set by heart rate, so two very different players can share one drill." },
      { title: "Technique by stealth", body: "Short cues between games. You improve without noticing you had a lesson." },
    ],
    career: [
      { year: "2012", title: "Personal trainer in Lisbon", body: "Works with runners, office teams and first-time gym members." },
      { year: "2016", title: "Picks up a racket", body: "Joins a client for one hit and signs up for lessons the same week." },
      { year: "2018", title: "Starts teaching", body: "Leads beginner groups and early morning fitness on court." },
      { year: "2023", title: "Joins Overspin", body: "Launches cardio tennis with six members on hard court 8." },
      { year: "2026", title: "Cardio Tennis Coach", body: "Leads three sessions a week and the club’s beginner evenings." },
    ],
    credentials: ["RPT Level 1, Registro Profesional de Tenis", "Cardio tennis instructor", "Personal trainer diploma, Lisbon", "First aid & defibrillator training (2026)"],
    week: [
      { day: "Tue & Fri", slots: "17:00–19:00 private · 19:00–20:00 cardio" },
      { day: "Saturday", slots: "09:00–10:00 cardio · 10:30–13:00 beginners" },
      { day: "Mon & Thu", slots: "07:00–10:00 early private lessons" },
    ],
    programs: ["cardio-tennis"],
    rates: [
      { label: "Private · 60 min", price: "€48", note: "Members €38" },
      { label: "Cardio drop-in", price: "€16", note: "One hour, strap included" },
      { label: "First racket hour", price: "€25 pp", note: "Beginners, 2 to 4 players" },
    ],
    tip: { title: "His two-minute finisher", body: "Rally from the service line and touch the net after every shot. Two minutes on, one off, three rounds." },
    status: "Cardio places open this week",
  },
  {
    slug: "carla-benet",
    name: "Carla Benet",
    first: "Carla",
    last: "Benet",
    title: "Holiday Camps Coordinator",
    role: "Holiday camps & juniors · speaks ES / VA / EN",
    image: carla,
    bio: "Plans every camp week down to the snack break, and coaches the under-tens during term.",
    langs: "ES · VA · EN",
    languages: ["Spanish", "Valencian", "English"],
    since: 2021,
    based: "Courts 4–6 · Holiday camps",
    lead: "Carla was one of our first academy juniors. She now runs the camps she would have loved at ten: plenty of tennis, plenty of games, and a coach who knows every name by Monday lunch.",
    about: [
      "Carla grew up in Russafa and joined the junior academy when it opened in 2017, at sixteen. She helped out at her first holiday camp a year later and found she liked planning the week even more than playing in it.",
      "She studied primary teaching in Valencia and joined the coaching team in 2021. Her camps borrow from the classroom: small groups, clear rules and a new challenge before anyone gets bored.",
      "During term she coaches the under-tens alongside Tomás. In the holidays she leads a crew of assistants and keeps a list of every child’s allergies, nicknames and favourite game.",
    ],
    quote: "A good camp day ends with sandy socks and one new friend.",
    stats: [
      ["5", "years coaching here"],
      ["9", "camp weeks a year"],
      ["6", "children per group"],
    ],
    specialties: ["First-time juniors", "Holiday camps", "Games-based learning", "Under-tens", "Shy starters", "Coaching in Valencian"],
    focus: [
      { title: "Everyone plays", body: "Smaller courts and softer balls, so a real rally happens on the first morning." },
      { title: "Teams, not tables", body: "Mixed teams collect points all week for effort, fair calls and helping out." },
      { title: "A calm routine", body: "Same start, same snack time, same goodbye. Nervous children settle by Tuesday." },
    ],
    career: [
      { year: "2017", title: "Academy junior", body: "Joins the first Overspin junior groups at sixteen." },
      { year: "2018", title: "Camp assistant", body: "Spends July handing out rackets, water and plasters." },
      { year: "2021", title: "Joins the coaching team", body: "Takes the Saturday under-tens while finishing her degree." },
      { year: "2023", title: "Primary teaching degree", body: "Graduates in Valencia and starts coaching full-time." },
      { year: "2026", title: "Holiday Camps Coordinator", body: "Plans nine camp weeks across Christmas, Easter and summer." },
    ],
    credentials: ["RPT Level 1, Registro Profesional de Tenis", "RPT Mini-tennis specialist", "Degree in Primary Education, Valencia", "Child safeguarding certificate (2026)"],
    week: [
      { day: "Mon – Thu", slots: "16:30–18:00 under-tens · 18:00–19:00 private" },
      { day: "Saturday", slots: "10:00–12:00 junior match play" },
      { day: "School holidays", slots: "Mon–Fri 09:00–14:00 camp" },
    ],
    programs: ["holiday-camps", "junior-academy"],
    rates: [
      { label: "Junior private · 45 min", price: "€36", note: "Ages 6–12" },
      { label: "Holiday camp", price: "€195", note: "One week, lunch included" },
      { label: "Friends lesson", price: "€18 pp", note: "3 or 4 children, 60 min" },
    ],
    tip: { title: "Her rainy-day game", body: "Roll a sock into a ball and keep it up with an open hand. Count out loud. Ten in a row is harder than it sounds." },
    status: "Easter camp list now open",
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
  {
    quote:
      "I came back to tennis at sixty-six, after a long break. Now I play doubles twice a week, and my knees complain less than they did on the sofa.",
    name: "Vicent Soler",
    meta: "Doubles squad · 3.5 level",
    avatar: vicent,
  },
  {
    quote:
      "I booked the clay camp as a holiday. On Monday I slid straight past the ball. By Friday I was sliding into it, and I’ve booked again for May.",
    name: "Hana Keller",
    meta: "Clay camp · visiting from Zürich",
    avatar: hana,
  },
  {
    quote:
      "I hate gyms. Cardio tennis is the first workout I’ve kept up for a whole year, mostly because I forget that it is one.",
    name: "Malik Osei",
    meta: "Cardio tennis · beginner",
    avatar: malik,
  },
  {
    quote:
      "Dani changed one thing in my toss and refused to talk about anything else for three weeks. I haven’t double-faulted a match away since.",
    name: "Elena Costa",
    meta: "Private lessons · 3.0 level",
    avatar: elena,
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

export type Article = {
  slug: string;
  title: string;
  tag: string;
  date: string;
  read: string;
  image: string;
  /** Photo or position for the wide article banner, where the card crop would cut the subject. */
  banner?: { image?: string; position: string };
  excerpt: string;
  body?: string[];
};

export const journal: Article[] = [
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
    banner: { image: programPerformance, position: "50% 50%" },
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
    banner: { position: "50% 66%" },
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
  {
    slug: "clay-or-hard-court-shoes",
    title: "Clay shoes or hard-court shoes: do you need both?",
    tag: "Gear",
    date: "07 Sep 2026",
    read: "4 min",
    image: journalShoes,
    excerpt: "Turn your shoe over before you walk on. The pattern under your foot decides whether you slide, stick or slip.",
    body: [
      "Clay shoes carry a tight zigzag pattern, called herringbone, across the whole sole. It bites when you push off and lets the clay fall out again when you slide. That is why a good slide feels smooth and not like a skid.",
      "Hard-court shoes solve a different problem. The surface is rough and does not give, so the rubber is tougher and the pattern is more open. On our clay those grooves fill up after a few games, and grip goes with them.",
      "The swap costs you in the other direction too. Clay soles are softer and wear down quickly on acrylic. If you play once a week on both surfaces, an all-court pair is a fair compromise. If you play mostly on courts 1 to 6, buy clay shoes first.",
      "Whatever you wear, knock the soles clean with your racket frame at each change of ends, and brush them before you step onto a hard court. Clay dust on acrylic is slippery for the next players.",
      "Not sure what you have? Bring your shoes to the pro shop before your next booking and we’ll check the soles with you.",
    ],
  },
  {
    slug: "when-to-restring",
    title: "When to restring: five signs your strings are done",
    tag: "Gear",
    date: "24 Aug 2026",
    read: "5 min",
    image: journalStrings,
    excerpt: "Most club players wait until a string snaps. By then the racket has been playing badly for months.",
    body: [
      "Strings start losing tension as soon as they leave the machine, and they keep losing it while the racket sits in your bag. You adjust without noticing, usually by swinging shorter to keep the ball in.",
      "Look for five signs. The strings stay out of line after a point. You can see notches where they cross. The ball flies long on your normal swing. The sound turns dull. Your elbow starts to talk to you the morning after.",
      "There is an old rule: restring as many times a year as you play each week. It is easy to remember, but it is generous. Counting hours works better, because two short hits and two long matches are not the same week.",
      "Polyester needs the closest watch. It rarely breaks, so it stays in the frame long after it has gone dead. Softer multifilament strings usually hold their tension better and are kinder to the arm, which is why we suggest them to most adult beginners.",
      "Heat makes all of this faster, and Valencia has plenty of it. Don’t leave your racket in the car in August. Write the stringing date on a piece of tape inside the throat and you’ll never have to guess again.",
    ],
  },
];
