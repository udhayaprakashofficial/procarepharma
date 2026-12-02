export const company = {
  name: "Procare Pharma and Specialities",
  shortName: "Procare",
  tagline: "Quality medicines. Trusted care.",
  email: "procarepharmachennai@gmail.com",
  phonePrimary: "73059 06045",
  certifications: ["WHO", "GMP", "ISO 9001:2015"],
  contacts: [
    { name: "M. Lakshmi", phone: "73059 06045" },
    { name: "R. Aswini", phone: "63803 25618" },
    { name: "D. Parthipan", phone: "73588 05901" },
    { name: "Bogasamy", phone: "63804 71832" },
    { name: "E. Sugumar", phone: "88381 14545" },
  ],
  about:
    "Procare Pharma and Specialities is a trusted pharmaceutical company delivering quality medicines across therapeutic segments — from gastro care and antibiotics to injectables, vitamins, and specialty formulations. We are committed to WHO, GMP, and ISO standards.",
  purpose:
    "We deliver dependable pharmaceutical specialities that support clinicians and patients with consistent quality, clear composition, and reliable supply.",
} as const;

export const megaNav = [
  {
    label: "About Us",
    href: "/about",
    columns: [
      [
        { label: "Our Story", href: "/about" },
        { label: "Our Purpose", href: "/about#purpose" },
        { label: "Quality Standards", href: "/about#quality" },
      ],
      [
        { label: "Certifications", href: "/about#quality" },
        { label: "Sales Network", href: "/contact" },
      ],
    ],
  },
  {
    label: "Our Products",
    href: "/products",
    columns: [
      [
        { label: "All Products", href: "/products" },
        { label: "Gastro Care", href: "/products?category=gastro" },
        { label: "Antibiotics", href: "/products?category=antibiotics" },
        { label: "Pain & Inflammation", href: "/products?category=pain-relief" },
      ],
      [
        { label: "Neuro Care", href: "/products?category=neuro" },
        { label: "Injectables", href: "/products?category=injectables" },
        { label: "Supplements", href: "/products?category=supplements" },
        { label: "Women's Health", href: "/products?category=womens-health" },
      ],
    ],
  },
  {
    label: "Quality",
    href: "/about#quality",
    columns: [
      [
        { label: "WHO Alignment", href: "/about#quality" },
        { label: "GMP Practices", href: "/about#quality" },
        { label: "ISO 9001:2015", href: "/about#quality" },
      ],
    ],
  },
] as const;

export const navLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Products", href: "/products" },
  { label: "Quality", href: "/about#quality" },
  { label: "Contact", href: "/contact" },
] as const;

export const purposePillars = [
  {
    title: "Relief through quality",
    description:
      "Formulations across gastro, pain, respiratory and infection care — built for everyday clinical use.",
  },
  {
    title: "Access that scales",
    description:
      "A growing catalogue of tablets, capsules, softgels and injectables for distribution partners.",
  },
  {
    title: "Standards first",
    description:
      "Aligned with WHO, GMP and ISO 9001:2015 expectations for manufacturing and quality systems.",
  },
] as const;

export const categories = [
  {
    id: "gastro",
    name: "Gastro Care",
    description: "Pantoprazole, Rabeprazole & combinations",
    color: "#e8f7ee",
    image: "/images/stock/medicines.jpg",
  },
  {
    id: "respiratory",
    name: "Respiratory",
    description: "Asthma, allergy & lung care",
    color: "#eef6ff",
    image: "/images/stock/patient-care.jpg",
  },
  {
    id: "antibiotics",
    name: "Antibiotics",
    description: "Oral & injectable antibiotics",
    color: "#fff4ec",
    image: "/images/stock/capsules.jpg",
  },
  {
    id: "pain-relief",
    name: "Pain & Inflammation",
    description: "NSAIDs, muscle relaxants & enzymes",
    color: "#fff0f0",
    image: "/images/stock/medicines.jpg",
  },
  {
    id: "neuro",
    name: "Neuro Care",
    description: "Neuropathic pain & nerve support",
    color: "#f3f0ff",
    image: "/images/stock/lab-science.jpg",
  },
  {
    id: "supplements",
    name: "Vitamins & Supplements",
    description: "Multivitamins, minerals & nutraceuticals",
    color: "#f0fff4",
    image: "/images/stock/capsules.jpg",
  },
  {
    id: "injectables",
    name: "Injectables",
    description: "Hospital & critical care injectables",
    color: "#f7f7ff",
    image: "/images/stock/quality-lab.jpg",
  },
  {
    id: "womens-health",
    name: "Women's Health",
    description: "Hormonal & reproductive care",
    color: "#fff5f8",
    image: "/images/stock/patient-care.jpg",
  },
  {
    id: "joint-care",
    name: "Joint Care",
    description: "Collagen & orthopaedic support",
    color: "#fff8e8",
    image: "/images/stock/medicines.jpg",
  },
  {
    id: "tablets-capsules",
    name: "Tablets & Capsules",
    description: "Oral solid dosage forms",
    color: "#e8f7ee",
    image: "/images/stock/capsules.jpg",
  },
] as const;

export const formImages: Record<string, string> = {
  Tablet: "/images/stock/medicines.jpg",
  Capsule: "/images/stock/capsules.jpg",
  "Softgel Capsule": "/images/stock/capsules.jpg",
  Injection: "/images/stock/quality-lab.jpg",
};
