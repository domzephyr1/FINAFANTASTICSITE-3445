// ─── TEMPLATE CONFIG ─────────────────────────────────────────────────────────
// Swap these values for each client. Everything else inherits automatically.
// ─────────────────────────────────────────────────────────────────────────────

export const BRAND = {
  name: "Fantastic HVAC",
  tagline: "Comfort You Can Count On",
  phone: "(951) 555-0147",
  smsCode: "DIAG49",
  email: "hello@fantastichvac.com",
  address: "1234 Beaumont Ave, Beaumont, CA 92223",
  serviceArea: "Beaumont, CA",
  serviceRadius: "Inland Empire & Pass Area",
  founded: 2009,
  yearsInBusiness: new Date().getFullYear() - 2009,
  jobsCompleted: 12400,
  reviewCount: 847,
  avgRating: 4.9,
  licenseNumber: "C-20-987654",
  promoCredit: 100,
  diagFee: 49,
  diagOriginal: 149,
};

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Financing", href: "#financing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES = [
  {
    id: "ac-repair",
    icon: "Snowflake",
    title: "AC Repair",
    short: "Same-day diagnosis & repair",
    desc: "From refrigerant recharges to compressor replacements, our certified techs fix it right the first time — guaranteed.",
    price: "From $49",
    badge: "Most Popular",
  },
  {
    id: "heating",
    icon: "Flame",
    title: "Heating & Furnace",
    short: "Keep warm all season",
    desc: "Gas furnaces, heat pumps, electric systems — full service, maintenance, and emergency repair.",
    price: "Free Estimate",
  },
  {
    id: "maintenance",
    icon: "Settings",
    title: "Tune-Up & Maintenance",
    short: "Prevent breakdowns before they happen",
    desc: "Annual maintenance plans starting at $99/yr. Includes filter swap, coil cleaning, refrigerant check & 22-point inspection.",
    price: "From $99/yr",
    badge: "Best Value",
  },
  {
    id: "installation",
    icon: "Package",
    title: "New System Install",
    short: "Energy-efficient upgrades",
    desc: "Carrier & Trane certified installation. 0% financing available. We handle permits, removal, and haul-away.",
    price: "Free Quote",
  },
  {
    id: "duct",
    icon: "Wind",
    title: "Duct Cleaning & Sealing",
    short: "Breathe cleaner, pay less",
    desc: "Dirty ducts spike energy bills up to 30%. We clean, seal, and pressure-test your entire duct system.",
    price: "From $199",
  },
  {
    id: "emergency",
    icon: "Zap",
    title: "24/7 Emergency",
    short: "We answer every call",
    desc: "AC out in the middle of a Inland Empire heat wave? We're on it. Emergency dispatch available 365 days a year, including holidays.",
    price: "Call Now",
    badge: "24/7",
    urgent: true,
  },
];

export const REVIEWS = [
  {
    name: "Sandra M.",
    neighborhood: "Sundance Homeowner",
    location: "Beaumont, CA",
    rating: 5,
    date: "June 2025",
    text: "AC died on a Friday at 5pm. Fantastic HVAC had a tech out by 7pm. Fixed in under an hour. These guys are the real deal — I won't call anyone else.",
    source: "Google",
    avatar: "SM",
  },
  {
    name: "James T.",
    neighborhood: "Banning Resident",
    location: "Banning, CA",
    rating: 5,
    date: "May 2025",
    text: "Got a postcard in the mail, was skeptical at first. The $49 diagnostic saved me from a $3,000 mistake — turned out to be just a capacitor. Honest, fast, and professional.",
    source: "Google",
    avatar: "JT",
  },
  {
    name: "Maria R.",
    neighborhood: "Cherry Valley Resident",
    location: "Cherry Valley, CA",
    rating: 5,
    date: "April 2025",
    text: "David was amazing. On time, explained everything in plain English, didn't try to upsell me. New unit installed in one day. House has never been this cool.",
    source: "Angi",
    avatar: "MR",
  },
  {
    name: "Robert K.",
    neighborhood: "Calimesa Homeowner",
    location: "Calimesa, CA",
    rating: 5,
    date: "March 2025",
    text: "Used their maintenance plan for 3 years. My system runs like new and my electric bill dropped $60/month. Best investment I've made as a homeowner.",
    source: "BBB",
    avatar: "RK",
  },
  {
    name: "Lisa P.",
    neighborhood: "Oak Valley Homeowner",
    location: "Beaumont, CA",
    rating: 5,
    date: "February 2025",
    text: "Called at 11pm — they answered. Tech was here by midnight. In an Inland Empire summer, that's everything. Five stars doesn't cover it.",
    source: "Google",
    avatar: "LP",
  },
  {
    name: "Carlos V.",
    neighborhood: "Tournament Hills Resident",
    location: "Beaumont, CA",
    rating: 5,
    date: "January 2025",
    text: "Got 0% financing on a new Carrier system. The app is great too — I can see my maintenance schedule and chat with a tech directly. Modern company.",
    source: "Google",
    avatar: "CV",
  },
];

export const TEAM = [
  {
    name: "Mike Hargrove",
    role: "Lead Technician · 18 yrs",
    certs: ["Carrier Certified", "EPA 608"],
    initials: "MH",
    color: "#38bdf8",
    photo: "/tech-mike.png",
  },
  {
    name: "David Chen",
    role: "Senior Tech · 12 yrs",
    certs: ["Trane Certified", "NATE"],
    initials: "DC",
    color: "#818cf8",
    photo: "/tech-david.png",
  },
  {
    name: "Aisha Brooks",
    role: "Install Specialist · 9 yrs",
    certs: ["NATE Certified", "EPA 608"],
    initials: "AB",
    color: "#34d399",
    photo: "/tech-aisha.png",
  },
];

export const FAQS = [
  {
    q: "How does the $49 diagnostic work?",
    a: "When you book, your $100 postcard promo credit is applied automatically. Standard diagnostic is $149 — you pay just $49. If we find a repair needed, that $49 is credited toward the repair cost.",
  },
  {
    q: "How fast can you get someone out?",
    a: "We have techs in the Beaumont and Pass Area daily. Same-day service is available Monday–Saturday. Emergency calls are dispatched 24/7 including weekends and holidays.",
  },
  {
    q: "Do you offer financing?",
    a: "Yes. We offer 0% interest financing for 18 months on new system installations through our lending partner. No hard credit pull for pre-qualification.",
  },
  {
    q: "Are you licensed and insured?",
    a: `Absolutely. We hold California HVAC Contractor License #${BRAND.licenseNumber} with the CSLB. Fully insured with $1M general liability coverage.`,
  },
  {
    q: "What brands do you service and install?",
    a: "We service all major brands. We're factory-certified dealers for Carrier and Trane — the two most reliable residential systems on the market.",
  },
  {
    q: "What's included in your maintenance plan?",
    a: "Annual plans include: 22-point system inspection, filter replacement, coil cleaning, refrigerant level check, electrical connection tightening, and priority scheduling at no extra charge.",
  },
];

export const VALUE_PROPS = [
  { icon: "Clock", title: "Same-Day Service", desc: "Techs dispatched within 2 hours of booking during business hours." },
  { icon: "ShieldCheck", title: "Licensed & Insured", desc: "CSLB licensed. $1M liability coverage on every job." },
  { icon: "Award", title: "Manufacturer Certified", desc: "Factory-trained on Carrier & Trane — the top two residential brands." },
  { icon: "Star", title: "4.9★ on Google", desc: "847 verified reviews from real Inland Empire homeowners." },
  { icon: "DollarSign", title: "Upfront Pricing", desc: "No hidden fees. You approve every cost before we do any work." },
  { icon: "RotateCcw", title: "100% Satisfaction", desc: "We'll come back free of charge if you're not completely satisfied." },
];
