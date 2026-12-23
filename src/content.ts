export type Tone = 'green' | 'tea' | 'forest' | 'clay' | 'sand' | 'mint';
export interface MediaItem {
  src: string | null;
  tone: Tone;
  alt: string;
  video?: string | null;
}
export interface Link { label: string; href: string }
export interface SessionRow {
  date: string;
  name: string;
  temp: string;
  fill: number;
  action?: string;
  count?: number;
}
export interface SessionTab { id: string; label: string; rows: SessionRow[] }
export interface Person { name: string; quote: string; media: MediaItem }

export const site: {
  name: string; wordmark: [string, string]; place: string; water: number; cta: Link; nav: Link[]; socials: string[];
} = {
  name: 'GDG Madurai',
  wordmark: ['GDG', 'MDU'],
  place: 'Google Developer Groups Madurai',
  water: 28,
  cta: { label: 'Login', href: '/login' },
  nav: [
    { label: 'Sessions', href: '#sessions' },
    { label: 'The Regulars', href: '#regulars' },
    { label: 'The Hub', href: '#club' },
    { label: 'The Madurai 50', href: '#fifty' },
    { label: 'Say hello', href: '#contact' },
  ],
  socials: ['Meetup', 'LinkedIn', 'YouTube'],
};

export const hero: { lines: string[]; scribble: string; media: MediaItem; next: { label: string; when: string } } = {
  lines: ['We build', 'in Madurai'],
  scribble: 'Vanakkam, devs!',
  media: {
    src: 'img/hero.webp',
    video: null,
    tone: 'forest',
    alt: 'Meenakshi Amman Temple gopuram in Madurai rendered in two-tone risograph print',
  },
  next: { label: 'Next meetup', when: 'Sat 27 Dec, 10:00 AM' },
};

export const manifesto: { text: string; pileTitle: string[]; photos: MediaItem[] } = {
  text:
    'Built by developers across the temple city, we are an open collective of *blue:dawn builders* who show up every month. The filter coffee is *red:hot*, the talks are *yellow:sharp*, and the community in between is the *green:warmest* you will ever meet.',
  pileTitle: ['Every.', 'Single.', 'Month.'],
  photos: [
    { src: 'img/pile-1.webp', tone: 'tea', alt: 'Developers collaborating with laptops over steel filter coffee tumblers in Madurai' },
    { src: 'img/pile-2.webp', tone: 'forest', alt: 'Overhead fresh jasmine garlands at the Madurai flower market' },
    { src: 'img/pile-3.webp', tone: 'clay', alt: 'Grand pillars and arches of Thirumalai Nayakkar Mahal in Madurai' },
    { src: 'img/pile-4.webp', tone: 'green', alt: 'GDG Madurai Event Passport booklet with round check-in stamps' },
    { src: 'img/pile-5.webp', tone: 'sand', alt: 'Traditional South Indian snacks served on a banana leaf beside a laptop' },
    { src: 'img/pile-6.webp', tone: 'mint', alt: 'Young developers gathering outside a Madurai auditorium after a meetup' },
  ],
};

export const mosaic: { lines: (string | MediaItem)[][]; caption: string } = {
  lines: [
    ['Iconic', { src: 'img/pill-1.webp', tone: 'tea', alt: 'Carved South Indian stone temple pillar texture' }, 'Madurai'],
    ['of', { src: 'img/pill-2.webp', tone: 'clay', alt: 'Filter coffee poured between stainless steel dabara and tumbler' }, 'filter', 'coffee'],
    ['and', 'bold', { src: 'img/pill-3.webp', tone: 'forest', alt: 'Glowing laptop screen with code inside a dark auditorium' }],
    [{ src: 'img/pill-4.webp', tone: 'green', alt: 'Energetic tech conference crowd cheering with raised hands' }, 'builders'],
  ],
  caption:
    'From Meenakshi Amman Temple to late-night hackathons, open every month of the year. Nobody here builds alone. Everybody here ships.',
};

export const sessions: { title: string; scribble: string; tabs: SessionTab[]; more: Link } = {
  title: 'Sessions',
  scribble: 'see you Saturday',
  tabs: [
    {
      id: 'meetups',
      label: 'Meetups',
      rows: [
        { date: '27 Dec', name: 'DevFest Madurai Kickoff', temp: 'Full day', fill: 0.85, action: 'RSVP' },
        { date: '10 Jan', name: 'Build with AI Workshop', temp: '3 hrs', fill: 0.6, action: 'RSVP' },
        { date: '24 Jan', name: 'Cloud Study Jam', temp: '2 hrs', fill: 1, action: 'Waitlist' },
        { date: '7 Feb', name: 'Flutter & Firebase Lab', temp: '3 hrs', fill: 0.45, action: 'RSVP' },
        { date: '21 Feb', name: 'Open Source Saturday', temp: '4 hrs', fill: 0.55, action: 'Enter' },
      ],
    },
    {
      id: 'log',
      label: 'Event log',
      rows: [
        { date: '13 Dec', name: 'Winter Dev Meetup', temp: '10:00 AM', fill: 0.72, count: 148 },
        { date: '29 Nov', name: 'AI Builders Jam', temp: '09:30 AM', fill: 0.65, count: 132 },
        { date: '15 Nov', name: 'Web & Next.js Night', temp: '05:00 PM', fill: 0.52, count: 104 },
        { date: '1 Nov', name: 'Community Kickoff', temp: '10:00 AM', fill: 0.8, count: 164 },
      ],
    },
    {
      id: 'workshops',
      label: 'Workshops',
      rows: [
        { date: '17 Jan', name: 'Hands-on Gemini API', temp: '2.5 hrs', fill: 0.9, action: 'RSVP' },
        { date: '31 Jan', name: 'Next.js App Router', temp: '3 hrs', fill: 0.7, action: 'RSVP' },
        { date: '14 Feb', name: 'Event Passport Hack', temp: '4 hrs', fill: 0.4, action: 'Enter' },
      ],
    },
  ],
  more: { label: 'Full schedule', href: '#sessions' },
};

export const regulars: { title: string; scribble: string; intro: string; people: Person[] } = {
  title: 'The Regulars',
  scribble: 'since day one',
  intro:
    'Students, founders, designers, and engineers from across Madurai. These are the people who keep the talks sharp and the coffee pouring.',
  people: [
    { name: 'Organizer 1', quote: 'I came for one tech talk. I stayed to build the whole chapter.', media: { src: null, tone: 'tea', alt: 'GDG Madurai organizer portrait' } },
    { name: 'Organizer 2', quote: 'The first demo is always nerve-wracking. After that, it feels like home.', media: { src: null, tone: 'green', alt: 'GDG Madurai speaker portrait' } },
    { name: 'Organizer 3', quote: 'Best Saturday morning in Madurai, and the filter coffee is unbeatable.', media: { src: null, tone: 'clay', alt: 'GDG Madurai mentor portrait' } },
    { name: 'Organizer 4', quote: 'Shipped my first production app with three friends I met right here.', media: { src: null, tone: 'sand', alt: 'GDG Madurai volunteer portrait' } },
    { name: 'Organizer 5', quote: 'Learned Next.js in a workshop. Mentored a full room the next month.', media: { src: null, tone: 'mint', alt: 'GDG Madurai community lead portrait' } },
    { name: 'Organizer 6', quote: 'This room turns side projects into real products every single season.', media: { src: null, tone: 'tea', alt: 'GDG Madurai speaker portrait' } },
    { name: 'Organizer 7', quote: 'No gatekeeping, just curious builders showing up for each other.', media: { src: null, tone: 'green', alt: 'GDG Madurai organizer portrait' } },
  ],
};

export const club: {
  headline: string[];
  aside: { media: MediaItem; text: string };
  lists: { label: string; items: string[]; more?: string }[];
} = {
  headline: ['The community is', 'our happy place.'],
  aside: {
    media: {
      src: 'img/club-huts.webp',
      tone: 'tea',
      alt: 'Courtyard colonnade and scalloped arches of Thirumalai Nayakkar Mahal in Madurai',
    },
    text: 'No gatekeeping, no velvet rope, no corporate pitch decks. Every meetup is free, volunteer-run, and built for anyone curious enough to show up.',
  },
  lists: [
    { label: 'We run', items: ['DevFest Madurai', 'Build with AI', 'Cloud Study Jams', 'Flutter Meetups', 'Event Passport'] },
    { label: 'Building alongside', items: ['GDG Cloud Madurai', 'Women Techmakers', 'Local Engineering Colleges', 'Madurai Makers'], more: '+ 18 more' },
    { label: 'Powered by', items: ['1,200+ developers', '80+ volunteers', 'Endless filter coffee'] },
  ],
};

export interface FiftyEntry {
  name: string;
  media: MediaItem;
}

const pool: MediaItem[] = [
  { src: 'img/fifty/01-meenakshi-temple.webp', tone: 'forest', alt: 'Meenakshi Amman Temple gopuram and courtyard' },
  { src: 'img/fifty/02-azhagar-thiruvizha.webp', tone: 'sand', alt: 'Azhagar Thiruvizha golden horse vahanam procession' },
  { src: 'img/fifty/03-thirumalai-nayakkar-mahal.webp', tone: 'clay', alt: 'Thirumalai Nayakkar Mahal pillars and arches' },
  { src: 'img/fifty/04-st-marys-cathedral.webp', tone: 'tea', alt: 'St. Mary’s Cathedral twin spires' },
  { src: 'img/fifty/05-thiruparankundram.webp', tone: 'mint', alt: 'Thiruparankundram Murugan Temple and granite hill' },
  { src: 'img/fifty/06-vandiyur-teppakulam.webp', tone: 'green', alt: 'Vandiyur Mariamman Teppakulam tank and mandapam' },
  { src: 'img/fifty/07-madurai-jigarthanda.webp', tone: 'sand', alt: 'Chilled Madurai Jigarthanda glass on steel tray' },
  { src: 'img/fifty/08-gandhi-museum.webp', tone: 'tea', alt: 'Gandhi Memorial Museum arches and gardens' },
  { src: 'img/fifty/09-madurai-junction.webp', tone: 'sand', alt: 'Madurai Junction railway station and auto stand' },
  { src: 'img/fifty/10-event-passport.webp', tone: 'green', alt: 'Event Passport check-in desk and ink stamps' },
  { src: 'img/fifty/11-build-with-ai.webp', tone: 'tea', alt: 'Developers collaborating on laptops in workshop' },
  { src: 'img/fifty/13-filter-coffee-crew.webp', tone: 'sand', alt: 'Brass dabara filter coffee beside laptop' },
  { src: 'img/fifty/14-madurai-malli.webp', tone: 'forest', alt: 'Fresh jasmine garlands on banana leaves' },
  { src: 'img/fifty/16-goripalayam.webp', tone: 'sand', alt: 'Madurai busy corridor and transit street' },
  { src: 'img/fifty/17-banana-leaf-lunch.webp', tone: 'green', alt: 'Banana leaf tiffin meal and filter coffee' },
  { src: 'img/fifty/21-alagar-kovil.webp', tone: 'green', alt: 'Alagar Kovil gopuram against green hills' },
  { src: 'img/fifty/22-handloom-makers.webp', tone: 'clay', alt: 'Traditional Madurai handloom weaving' },
  { src: 'img/fifty/23-madurai-market.webp', tone: 'mint', alt: 'Morning produce and vegetable market' },
  { src: 'img/fifty/24-women-techmakers.webp', tone: 'tea', alt: 'Women Techmakers coding circle' },
  { src: 'img/fifty/25-hardware-lab.webp', tone: 'green', alt: 'Embedded hardware and breadboard demo' },
  { src: 'img/fifty/26-late-night-ship.webp', tone: 'clay', alt: 'Late-night street tea and parotta stall' },
  { src: 'img/fifty/27-campus-leads.webp', tone: 'mint', alt: 'Campus builders discussing on stone steps' },
  { src: 'img/fifty/28-palace-courtyard.webp', tone: 'sand', alt: 'Palace courtyard colonnade' },
  { src: 'img/fifty/29-lightning-talks.webp', tone: 'tea', alt: 'Speaker presenting mobile UI demo' },
];

const byFile = (file: string) => pool.find((m) => m.src === `img/fifty/${file}`) ?? pool[0];

const rawItems: FiftyEntry[] = [
  { name: 'Meenakshi Temple', media: byFile('01-meenakshi-temple.webp') },
  { name: 'Azhagar Thiruvizha', media: byFile('02-azhagar-thiruvizha.webp') },
  { name: 'Thirumalai Nayakkar Mahal', media: byFile('03-thirumalai-nayakkar-mahal.webp') },
  { name: 'St. Mary’s Cathedral', media: byFile('04-st-marys-cathedral.webp') },
  { name: 'Thiruparankundram', media: byFile('05-thiruparankundram.webp') },
  { name: 'Vandiyur Teppakulam', media: byFile('06-vandiyur-teppakulam.webp') },
  { name: 'Madurai Jigarthanda', media: byFile('07-madurai-jigarthanda.webp') },
  { name: 'Gandhi Museum', media: byFile('08-gandhi-museum.webp') },
  { name: 'DevFest Madurai', media: byFile('29-lightning-talks.webp') },
  { name: 'Event Passport', media: byFile('10-event-passport.webp') },
  { name: 'Build with AI', media: byFile('11-build-with-ai.webp') },
  { name: 'Cloud Study Jam', media: byFile('24-women-techmakers.webp') },
  { name: 'Filter Coffee Crew', media: byFile('13-filter-coffee-crew.webp') },
  { name: 'Madurai Malli', media: byFile('14-madurai-malli.webp') },
  { name: 'Vaigai River', media: byFile('06-vandiyur-teppakulam.webp') },
  { name: 'Goripalayam', media: byFile('16-goripalayam.webp') },
  { name: 'Anna Nagar', media: byFile('27-campus-leads.webp') },
  { name: 'KK Nagar', media: byFile('08-gandhi-museum.webp') },
  { name: 'Simmakkal', media: byFile('23-madurai-market.webp') },
  { name: 'Periyar Bus Stand', media: byFile('09-madurai-junction.webp') },
  { name: 'Teppakulam Nights', media: byFile('06-vandiyur-teppakulam.webp') },
  { name: 'Alagar Kovil', media: byFile('21-alagar-kovil.webp') },
  { name: 'Puthu Mandapam', media: byFile('28-palace-courtyard.webp') },
  { name: 'Vilakkuthoon', media: byFile('16-goripalayam.webp') },
  { name: 'Next.js Builders', media: byFile('11-build-with-ai.webp') },
  { name: 'Flutter Devs', media: byFile('29-lightning-talks.webp') },
  { name: 'Firebase Makers', media: byFile('25-hardware-lab.webp') },
  { name: 'Gemini Explorers', media: byFile('24-women-techmakers.webp') },
  { name: 'Open Source Hub', media: byFile('27-campus-leads.webp') },
  { name: 'UI/UX Collective', media: byFile('29-lightning-talks.webp') },
  { name: 'Design Systems', media: byFile('22-handloom-makers.webp') },
  { name: 'Campus Leads', media: byFile('27-campus-leads.webp') },
  { name: 'Volunteer Corps', media: byFile('10-event-passport.webp') },
  { name: 'First Demo Day', media: byFile('29-lightning-talks.webp') },
  { name: 'Late-Night Ship', media: byFile('26-late-night-ship.webp') },
  { name: 'Hackathon Finals', media: byFile('25-hardware-lab.webp') },
  { name: 'Lightning Talks', media: byFile('29-lightning-talks.webp') },
  { name: 'Saturday Coffee', media: byFile('13-filter-coffee-crew.webp') },
  { name: 'Banana Leaf Lunch', media: byFile('17-banana-leaf-lunch.webp') },
  { name: 'Badge Printers', media: byFile('10-event-passport.webp') },
  { name: 'Stage Crew', media: byFile('09-madurai-junction.webp') },
  { name: 'Photo Team', media: byFile('01-meenakshi-temple.webp') },
  { name: 'Workshop Mentors', media: byFile('24-women-techmakers.webp') },
  { name: 'First-Time Speakers', media: byFile('11-build-with-ai.webp') },
  { name: 'Open Madurai', media: byFile('23-madurai-market.webp') },
  { name: 'Riso Noticeboard', media: byFile('22-handloom-makers.webp') },
  { name: 'Temple City Devs', media: byFile('05-thiruparankundram.webp') },
  { name: 'Student Ambassadors', media: byFile('27-campus-leads.webp') },
  { name: 'Community Builders', media: byFile('28-palace-courtyard.webp') },
  { name: 'You, next?', media: byFile('10-event-passport.webp') },
];

export const fifty: {
  title: string;
  intro: string;
  names: string[];
  items: FiftyEntry[];
  photos: MediaItem[];
} = {
  title: 'The Madurai 50',
  intro: 'Fifty builders, landmarks, and moments that shaped our community.',
  names: rawItems.map((it) => it.name),
  items: rawItems,
  photos: pool,
};

export const contact: {
  quote: string[]; quoteBy: string; email: string; blocks: { label: string; lines: string[] }[]; marquee: string; legal: string;
} = {
  quote: ['“We build', 'the future', 'together.”'],
  quoteBy: 'Google Developer Groups Madurai · Since day one',
  email: 'hello@gdgmadurai.org',
  blocks: [
    { label: 'The hub', lines: ['Madurai, Tamil Nadu', 'Open to all developers', 'Free community events'] },
    { label: 'The meetups', lines: ['Every month, Saturdays', 'Tech talks & filter coffee'] },
  ],
  marquee: 'GDG Madurai · Build together · Learn together · Share together · Open to all · ',
  legal: '© 2026 Google Developer Groups Madurai · Non-profit community',
};
