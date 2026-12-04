import React, { useState } from "react";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  CloudRain,
  Droplets,
  Grid2x2,
  Home,
  Layers,
  MapPin,
  Menu,
  Phone,
  Shield,
  Star,
  X,
} from "lucide-react";
import { LeadFormCard } from "./components/LeadFormCard";
import { ProjectGallery } from "./components/ProjectGallery";
import type { LeadFormValues, ServiceOption } from "./utils/leadForm";

/**
 * ============================================================================
 * CLIENT CONFIGURATION — Edit this single object to swap clients in 60 seconds.
 * ============================================================================
 */
interface GoogleReview {
  author: string;
  text: string;
  rating: 5;
  timeAgo: string;
  location?: string;
}

interface BusinessHourRow {
  days: string;
  hours: string;
  highlight?: boolean;
  closed?: boolean;
}

interface ClientConfig {
  companyName: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  address: string;
  mapEmbedUrl: string;
  cityArea: string;
  rating: string;
  reviewCount: string;
  hours: string;
  footerHours: string;
  businessHours: BusinessHourRow[];
  web3formsKey: string;
  facebookUrl: string;
  instagramUrl: string;
  reviews: GoogleReview[];
}

export const CLIENT_CONFIG: ClientConfig = {
  companyName: "Hello Roofing",
  phoneDisplay: "(214) 893-5693",
  phoneHref: "tel:+12148935693",
  email: "",
  address: "919 N Bishop Ave C, Dallas, TX 75208",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=919+N+Bishop+Ave+C,+Dallas,+TX+75208&output=embed",
  cityArea: "Dallas & DFW Metroplex",
  rating: "4.9",
  reviewCount: "71",
  hours: "Mon–Sat: 7:00 AM – 7:00 PM",
  footerHours: "Mon–Sat (Wed–Fri 24 Hrs) • Sun Closed",
  businessHours: [
    { days: "Mon", hours: "7:00 AM – 8:00 PM" },
    { days: "Tue", hours: "7:00 AM – 2:00 PM" },
    { days: "Wed – Fri", hours: "Open 24 Hours", highlight: true },
    { days: "Sat", hours: "7:00 AM – 5:30 PM" },
    { days: "Sun", hours: "Closed", closed: true },
  ],
  web3formsKey: "72ee635c-a1f2-444d-b871-8b1315e7c44e",
  facebookUrl: "https://www.facebook.com/helloroofing/",
  instagramUrl: "https://www.instagram.com/helloroofing/",
  reviews: [
    {
      author: "Ruth G.",
      location: "Oak Cliff · Dallas, TX",
      text: "After meeting with a few roofing contractors, I searched for one local near Oak Cliff and found Hello Roofing. I called and he showed up the same day. He stayed in clear communication on shingles, skylights, and extra attic ventilation. His crew replaced my roof in two days and it looks great. Highly recommend.",
      rating: 5,
      timeAgo: "Feb 2026",
    },
    {
      author: "Emily S.",
      location: "Dallas, TX",
      text: "Friendly, quick service with the best prices. We were selling our house and needed minor roof repairs for the buyers. Hello Roofing completed the job for hundreds less than another roofer's quote—and even took an extended lunch break so our toddler could nap uninterrupted.",
      rating: 5,
      timeAgo: "Verified Customer",
    },
    {
      author: "Colby Watson",
      location: "Dallas, TX",
      text: "Awesome company and they do a great job. Honest inspection, smooth communication, and spotless work around the house. Highly recommend.",
      rating: 5,
      timeAgo: "11 months ago",
    },
    {
      author: "Natalie P.",
      location: "Dallas, TX",
      text: "Arturo and his crew are awesome! Reliable, honest, excellent, and reasonable from the initial roof check through final cleanup.",
      rating: 5,
      timeAgo: "Verified Customer",
    },
  ],
};

const LOGO_IMAGE = "/assets/aistudio/image__20__9e3f9a4d.png";
const HERO_ROOF_BACKDROP = "/assets/aistudio/image__3__90c2afcb.png";
const CTA_ROOF_BACKDROP = "/assets/aistudio/image_5070fda3.png";
const LOCAL_TRUCK_IMAGE = "/assets/aistudio/image__1__acebe1c7.png";

const TRUST_BAR_ITEMS = [
  {
    icon: Award,
    label: "BBB Accredited A+ Rating",
    detail: "0 complaints in 3 years",
  },
  {
    icon: CalendarCheck,
    label: "7+ Years Serving Dallas",
    detail: "Locally trusted since 2019",
  },
  {
    icon: BadgeCheck,
    label: "CertainTeed & GenFlex Certified",
    detail: "Certified roofing contractor",
  },
  {
    icon: Clock,
    label: "Free 24-Hr Inspections",
    detail: "Licensed, insured & full nail sweep",
  },
];

const CORE_SERVICES: Array<{
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  serviceOption: ServiceOption;
}> = [
  {
    number: "01",
    title: "Roof Replacement",
    description:
      "CertainTeed architectural shingle systems built for Texas heat, high winds, and hail.",
    icon: Home,
    serviceOption: "Full Roof Replacement",
  },
  {
    number: "02",
    title: "Storm & Hail Damage Repair",
    description:
      "Fast tarping, photo documentation, and on-site insurance adjuster walk-throughs.",
    icon: CloudRain,
    serviceOption: "Storm / Hail Damage",
  },
  {
    number: "03",
    title: "Emergency Roof Leak Repair",
    description:
      "Chimney flashing, pipe vents, valleys, and wind-lifted shingles sealed fast.",
    icon: Droplets,
    serviceOption: "Roof Leak Repair",
  },
  {
    number: "04",
    title: "Roof Inspections & Maintenance",
    description:
      "Honest assessments—we never push a replacement when a targeted repair works.",
    icon: ClipboardCheck,
    serviceOption: "Free Roof Inspection",
  },
  {
    number: "05",
    title: "Metal Roofing",
    description:
      "Standing-seam and metal roof systems engineered for hail resistance and energy savings.",
    icon: Shield,
    serviceOption: "Full Roof Replacement",
  },
  {
    number: "06",
    title: "Flat Roofing",
    description:
      "GenFlex-certified TPO, modified bitumen, and low-slope membranes built to prevent ponding.",
    icon: Layers,
    serviceOption: "Full Roof Replacement",
  },
  {
    number: "07",
    title: "Tile Roofing",
    description:
      "Clay and concrete barrel tile installations, underlayment upgrades, and tile resets.",
    icon: Grid2x2,
    serviceOption: "Full Roof Replacement",
  },
  {
    number: "08",
    title: "Commercial Roofing",
    description:
      "Reliable flat and low-slope replacements, coatings, and leak repairs for DFW businesses.",
    icon: Building2,
    serviceOption: "Free Roof Inspection",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Free 24-Hour Inspection",
    description:
      "We get on your roof, check shingles, flashing, and decking, and show you clear photos—no guesswork.",
  },
  {
    step: "02",
    title: "Transparent Written Quote",
    description:
      "You get straightforward upfront pricing or a clean insurance scope with zero hidden fees or pressure.",
  },
  {
    step: "03",
    title: "Fast Install & Spotless Cleanup",
    description:
      "Most replacements finish in 1–2 days, followed by a full magnetic nail sweep across your yard and driveway.",
  },
];

const DFW_CITIES = [
  "Dallas",
  "Oak Cliff",
  "Lakewood",
  "Richardson",
  "Garland",
  "Irving",
  "Plano",
  "Carrollton",
  "Mesquite",
  "Arlington",
];

function GoldStars({ count = 5 }: { count?: number }) {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <Star
          key={idx}
          className="h-4 w-4 fill-amber-400 text-amber-400"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.25V9.6H7.4v3.2h2.78V21h3.32z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formValues, setFormValues] = useState<LeadFormValues>({
    name: "",
    phone: "",
    address: "",
    service: "Free Roof Inspection",
    botcheck: false,
  });

  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const scrollToSection = (
    sectionId: string,
    preselectService?: ServiceOption
  ) => {
    setMobileMenuOpen(false);
    if (preselectService) {
      setFormValues((prev) => ({ ...prev, service: preselectService }));
      if (submitStatus !== "idle") {
        setSubmitStatus("idle");
      }
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const reviewsGridClass =
    CLIENT_CONFIG.reviews.length === 3
      ? "grid-cols-1 md:grid-cols-3"
      : "grid-cols-1 md:grid-cols-2";

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased selection:bg-[#0266B3] selection:text-white">
      {/* 1. STICKY HEADER (Clean 3-Zone Top Bar Contract) */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-18 lg:px-8">
          {/* Zone 1: Single-line Bold Brand Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0266B3]"
          >
            <img
              src={LOGO_IMAGE}
              alt={`${CLIENT_CONFIG.companyName} logo`}
              referrerPolicy="no-referrer"
              className="h-10 w-10 shrink-0 rounded-md object-contain"
            />
            <span className="font-display text-lg font-extrabold tracking-tight text-[#0B2545] sm:text-xl">
              {CLIENT_CONFIG.companyName}
            </span>
          </a>

          {/* Zone 2: Smooth-Scroll Desktop Anchor Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {[
              { id: "services", label: "Services" },
              { id: "projects", label: "Projects" },
              { id: "process", label: "Process" },
              { id: "reviews", label: "Reviews" },
              { id: "service-area", label: "Service Area" },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="shrink-0 whitespace-nowrap text-sm font-semibold text-slate-700 underline-offset-4 transition-colors duration-150 hover:text-[#0266B3] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0266B3]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Clickable Phone + Primary CTA */}
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={CLIENT_CONFIG.phoneHref}
              className="hidden shrink-0 items-center gap-2 whitespace-nowrap text-sm font-bold tabular-nums text-[#0B2545] transition-colors duration-150 hover:text-[#0266B3] lg:inline-flex"
            >
              <Phone className="h-4 w-4 text-[#0266B3]" aria-hidden="true" />
              <span>{CLIENT_CONFIG.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection("inspection-form")}
              className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#DC2626] px-4 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] sm:inline-flex"
            >
              Free Inspection
            </button>

            <a
              href={CLIENT_CONFIG.phoneHref}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0B2545] px-3 py-2 text-xs font-bold tabular-nums text-white sm:hidden"
            >
              <Phone className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>Call</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
          >
            <div className="flex flex-col space-y-1">
              {[
                { id: "services", label: "Services" },
                { id: "projects", label: "Projects" },
                { id: "process", label: "Process" },
                { id: "reviews", label: "Reviews" },
                { id: "service-area", label: "Service Area" },
              ].map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className="rounded-lg px-3 py-2.5 text-base font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {link.label}
                </a>
              ))}
              <div className="border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection("inspection-form")}
                  className="min-h-[44px] w-full rounded-lg bg-[#DC2626] px-4 py-3 text-center text-sm font-bold text-white hover:bg-[#B91C1C]"
                >
                  Free Inspection
                </button>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* 2. HERO SECTION (SPLIT 2-COLUMN ON DESKTOP, STACKED ON MOBILE) */}
        <section className="relative overflow-hidden bg-[#0B2545] py-12 text-white sm:py-16 lg:py-20">
          {/* Darkened Architectural Roof Texture Backdrop (Real Hello Roofing Photo) */}
          <img
            src={HERO_ROOF_BACKDROP}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-25 blur-[2px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B2545] via-[#0B2545]/92 to-[#0B2545]/78"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Hero Left Column */}
              <div className="lg:col-span-7">
                {/* Trust Signal Bar */}
                <div className="inline-flex flex-wrap items-center gap-2 border-b border-slate-700/80 pb-3 text-sm font-medium text-slate-200">
                  <span className="text-amber-400" aria-hidden="true">
                    ★
                  </span>
                  <span className="font-bold tabular-nums text-white">
                    {CLIENT_CONFIG.rating} Rated on Google
                  </span>
                  <span className="text-slate-400 tabular-nums">
                    ({CLIENT_CONFIG.reviewCount} Reviews)
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    •
                  </span>
                  <span className="text-slate-200">Dallas, TX</span>
                </div>

                {/* Headline */}
                <h1 className="mt-6 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[3.35rem]">
                  Fast, Honest Roof Repair &amp; Replacement in Dallas
                </h1>

                {/* Subheadline */}
                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Storm damage, leaks, or full replacements—get a free,
                  no-pressure roof inspection within 24 hours.
                </p>

                {/* 3 Checkmark Bullets */}
                <ul className="mt-7 space-y-3 text-sm font-medium text-slate-100 sm:text-base">
                  <li className="flex items-center gap-3">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 fill-[#0266B3] text-white"
                      aria-hidden="true"
                    />
                    <span>Licensed &amp; Insured Texas Crew</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 fill-[#0266B3] text-white"
                      aria-hidden="true"
                    />
                    <span>Photo Report &amp; Honest Written Quote</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 fill-[#0266B3] text-white"
                      aria-hidden="true"
                    />
                    <span>Most Replacements Completed in 1–2 Days</span>
                  </li>
                </ul>

                {/* Primary Phone CTA */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={CLIENT_CONFIG.phoneHref}
                    className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-[#DC2626] px-6 py-3.5 text-base font-bold tabular-nums text-white shadow-lg transition-colors duration-150 hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    <span>Call Now: {CLIENT_CONFIG.phoneDisplay}</span>
                  </a>
                  <p className="text-center text-xs leading-relaxed text-slate-300 sm:text-left">
                    <span>{CLIENT_CONFIG.hours}</span>
                    <span className="mx-1.5 text-slate-500 sm:hidden" aria-hidden="true">
                      ·
                    </span>
                    <br className="hidden sm:inline" />
                    <span className="text-slate-400">
                      Local Oak Cliff &amp; DFW dispatch
                    </span>
                  </p>
                </div>
              </div>

              {/* Hero Right Column: Embedded Lead Form Card */}
              <div className="lg:col-span-5">
                <LeadFormCard
                  companyName={CLIENT_CONFIG.companyName}
                  cityArea={CLIENT_CONFIG.cityArea}
                  phoneDisplay={CLIENT_CONFIG.phoneDisplay}
                  phoneHref={CLIENT_CONFIG.phoneHref}
                  web3formsKey={CLIENT_CONFIG.web3formsKey}
                  formValues={formValues}
                  onChangeValues={setFormValues}
                  submitStatus={submitStatus}
                  onChangeStatus={setSubmitStatus}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. TRUST BAR (FULL-WIDTH 4-COLUMN STRIP DIRECTLY UNDER HERO) */}
        <section
          aria-label="Key Service Guarantees"
          className="border-b border-slate-200 bg-[#F8FAFC]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {TRUST_BAR_ITEMS.map(({ icon: Icon, label, detail }) => (
                <div
                  key={label}
                  className="flex items-center gap-3.5 py-5 sm:px-4 lg:px-5 lg:first:pl-0 lg:last:pr-0"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0266B3] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold leading-snug text-[#0B2545]">
                      {label}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-slate-600">
                      {detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. CORE SERVICES SECTION */}
        <section
          id="services"
          className="scroll-mt-20 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0266B3]">
                Dallas Roofing Services
              </p>
              <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-[#0B2545] sm:text-4xl">
                Built for North Texas Hail, Heat &amp; High Winds
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                From emergency leak repairs to shingle, metal, flat, tile, and
                commercial roofing systems, our certified crew delivers honest
                options and lasting workmanship.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.title}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 transition-colors duration-150 hover:border-slate-300"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0266B3] text-white">
                          <Icon className="h-5 w-5" aria-hidden={true} />
                        </div>
                        <span className="font-display text-sm font-bold tabular-nums text-slate-400">
                          {service.number}
                        </span>
                      </div>

                      <h3 className="mt-4 text-base font-bold text-[#0B2545] sm:text-[17px]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-200 pt-3.5">
                      <button
                        type="button"
                        onClick={() =>
                          scrollToSection(
                            "inspection-form",
                            service.serviceOption
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0266B3] transition-colors duration-150 hover:text-[#0B2545] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0266B3]"
                      >
                        <span>Schedule Inspection</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4B. REAL DALLAS WORK PORTFOLIO (User's Authentic Hello Roofing Photos) */}
        <ProjectGallery
          onRequestEstimate={(service) =>
            scrollToSection("inspection-form", service)
          }
        />

        {/* 5. SIMPLE 3-STEP PROCESS SECTION */}
        <section
          id="process"
          className="scroll-mt-20 border-t border-slate-200 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0266B3]">
                How It Works
              </p>
              <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-[#0B2545] sm:text-4xl">
                Straightforward Roofing From First Call to Final Nail Sweep
              </h2>
              <p className="mt-3 text-base text-slate-600">
                No pushy sales scripts, no surprise add-ons, and no debris left
                in your yard.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-7"
                >
                  <div className="flex items-baseline justify-between border-b border-slate-200 pb-4">
                    <span className="font-display text-2xl font-extrabold tabular-nums text-[#0266B3]">
                      {item.step}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      Step {Number(item.step)} of 3
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#0B2545]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. GOOGLE REVIEWS SECTION */}
        <section
          id="reviews"
          className="scroll-mt-20 border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-2.5">
                  <GoldStars count={5} />
                  <span className="text-sm font-bold tabular-nums text-[#0B2545]">
                    {CLIENT_CONFIG.rating} / 5.0
                  </span>
                </div>
                <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-[#0B2545] sm:text-4xl">
                  Trusted by {CLIENT_CONFIG.reviewCount} Dallas Homeowners
                </h2>
              </div>
              <p className="text-sm font-medium text-slate-600">
                Verified feedback from neighbors across{" "}
                {CLIENT_CONFIG.cityArea}
              </p>
            </div>

            <div className={`mt-10 grid gap-6 ${reviewsGridClass}`}>
              {CLIENT_CONFIG.reviews.map((review) => (
                <article
                  key={review.author}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <GoldStars count={review.rating} />
                      <span className="text-xs font-medium text-slate-500">
                        {review.timeAgo}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-sm font-bold text-[#0B2545]">
                        {review.author}
                      </p>
                      {review.location && (
                        <p className="text-xs text-slate-500">
                          {review.location}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                      <CheckCircle2
                        className="h-4 w-4 text-emerald-600"
                        aria-hidden="true"
                      />
                      Verified Google Review
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. DALLAS SERVICE AREA + FINAL CTA BANNER */}
        <section
          id="service-area"
          className="scroll-mt-20 border-t border-slate-200 bg-white"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-sm font-semibold text-[#0266B3]">
                  Local Service Area
                </p>
                <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
                  Proudly Serving {CLIENT_CONFIG.cityArea}
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  Serving Dallas, Collin, and Tarrant Counties since 2019. Based
                  right on N Bishop Ave in Oak Cliff, our crews are on North
                  Texas roofs daily for fast storm inspections, leak repairs,
                  and residential or commercial replacements.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-slate-200 py-3 text-sm font-bold text-[#0B2545]">
                  {["Dallas County", "Collin County", "Tarrant County"].map(
                    (county) => (
                      <span
                        key={county}
                        className="inline-flex items-center gap-2"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#0266B3]"
                          aria-hidden="true"
                        />
                        <span>{county}</span>
                      </span>
                    )
                  )}
                </div>

                <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  {DFW_CITIES.map((city) => (
                    <li
                      key={city}
                      className="flex items-center gap-2 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm font-semibold text-[#0B2545]"
                    >
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0 text-[#0266B3]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{city}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Authentic Local Truck Proof Card */}
              <div className="lg:col-span-4">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B2545]">
                    <img
                      src={LOCAL_TRUCK_IMAGE}
                      alt="Hello Roofing service truck parked outside a local Dallas residence"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-[center_28%]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-bold text-[#0B2545]">
                      Local Bishop Arts / Oak Cliff Dispatch
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {CLIENT_CONFIG.address} · {CLIENT_CONFIG.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 7B. LOCATION & HOURS SPLIT SECTION */}
          <div
            id="location-hours"
            className="scroll-mt-20 border-t border-slate-200 bg-[#F8FAFC]"
          >
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#0266B3]">
                  Location &amp; Hours
                </p>
                <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
                  Visit Our Oak Cliff Office or Call Anytime
                </h2>
              </div>

              <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                {/* Left Side: Responsive Google Map Embed */}
                <div className="lg:col-span-7">
                  <div className="h-[320px] w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm sm:h-[360px] lg:h-full lg:min-h-[380px]">
                    <iframe
                      title={`${CLIENT_CONFIG.companyName} Office Map - ${CLIENT_CONFIG.address}`}
                      src={CLIENT_CONFIG.mapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                    />
                  </div>
                </div>

                {/* Right Side: Clean Contact Details & Business Hours */}
                <div className="lg:col-span-5">
                  <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                    <div className="space-y-5">
                      {/* Office Address */}
                      <div className="flex items-start gap-3.5">
                        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0266B3] text-white">
                          <MapPin className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                            Office
                          </p>
                          <p className="mt-0.5 text-sm font-bold text-[#0B2545] sm:text-base">
                            {CLIENT_CONFIG.address}
                          </p>
                        </div>
                      </div>

                      {/* Clickable Phone */}
                      <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0266B3] text-white">
                          <Phone className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                            Phone
                          </p>
                          <a
                            href={CLIENT_CONFIG.phoneHref}
                            className="mt-0.5 inline-block text-base font-extrabold tabular-nums text-[#0B2545] transition-colors hover:text-[#0266B3] sm:text-lg"
                          >
                            {CLIENT_CONFIG.phoneDisplay}
                          </a>
                        </div>
                      </div>

                      {/* Business Hours List */}
                      <div className="border-t border-slate-100 pt-5">
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0266B3] text-white">
                            <Clock className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                              Business Hours
                            </p>
                            <p className="text-xs text-slate-500">
                              Central Time · Dallas, TX
                            </p>
                          </div>
                        </div>

                        <dl className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-100 bg-[#F8FAFC] px-4 py-1 text-sm">
                          {CLIENT_CONFIG.businessHours.map((row) => (
                            <div
                              key={row.days}
                              className="flex items-center justify-between gap-4 py-2.5"
                            >
                              <dt className="font-semibold text-[#0B2545]">
                                {row.days}
                              </dt>
                              <dd
                                className={
                                  row.highlight
                                    ? "font-bold tabular-nums text-[#0266B3]"
                                    : row.closed
                                      ? "font-medium text-slate-500"
                                      : "font-medium tabular-nums text-slate-700"
                                }
                              >
                                {row.hours}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bold Dark Final CTA Banner */}
          <div className="relative overflow-hidden bg-[#0B2545] py-14 text-white sm:py-16">
            <img
              src={CTA_ROOF_BACKDROP}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-20 blur-[2px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#0B2545]/85"
            />
            <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
              <h2 className="text-balance text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Spotted a Leak or Hail Damage? Don&apos;t Wait for the Next
                Storm.
              </h2>
              <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Get fast, honest answers and a photo-documented inspection from
                a local {CLIENT_CONFIG.companyName} specialist within 24 hours.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <a
                  href={CLIENT_CONFIG.phoneHref}
                  className="inline-flex min-h-[50px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#DC2626] px-7 py-3.5 text-base font-bold tabular-nums text-white shadow-lg transition-colors duration-150 hover:bg-[#B91C1C] sm:w-auto"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Call {CLIENT_CONFIG.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => scrollToSection("inspection-form")}
                  className="inline-flex min-h-[50px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/30 bg-[#0266B3]/30 px-7 py-3.5 text-base font-bold text-white transition-colors duration-150 hover:bg-[#0266B3]/50 sm:w-auto"
                >
                  <span>Book Free Inspection</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. CLEAN FOOTER (Extra bottom padding on mobile so sticky bar never overlaps text) */}
      <footer className="border-t border-white/10 bg-[#0B2545] pt-12 pb-24 text-slate-300 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Company Info & Socials */}
            <div>
              <div className="flex items-center gap-2.5">
                <img
                  src={LOGO_IMAGE}
                  alt={`${CLIENT_CONFIG.companyName} logo`}
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 shrink-0 rounded-md object-contain"
                />
                <span className="font-display text-xl font-extrabold text-white">
                  {CLIENT_CONFIG.companyName}
                </span>
              </div>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-300/80">
                Dependable residential roof repair, storm restoration, and full
                roof replacement serving {CLIENT_CONFIG.cityArea}.
              </p>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href={CLIENT_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${CLIENT_CONFIG.companyName} on Facebook`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-100 transition-colors hover:border-[#0266B3] hover:bg-[#0266B3] hover:text-white"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
                <a
                  href={CLIENT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${CLIENT_CONFIG.companyName} on Instagram`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-100 transition-colors hover:border-[#0266B3] hover:bg-[#0266B3] hover:text-white"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Office & Hours */}
            <div className="space-y-3 text-sm">
              <h3 className="text-sm font-bold text-white">
                Office &amp; Hours
              </h3>
              <p className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#0266B3] text-white">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{CLIENT_CONFIG.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#0266B3] text-white">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{CLIENT_CONFIG.footerHours}</span>
              </p>
            </div>

            {/* Direct Contact */}
            <div className="space-y-3 text-sm">
              <h3 className="text-sm font-bold text-white">Contact Us</h3>
              <p>
                <a
                  href={CLIENT_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 font-bold tabular-nums text-white transition-colors hover:text-[#38BDF8]"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#0266B3] text-white">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{CLIENT_CONFIG.phoneDisplay}</span>
                </a>
              </p>
              <p className="text-xs leading-relaxed text-slate-300/75">
                Call or request your free 24-hour roof inspection online.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-300/70 sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} {CLIENT_CONFIG.companyName}. All
              rights reserved.
            </p>
            <p>Licensed &amp; Insured Roofing Contractor · Dallas, TX</p>
          </div>
        </div>
      </footer>

      {/* 9. MOBILE-ONLY STICKY BOTTOM BAR */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-[0_-4px_20px_rgba(11,37,69,0.14)] backdrop-blur-sm md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={CLIENT_CONFIG.phoneHref}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B2545] px-4 py-2.5 text-sm font-bold text-white transition-colors active:bg-[#071A31]"
          >
            <Phone className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <button
            type="button"
            onClick={() => scrollToSection("inspection-form")}
            className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#DC2626] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C]"
          >
            Free Inspection
          </button>
        </div>
      </div>
    </div>
  );
}
