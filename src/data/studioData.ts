export type ServiceId =
  | 'Website Development'
  | 'Web Application Development'
  | 'AI Voice Assistants'
  | 'Business Automation';

export type AccentTone = 'primary' | 'secondary';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: ServiceId;
  summary: string;
  accent: AccentTone;
  timeline: string;
  startingScope: string;
  idealFor: string[];
  deliverables: string[];
  outcome: string;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  accent: AccentTone;
  spanWide?: boolean;
  iconKey: 'code' | 'smartphone' | 'dollar' | 'message' | 'shield';
}

export type ProjectCategory = 'Website' | 'Web Application' | 'AI Voice';

export interface ProjectItem {
  id: 'luxury-hotel' | 'cottage-app' | 'ai-voice';
  category: ProjectCategory;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  accent: AccentTone;
  demoLabel: string;
  highlights: string[];
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  accent: AccentTone;
  iconKey: 'compass' | 'pen' | 'code' | 'rocket';
}

export interface IndustrySector {
  name: string;
  focus: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_tech_interface_1798142737121.jpg';

export const SERVICES: ServiceItem[] = [
  {
    id: 'Website Development',
    number: '01',
    title: 'Website Development',
    summary:
      'Professional business websites, landing pages, portfolios and responsive websites.',
    accent: 'primary',
    timeline: '2–4 weeks typical launch',
    startingScope: 'Custom design & mobile-first build',
    idealFor: ['Hotels & Resorts', 'Restaurants', 'Clinics', 'Local Brands'],
    deliverables: [
      'Custom responsive design tailored to your brand',
      'Fast-loading pages with SEO structure & metadata',
      'Direct enquiry, booking, or WhatsApp contact flows',
      'Analytics setup and clean content handoff',
    ],
    outcome:
      'Gives visitors a clear path to understand your offer and contact or book with you directly from any device.',
  },
  {
    id: 'Web Application Development',
    number: '02',
    title: 'Web Application Development',
    summary:
      'Custom booking systems, business dashboards, inventory management and customer management applications.',
    accent: 'secondary',
    timeline: '4–8 weeks typical launch',
    startingScope: 'End-to-end tailored workflow app',
    idealFor: ['Cottage & Resort Operators', 'Multi-staff Clinics', 'Service SMBs'],
    deliverables: [
      'Custom reservation, scheduling, or CRM interface',
      'Role-friendly admin views for staff and owners',
      'Live availability tracking and status workflows',
      'Secure cloud deployment and database architecture',
    ],
    outcome:
      'Replaces scattered spreadsheets and manual chat threads with one organized dashboard your team actually enjoys using.',
  },
  {
    id: 'AI Voice Assistants',
    number: '03',
    title: 'AI Voice Assistants',
    summary:
      'Intelligent voice assistants that answer customer enquiries, provide business information and handle appointment requests.',
    accent: 'primary',
    timeline: '2–5 weeks typical launch',
    startingScope: 'Configured knowledge & booking flow',
    idealFor: ['Clinics & Dental Practices', 'Salons & Spas', 'Hospitality Desks'],
    deliverables: [
      'Natural conversational voice flow grounded in your services',
      '24/7 answers for hours, location, pricing, and policies',
      'Structured appointment request & callback capture',
      'Clear call summary logs sent to your team',
    ],
    outcome:
      'Captures customer enquiries after hours and during busy peak periods so fewer calls go unanswered.',
  },
  {
    id: 'Business Automation',
    number: '04',
    title: 'Business Automation',
    summary:
      'Digital solutions that reduce repetitive manual work across bookings, notifications, invoicing, and daily workflows.',
    accent: 'secondary',
    timeline: '1–4 weeks typical launch',
    startingScope: 'Targeted workflow & integration build',
    idealFor: ['Startups', 'Growing Operations Teams', 'Independent Owners'],
    deliverables: [
      'Automated booking confirmations and reminder messages',
      'Lead routing to email, WhatsApp, or internal sheets',
      'Invoice drafts, follow-ups, and recurring status reports',
      'Reliable tool-to-tool integrations with error alerts',
    ],
    outcome:
      'Frees up hours of repetitive admin each week so your staff can focus on guests, patients, and clients.',
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'custom',
    title: 'Custom-built solutions',
    description:
      'Designed and coded from scratch to fit your business model, never forced into rigid templates.',
    accent: 'primary',
    iconKey: 'code',
  },
  {
    id: 'responsive',
    title: 'Modern and responsive designs',
    description:
      'Sharp visual hierarchy and fast performance across desktop, tablet, and mobile devices.',
    accent: 'secondary',
    iconKey: 'smartphone',
  },
  {
    id: 'affordable',
    title: 'Affordable solutions for growing businesses',
    description:
      'Transparent, practical project scopes built for hotels, clinics, restaurants, and local brands.',
    accent: 'primary',
    iconKey: 'dollar',
  },
  {
    id: 'direct',
    title: 'Direct communication with the developer',
    description:
      'Speak directly with the person designing and building your product—no account-manager relays.',
    accent: 'secondary',
    iconKey: 'message',
  },
  {
    id: 'support',
    title: 'Ongoing support',
    description:
      'Reliable post-launch maintenance, updates, and technical assistance as your operations scale.',
    accent: 'primary',
    spanWide: true,
    iconKey: 'shield',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'luxury-hotel',
    category: 'Website',
    title: 'Luxury Hotel Website',
    description:
      'Editorial hospitality showcase with suite galleries, instant date availability, and a streamlined direct-booking flow.',
    image: '/src/assets/images/demo_luxury_hotel_1798142737741.jpg',
    imageAlt: 'Cliffside boutique luxury hotel suite with infinity pool at twilight',
    accent: 'primary',
    demoLabel: 'Preview Booking Flow',
    highlights: ['Suite selection & pricing', 'Night & guest estimator', 'Direct request capture'],
  },
  {
    id: 'cottage-app',
    category: 'Web Application',
    title: 'Cottage Management Web Application',
    description:
      'Unified operations dashboard managing unit reservations, housekeeping schedules, and guest check-in status in real time.',
    image: '/src/assets/images/demo_cottage_app_1798142737913.jpg',
    imageAlt: 'Laptop displaying dark-mode cottage hospitality operations dashboard',
    accent: 'secondary',
    demoLabel: 'Try Operations Board',
    highlights: ['Live unit status filtering', 'Housekeeping cycle controls', 'Check-in / check-out actions'],
  },
  {
    id: 'ai-voice',
    category: 'AI Voice',
    title: 'AI Voice Assistant for Business',
    description:
      'Conversational voice agent answering service questions, sharing opening hours, and booking clinic or salon appointments.',
    image: '/src/assets/images/demo_ai_voice_1798142738804.jpg',
    imageAlt: 'Sculptural violet and blue acoustic soundwave representing AI voice assistant',
    accent: 'primary',
    demoLabel: 'Test Voice Simulator',
    highlights: ['Clinic, salon & resort modes', 'Natural call transcript', 'Structured booking capture'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'discover',
    number: '01',
    title: 'Discover',
    description:
      'Understand the business requirements, customer journey, and operational bottlenecks.',
    accent: 'primary',
    iconKey: 'compass',
  },
  {
    id: 'design',
    number: '02',
    title: 'Design',
    description:
      'Create the UI and experience with clear hierarchy, accessibility, and responsive layouts.',
    accent: 'secondary',
    iconKey: 'pen',
  },
  {
    id: 'develop',
    number: '03',
    title: 'Develop',
    description:
      'Build and test the solution with clean code, reliable integrations, and AI workflows.',
    accent: 'primary',
    iconKey: 'code',
  },
  {
    id: 'deliver',
    number: '04',
    title: 'Deliver',
    description:
      'Launch smoothly and provide ongoing support so your team runs with confidence.',
    accent: 'secondary',
    iconKey: 'rocket',
  },
];

export const INDUSTRIES: IndustrySector[] = [
  { name: 'Hotels & Resorts', focus: 'Direct booking sites & guest desks' },
  { name: 'Restaurants', focus: 'Digital menus & table reservations' },
  { name: 'Salons & Spas', focus: 'Automated appointment reminders' },
  { name: 'Clinics', focus: 'Patient intake & voice reception' },
  { name: 'Startups', focus: 'MVPs & internal web applications' },
  { name: 'Small Business Owners', focus: 'Web presence & daily automation' },
];

export interface HotelSuiteDemo {
  id: string;
  name: string;
  view: string;
  size: string;
  guests: number;
  nightlyRate: number;
  perks: string[];
}

export const HOTEL_SUITES_DEMO: HotelSuiteDemo[] = [
  {
    id: 'cliffside-infinity',
    name: 'Cliffside Infinity Suite',
    view: 'Ocean Horizon',
    size: '68 sqm',
    guests: 2,
    nightlyRate: 420,
    perks: ['Heated plunge pool', 'Private twilight terrace', 'Late 1 PM checkout'],
  },
  {
    id: 'stone-villa',
    name: 'Horizon Stone Villa',
    view: 'Coastal Ridge',
    size: '104 sqm',
    guests: 4,
    nightlyRate: 640,
    perks: ['Two king bedrooms', 'Outdoor rain shower', 'In-villa dining bar'],
  },
  {
    id: 'olive-loft',
    name: 'Terrace Courtyard Loft',
    view: 'Olive Grove',
    size: '54 sqm',
    guests: 2,
    nightlyRate: 310,
    perks: ['Fireplace lounge', 'Garden stone patio', 'Artisan minibar'],
  },
];

export type OccupancyState = 'Occupied' | 'Arriving' | 'Available';
export type HousekeepingState = 'Clean' | 'Turnover' | 'Inspected';

export interface CottageUnit {
  id: string;
  name: string;
  type: string;
  guest: string | null;
  dates: string;
  occupancy: OccupancyState;
  housekeeping: HousekeepingState;
  rate: number;
}

export const INITIAL_COTTAGES: CottageUnit[] = [
  {
    id: 'C-01',
    name: 'Pinecrest Cabin',
    type: '2 Bed · Lakeview',
    guest: 'Daniel & Maya Brooks',
    dates: 'Dec 23 – Dec 27',
    occupancy: 'Occupied',
    housekeeping: 'Clean',
    rate: 240,
  },
  {
    id: 'C-02',
    name: 'Cedar Ridge Cottage',
    type: '1 Bed · Fireplace',
    guest: 'Hannah Gallagher',
    dates: 'Dec 24 – Dec 26',
    occupancy: 'Arriving',
    housekeeping: 'Inspected',
    rate: 195,
  },
  {
    id: 'C-03',
    name: 'Fern Valley Retreat',
    type: '3 Bed · Family',
    guest: null,
    dates: 'Open tonight',
    occupancy: 'Available',
    housekeeping: 'Turnover',
    rate: 310,
  },
  {
    id: 'C-04',
    name: 'Harbor Stone House',
    type: '2 Bed · Waterfront',
    guest: 'Omar & Leila Haddad',
    dates: 'Dec 22 – Dec 25',
    occupancy: 'Occupied',
    housekeeping: 'Clean',
    rate: 275,
  },
  {
    id: 'C-05',
    name: 'Meadowlark Studio',
    type: '1 Bed · Garden',
    guest: null,
    dates: 'Open tonight',
    occupancy: 'Available',
    housekeeping: 'Inspected',
    rate: 165,
  },
  {
    id: 'C-06',
    name: 'Summit Glass Lodge',
    type: '2 Bed · Panoramic',
    guest: 'Claire Takahashi',
    dates: 'Dec 24 – Dec 29',
    occupancy: 'Arriving',
    housekeeping: 'Turnover',
    rate: 340,
  },
];

export type VoiceScenarioId = 'clinic' | 'resort' | 'salon';

export interface VoicePrompt {
  id: string;
  question: string;
  answer: string;
  capturedDetail?: string;
}

export interface VoiceScenario {
  id: VoiceScenarioId;
  businessName: string;
  role: string;
  greeting: string;
  hours: string;
  prompts: VoicePrompt[];
}

export const VOICE_SCENARIOS: Record<VoiceScenarioId, VoiceScenario> = {
  clinic: {
    id: 'clinic',
    businessName: 'Harborview Dental Clinic',
    role: 'AI Reception Assistant',
    greeting:
      'Hello, thanks for calling Harborview Dental Clinic. I can help with opening hours, check-up pricing, or requesting an appointment.',
    hours: 'Mon–Sat, 8:30 AM – 6:30 PM',
    prompts: [
      {
        id: 'hours',
        question: 'Are you open this Saturday?',
        answer:
          'Yes, Harborview Dental is open this Saturday from 8:30 AM to 4:00 PM. Morning hygiene slots are filling quickly—would you like me to hold an appointment request?',
      },
      {
        id: 'pricing',
        question: 'How much is a routine check-up and clean?',
        answer:
          'A comprehensive exam with digital X-rays and professional cleaning is $145 for new patients, or covered under most preventive insurance plans.',
      },
      {
        id: 'book',
        question: 'Book a check-up for Tuesday morning.',
        answer:
          'I have requested Tuesday at 10:15 AM with Dr. Priya Nair. Our front desk will send a confirmation SMS within 15 minutes.',
        capturedDetail: 'Check-up & clean · Tuesday, 10:15 AM',
      },
    ],
  },
  resort: {
    id: 'resort',
    businessName: 'Solstice Bay Resort',
    role: 'AI Concierge Voice Desk',
    greeting:
      'Welcome to Solstice Bay Resort. Ask me about suite availability, airport transfers, dining hours, or spa reservations.',
    hours: 'Front desk 24/7 · Check-in 3:00 PM',
    prompts: [
      {
        id: 'checkin',
        question: 'What time is check-in and early drop-off?',
        answer:
          'Standard check-in begins at 3:00 PM and check-out is 11:00 AM. You are welcome to drop luggage anytime from 9:00 AM and use the infinity pool while your suite is prepared.',
      },
      {
        id: 'transfer',
        question: 'Do you offer airport pickup?',
        answer:
          'Yes, private sedan transfers from the airport take 35 minutes and are $65 each way. Sharing your flight number lets our driver track delays automatically.',
      },
      {
        id: 'reserve',
        question: 'Hold a sunset dinner table for two.',
        answer:
          'I have logged a terrace table request for 2 guests at 6:30 PM at Cliffside Kitchen. Our host team will confirm shortly by WhatsApp.',
        capturedDetail: 'Cliffside Kitchen · 2 guests at 6:30 PM',
      },
    ],
  },
  salon: {
    id: 'salon',
    businessName: 'Loom & Linen Hair Studio',
    role: 'AI Booking Assistant',
    greeting:
      'Hi there, you have reached Loom & Linen Hair Studio. I can share service prices, stylist availability, or book your next visit.',
    hours: 'Tue–Sun, 10:00 AM – 7:00 PM',
    prompts: [
      {
        id: 'services',
        question: 'What does a cut and blow-dry cost?',
        answer:
          'Signature haircut and blow-dry styling starts at $78 for a senior stylist and takes roughly 60 minutes, including a wash and scalp massage.',
      },
      {
        id: 'parking',
        question: 'Is there parking near the studio?',
        answer:
          'Yes, we validate 90 minutes of complimentary parking at the Elm Street Garage right behind the studio.',
      },
      {
        id: 'book',
        question: 'Reserve a trim with Maya this Friday.',
        answer:
          'I have penciled in a request with Maya for Friday at 2:30 PM. You will receive a text confirmation as soon as the chair is locked in.',
        capturedDetail: 'Haircut & style w/ Maya · Friday, 2:30 PM',
      },
    ],
  },
};
