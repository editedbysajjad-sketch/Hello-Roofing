export const BUSINESS_INFO = {
  name: 'Just Roofs LLC',
  owner: 'Troy Kusilek',
  primaryPhoneDisplay: '(715) 760-1737',
  primaryPhoneHref: 'tel:+17157601737',
  secondaryPhoneDisplay: '(715) 781-0239',
  secondaryPhoneHref: 'tel:+17157810239',
  email: 'justroofs1@yahoo.com',
  emailHref: 'mailto:justroofs1@yahoo.com',
  address: '1407 Riverside Dr, River Falls, WI 54022, United States',
  mapAddressQuery: '1407 Riverside Dr, River Falls, WI 54022',
  streetAddress: '1407 Riverside Dr',
  cityStateZip: 'River Falls, WI 54022',
  hoursWeekdays: 'Monday–Friday: 8:00 AM – 5:00 PM',
  hoursWeekend: 'Saturday–Sunday: Closed',
  serviceAreaShort: 'River Falls, WI & the St. Croix Valley',
  serviceAreaFull: 'River Falls, Wisconsin, St. Croix Valley Region, Wisconsin and Minnesota',
  facebookUrl: 'https://www.facebook.com/p/Just-Roofs-LLC-61573071253632/',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=1407+Riverside+Dr,+River+Falls,+WI+54022',
} as const;

export const GOOGLE_RATING = {
  score: '5.0',
  reviewCount: 57,
  headlineLabel: '5.0 ★ Rated on Google (57 Reviews)',
  shortLabel: '5.0 ★ Google Rating',
  detailLabel: '57 verified 5-star Google reviews',
} as const;

export const WEB3FORMS_CONFIG = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: '42fd7fb6-9369-4d36-b9d1-4a3bda0f27d8',
  subject: 'New Free Estimate Request - Just Roofs LLC',
  fromName: 'Just Roofs LLC Website',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const;

export const HERO_IMAGE = {
  src: '/assets/aistudio/image__69__bec735fc.png',
  alt: 'Two-story brick and white residential home with a newly installed charcoal architectural shingle roof by Just Roofs LLC',
};

export const ABOUT_MEDIA = {
  teamPhotoSrc: '/assets/aistudio/image__71__b50874fc.png',
  teamPhotoAlt:
    'Just Roofs LLC team member completing final job-site cleanup beneath a newly installed charcoal architectural shingle roof',
  gafCertificateSrc: '/assets/aistudio/image__73__abf51be4.png',
  gafCertificateAlt:
    'Official GAF Certified Roofing Contractor certificate awarded to Just Roofs LLC, GAF ID 1124851, Member Since 04/2020',
  gafId: '1124851',
  memberSince: '04/2020',
  warrantyName: 'GAF Weather Stopper® System Plus Ltd. Warranty',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  formServiceValue: string;
  imageSrc: string;
  imageAlt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'new-roof-installation',
    number: '01',
    title: 'New Roof Installation',
    description:
      'Residential and commercial asphalt shingle and metal roofing systems built for long-term protection and clean architectural curb appeal.',
    ctaLabel: 'Estimate for New Roof',
    formServiceValue: 'New Roof Installation',
    imageSrc: '/assets/aistudio/image__46__b6142c6c.png',
    imageAlt:
      'Just Roofs LLC crew installing a new construction residential roof with company yard sign in the foreground',
  },
  {
    id: 'roof-replacement',
    number: '02',
    title: 'Roof Replacement',
    description:
      'Professional roof tear-offs and replacements with dedicated on-site supervision from start to finish and thorough property cleanup.',
    ctaLabel: 'Estimate for Replacement',
    formServiceValue: 'Roof Replacement',
    imageSrc: '/assets/aistudio/image__54__e2a2f47a.png',
    imageAlt:
      'Just Roofs LLC roofing crew performing a full residential roof tear-off and underlayment replacement',
  },
  {
    id: 'roof-repairs',
    number: '03',
    title: 'Roof Repairs',
    description:
      'Reliable diagnostics and roof repair solutions to resolve leaks, flashing issues, and storm wear before harsh Wisconsin winters arrive.',
    ctaLabel: 'Schedule a Repair Estimate',
    formServiceValue: 'Roof Repairs',
    imageSrc: '/assets/aistudio/image__57__ff45e7e0.png',
    imageAlt:
      'Just Roofs LLC roofer installing ridge shingles and checking roof integrity on a steep pitched residential roof',
  },
  {
    id: 'roof-inspections-insurance',
    number: '04',
    title: 'Roof Inspections & Insurance',
    description:
      "Honest roof inspections, clear written estimates, and smooth coordination with homeowners' insurance companies throughout the claim process.",
    ctaLabel: 'Book a Roof Inspection',
    formServiceValue: 'Roof Inspections & Insurance',
    imageSrc: '/assets/aistudio/image__70__8b576e2b.png',
    imageAlt:
      'Completed architectural shingle roof with clean brick chimney flashing on a local residential home by Just Roofs LLC',
  },
];

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: 'clock' | 'award' | 'home' | 'clipboard' | 'magnet' | 'fileCheck';
}

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'experience',
    title: 'Over 26 Years of Roofing Experience',
    description:
      'More than two decades of hands-on residential and commercial roofing craftsmanship built for Upper Midwest weather.',
    iconName: 'clock',
  },
  {
    id: 'gaf-certified',
    title: 'GAF Certified Roofing Contractor',
    description:
      'Factory-certified (GAF ID 1124851) to install GAF roofing systems and offer the GAF Weather Stopper® System Plus Ltd. Warranty.',
    iconName: 'award',
  },
  {
    id: 'locally-owned',
    title: 'Locally Owned & Family Operated',
    description:
      'Led by owner Troy Kusilek out of River Falls, WI — neighbors serving neighbors with direct, honest communication.',
    iconName: 'home',
  },
  {
    id: 'on-site-supervisor',
    title: 'Job Supervisor Present Start to Finish',
    description:
      'A dedicated supervisor oversees the work at the beginning, middle, and final walkthrough so every detail is done right.',
    iconName: 'clipboard',
  },
  {
    id: 'magnetic-cleanup',
    title: 'Three-Pass Magnetic Nail Cleanup',
    description:
      'We sweep the perimeter around your house three separate times with industrial magnets to leave lawns and driveways spotless.',
    iconName: 'magnet',
  },
  {
    id: 'insurance-coordination',
    title: 'Smooth Insurance Claim Coordination',
    description:
      "Thorough documentation, honest assessments, and clear communication with your homeowners' insurance company from inspection to completion.",
    iconName: 'fileCheck',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Shingle Replacement'
  | 'New Construction'
  | 'Active Installations'
  | 'Residential & Commercial';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Shingle Replacement',
  'New Construction',
  'Active Installations',
  'Residential & Commercial',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  systemNote: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'brick-two-story-replacement',
    title: 'Two-Story Residential Shingle Replacement',
    category: 'Shingle Replacement',
    systemNote: 'Architectural Asphalt Shingles · Full Tear-Off',
    description:
      'Complete architectural charcoal shingle installation on a brick-and-siding two-story home with clean gable trim, crisp ridge lines, and thorough yard cleanup.',
    imageSrc: '/assets/aistudio/image__69__bec735fc.png',
    imageAlt:
      'Completed charcoal architectural asphalt shingle roof on a two-story brick and white residential home by Just Roofs LLC',
  },
  {
    id: 'steep-slope-chalet',
    title: 'Steep-Slope Gambrel & Chalet Roof',
    category: 'Shingle Replacement',
    systemNote: 'Heavy-Duty Dimensional Shingles · Steep Pitch',
    description:
      'Precision steep-pitch shingle replacement on a wooded gambrel-style home, engineered for reliable snow shedding and tight flashing around the chimney and deck eaves.',
    imageSrc: '/assets/aistudio/image__58__f8843405.png',
    imageAlt:
      'Freshly installed black dimensional asphalt shingles on a steep-pitched brown chalet home with wood deck',
  },
  {
    id: 'courtyard-multi-wing',
    title: 'Multi-Wing Courtyard Roof & Final Cleanup',
    category: 'Residential & Commercial',
    systemNote: 'Architectural Shingles · Immaculate Site Finish',
    description:
      'Seamless valley transitions across an L-shaped multi-wing roof finished with a comprehensive site sweep and three-pass magnetic nail inspection.',
    imageSrc: '/assets/aistudio/image__71__b50874fc.png',
    imageAlt:
      'Just Roofs LLC team member standing beneath a completed charcoal architectural shingle courtyard roof after final cleanup',
  },
  {
    id: 'cottage-shingle-chimney',
    title: 'Cottage Shingle Roof & Chimney Flashing',
    category: 'Residential & Commercial',
    systemNote: 'Dimensional Shingles · Custom Flashing',
    description:
      'Clean architectural shingle installation on a classic local cottage featuring watertight brick chimney flashing and updated roof ventilation.',
    imageSrc: '/assets/aistudio/image__70__8b576e2b.png',
    imageAlt:
      'Completed grey architectural shingle roof with brick chimney flashing on a green and white cottage home',
  },
  {
    id: 'full-tear-off-crew',
    title: 'Full Tear-Off & Underlayment Installation',
    category: 'Active Installations',
    systemNote: 'Supervised Crew · Deck Inspection & Protection',
    description:
      'Our experienced crew performing an organized tear-off, inspecting roof decking, and protecting surrounding landscaping and gardens throughout installation.',
    imageSrc: '/assets/aistudio/image__54__e2a2f47a.png',
    imageAlt:
      'Just Roofs LLC crew installing roof underlayment and shingles during a residential roof replacement',
  },
  {
    id: 'new-construction-roofing',
    title: 'New Construction Roof Installation',
    category: 'New Construction',
    systemNote: 'New Build Framing · Valley & Ridge Installation',
    description:
      'Ground-up new construction roofing installation with properly prepared decking, precision valley flashing, and GAF-certified installation standards.',
    imageSrc: '/assets/aistudio/image__46__b6142c6c.png',
    imageAlt:
      'New construction residential roof installation by Just Roofs LLC with company job-site sign in the foreground',
  },
];

export interface TestimonialItem {
  id: string;
  author: string;
  highlight: string;
  quote: string;
  rating: 5;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'gordon-knutson',
    author: 'Gordon Knutson',
    highlight: 'Tough Repair & Immaculate Cleanup',
    quote:
      "Five stars without a doubt. Troy, Tye and company took on a tough repair job and exceeded our expectations in both cost and quality of workmanship, and the cleanup was immaculate. They do it the way it's supposed to be done.",
    rating: 5,
  },
  {
    id: 'carol-betzel',
    author: 'Carol Betzel',
    highlight: 'Three-Pass Magnetic Nail Sweep',
    quote:
      'We were very pleased with Just Roofs LLC, everything from roof inspection to signing contract to installation. They were very thorough in their cleanup and went around the house three different times with a magnet to make sure the nails were picked up. Excellent job! Excellent communication!',
    rating: 5,
  },
  {
    id: 'brian-sylla',
    author: 'Brian Sylla',
    highlight: 'Organized & Professional Crew',
    quote:
      "I've hired a few roofers through the years and Just Roofs was the easiest contractor to work with, it was a good experience from start to finish. The crew seemed to be well organized, professional, and obviously knew what they were doing, roof looks great.",
    rating: 5,
  },
  {
    id: 'paul-deroy',
    author: 'Paul DeRoy',
    highlight: 'On-Site Supervision & Insurance Support',
    quote:
      'Just Roofs did a great job on our shingle replacement. Timely, clean and thorough. Job supervisor was present at beginning, middle and end. They worked with my insurance company and final cost was very reasonable.',
    rating: 5,
  },
];

export const SERVICE_OPTIONS = [
  'New Roof Installation',
  'Roof Replacement',
  'Roof Repairs',
  'Roof Inspections & Insurance',
  'Metal Roofing',
  'Other / General Inquiry',
] as const;
