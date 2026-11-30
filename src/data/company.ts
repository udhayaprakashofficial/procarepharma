export const company = {
  name: "Procare Pharma and Specialities",
  shortName: "Procare",
  tagline: "Quality medicines. Trusted care.",
  email: "procarepharmachennai@gmail.com",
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
} as const;

export const navLinks = [
  { label: "Medicines", href: "/products" },
  { label: "Tablets & Capsules", href: "/products?category=tablets-capsules" },
  { label: "Injectables", href: "/products?category=injectables" },
  { label: "Supplements", href: "/products?category=supplements" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const offerings = [
  {
    title: "Medicines",
    subtitle: "Full range",
    href: "/products",
    color: "#10847e",
    icon: "pill",
  },
  {
    title: "Tablets & Capsules",
    subtitle: "Oral care",
    href: "/products?category=tablets-capsules",
    color: "#3bb896",
    icon: "capsule",
  },
  {
    title: "Injectables",
    subtitle: "Hospital use",
    href: "/products?category=injectables",
    color: "#f76b6b",
    icon: "syringe",
  },
  {
    title: "Pain Relief",
    subtitle: "Speciality",
    href: "/products?category=pain-relief",
    color: "#ff6f61",
    icon: "heart",
  },
  {
    title: "Antibiotics",
    subtitle: "Trusted range",
    href: "/products?category=antibiotics",
    color: "#5b6be8",
    icon: "shield",
  },
  {
    title: "Supplements",
    subtitle: "Wellness",
    href: "/products?category=supplements",
    color: "#f5a623",
    icon: "leaf",
  },
  {
    title: "Gastro Care",
    subtitle: "Upto quality",
    href: "/products?category=gastro",
    color: "#10847e",
    icon: "stomach",
  },
  {
    title: "Contact Sales",
    subtitle: "Enquire now",
    href: "/contact",
    color: "#6c5ce7",
    icon: "phone",
  },
] as const;

export const categories = [
  {
    id: "gastro",
    name: "Gastro Care",
    description: "Pantoprazole, Rabeprazole & combinations",
    color: "#e8f7f6",
    image: "/images/cat-gastro.jpg",
  },
  {
    id: "respiratory",
    name: "Respiratory",
    description: "Asthma, allergy & lung care",
    color: "#eef6ff",
    image: "/images/cat-respiratory.jpg",
  },
  {
    id: "antibiotics",
    name: "Antibiotics",
    description: "Oral & injectable antibiotics",
    color: "#fff4ec",
    image: "/images/cat-antibiotics.jpg",
  },
  {
    id: "pain-relief",
    name: "Pain & Inflammation",
    description: "NSAIDs, muscle relaxants & enzymes",
    color: "#fff0f0",
    image: "/images/cat-pain.jpg",
  },
  {
    id: "neuro",
    name: "Neuro Care",
    description: "Neuropathic pain & nerve support",
    color: "#f3f0ff",
    image: "/images/cat-neuro.jpg",
  },
  {
    id: "supplements",
    name: "Vitamins & Supplements",
    description: "Multivitamins, minerals & nutraceuticals",
    color: "#f0fff4",
    image: "/images/cat-supplements.jpg",
  },
  {
    id: "injectables",
    name: "Injectables",
    description: "Hospital & critical care injectables",
    color: "#f7f7ff",
    image: "/images/cat-injectables.jpg",
  },
  {
    id: "womens-health",
    name: "Women's Health",
    description: "Hormonal & reproductive care",
    color: "#fff5f8",
    image: "/images/cat-womens.jpg",
  },
  {
    id: "joint-care",
    name: "Joint Care",
    description: "Collagen & orthopaedic support",
    color: "#fff8e8",
    image: "/images/cat-joint.jpg",
  },
  {
    id: "tablets-capsules",
    name: "Tablets & Capsules",
    description: "Oral solid dosage forms",
    color: "#e8f7f6",
    image: "/images/product-tablet.jpg",
  },
] as const;

export const formImages: Record<string, string> = {
  Tablet: "/images/product-tablet.jpg",
  Capsule: "/images/product-capsule.jpg",
  "Softgel Capsule": "/images/product-softgel.jpg",
  Injection: "/images/product-injection.jpg",
};
