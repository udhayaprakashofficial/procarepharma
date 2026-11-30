import Image from "next/image";
import Link from "next/link";

const offerings = [
  {
    title: "Medicines",
    subtitle: "Full range",
    href: "/products",
    image: "/images/product-tablet.jpg",
  },
  {
    title: "Tablets & Capsules",
    subtitle: "Oral care",
    href: "/products?category=tablets-capsules",
    image: "/images/product-capsule.jpg",
  },
  {
    title: "Injectables",
    subtitle: "Hospital use",
    href: "/products?category=injectables",
    image: "/images/product-injection.jpg",
  },
  {
    title: "Pain Relief",
    subtitle: "Speciality",
    href: "/products?category=pain-relief",
    image: "/images/cat-pain.jpg",
  },
  {
    title: "Antibiotics",
    subtitle: "Trusted range",
    href: "/products?category=antibiotics",
    image: "/images/cat-antibiotics.jpg",
  },
  {
    title: "Supplements",
    subtitle: "Wellness",
    href: "/products?category=supplements",
    image: "/images/cat-supplements.jpg",
  },
  {
    title: "Gastro Care",
    subtitle: "Quality range",
    href: "/products?category=gastro",
    image: "/images/cat-gastro.jpg",
  },
  {
    title: "Softgels",
    subtitle: "Nutraceuticals",
    href: "/products?category=supplements",
    image: "/images/product-softgel.jpg",
  },
] as const;

export function OfferingsStrip() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6">
      <h2 className="mb-5 text-xl font-bold text-[#30363c] sm:text-2xl">
        Discover our offerings
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {offerings.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="flex w-[100px] shrink-0 flex-col items-center gap-2 text-center transition hover:-translate-y-0.5"
          >
            <span className="relative h-16 w-16 overflow-hidden rounded-full shadow-sm ring-2 ring-white ring-offset-2 ring-offset-[#f5f8fa]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                sizes="64px"
              />
            </span>
            <span className="text-xs font-semibold leading-tight text-[#30363c]">
              {item.title}
            </span>
            <span className="text-[10px] text-[#6e787e]">{item.subtitle}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
