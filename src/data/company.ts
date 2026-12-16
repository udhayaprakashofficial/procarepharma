export const company = {
  name: "Procare Pharma and Specialities",
  shortName: "Procare",
  tagline: "Quality medicines. Trusted care.",
  founded: 2022,
  headquarters: "Chennai, India",
  email: "procarepharmachennai@gmail.com",
  phonePrimary: "+91 99626 60577",
  office: {
    mobiles: ["+91 99626 60577", "+91 95147 85121"],
    landline: "044-40068438",
  },
  contacts: [
    { name: "M. Lakshmi", phone: "73059 06045" },
    { name: "R. Aswini", phone: "63803 25618" },
    { name: "D. Parthipan", phone: "73588 05901" },
    { name: "Bogasamy", phone: "63804 71832" },
    { name: "E. Sugumar", phone: "88381 14545" },
  ],
  whoWeAre:
    "Founded in 2022 and headquartered in Chennai, Procare Pharma and Specialities is a dedicated pharmaceutical marketing and distribution company committed to improving healthcare accessibility. Since our inception, we have focused on bridging the gap between certified manufacturers and healthcare providers, delivering reliable, high-quality medicinal formulations across the region.",
  mission:
    "To ensure safe, effective, and timely access to quality pharmaceutical and specialty healthcare products while maintaining the highest standards of regulatory compliance and integrity.",
  vision:
    "To become a trusted and preferred pharmaceutical partner across India, recognized for our uncompromising quality standards, transparent business practices, and strong healthcare network.",
  about:
    "Founded in 2022 in Chennai, Procare Pharma and Specialities connects certified manufacturers with healthcare providers through dependable marketing, distribution, and specialty formulation supply.",
  purpose:
    "To ensure safe, effective, and timely access to quality pharmaceutical and specialty healthcare products while maintaining the highest standards of regulatory compliance and integrity.",
  whatWeDo: [
    {
      title: "Pharmaceutical marketing & distribution",
      description:
        "Partnering with leading distributors and healthcare institutions to ensure consistent product availability.",
    },
    {
      title: "Specialty formulations & injectables",
      description:
        "Providing a curated range of medicinal products, including specialized tablets, respiratory care, and injectable formulations.",
    },
    {
      title: "Quality-assured sourcing",
      description:
        "Collaborating exclusively with WHO-GMP and ISO-certified manufacturing facilities to guarantee product safety, stability, and shelf life.",
    },
  ],
  whyChooseUs: [
    {
      title: "Strict quality compliance",
      description:
        "Every product batch is sourced from certified manufacturers and adheres to rigorous regulatory, FSSAI, and drug licensing standards.",
    },
    {
      title: "Dependable supply chain",
      description:
        "Efficient inventory management and timely logistics ensure uninterrupted supply for our distribution partners.",
    },
    {
      title: "Transparent partnerships",
      description:
        "Built on ethical business practices, accurate documentation, and long-term mutual growth.",
    },
  ],
} as const;

export const megaNav = [
  {
    label: "About Us",
    href: "/about",
    columns: [
      [
        { label: "Who We Are", href: "/about#who-we-are" },
        { label: "Mission & Vision", href: "/about#mission-vision" },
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
] as const;

export const navLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Products", href: "/products" },
  { label: "Contact", href: "/contact" },
] as const;

export const purposePillars = [
  {
    title: "Marketing & distribution",
    description:
      "Partnering with distributors and healthcare institutions for consistent product availability.",
  },
  {
    title: "Specialty & injectables",
    description:
      "Tablets, respiratory care, and hospital injectables curated for clinical needs.",
  },
  {
    title: "Certified sourcing",
    description:
      "WHO-GMP and ISO-certified manufacturing partners for safety, stability, and shelf life.",
  },
] as const;

export const categories = [
  {
    id: "gastro",
    name: "Gastro Care",
    description: "Pantoprazole, Rabeprazole & combinations",
    color: "#f0eaf8",
    image: "/images/stock/medicines.jpg",
  },
  {
    id: "respiratory",
    name: "Respiratory",
    description: "Asthma, allergy & lung care",
    color: "#ede8f7",
    image: "/images/stock/patient-care.jpg",
  },
  {
    id: "antibiotics",
    name: "Antibiotics",
    description: "Oral & injectable antibiotics",
    color: "#fce8f3",
    image: "/images/stock/capsules.jpg",
  },
  {
    id: "pain-relief",
    name: "Pain & Inflammation",
    description: "NSAIDs, muscle relaxants & enzymes",
    color: "#f5e8f8",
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
    color: "#f3edf9",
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
    color: "#fff0f5",
    image: "/images/stock/medicines.jpg",
  },
  {
    id: "tablets-capsules",
    name: "Tablets & Capsules",
    description: "Oral solid dosage forms",
    color: "#f0eaf8",
    image: "/images/stock/capsules.jpg",
  },
] as const;

export const formImages: Record<string, string> = {
  Tablet: "/images/stock/medicines.jpg",
  Capsule: "/images/stock/capsules.jpg",
  "Softgel Capsule": "/images/stock/capsules.jpg",
  Injection: "/images/stock/quality-lab.jpg",
};
