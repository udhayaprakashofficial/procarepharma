import Image from "next/image";
import Link from "next/link";
import { company, purposePillars } from "@/data/company";
import { getAllProducts } from "@/lib/products";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Procare Pharma and Specialities — WHO, GMP and ISO certified.",
};

export default function AboutPage() {
  const count = getAllProducts().length;

  return (
    <div className="pb-10">
      <section className="relative min-h-[52vh] overflow-hidden text-white">
        <Image
          src="/images/stock/lab-science.jpg"
          alt="Procare pharmaceutical science and quality"
          fill
          priority
          className="green-grade object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#003d42]/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#003d42]/85 via-[#003d42]/45 to-transparent" />
        <div className="relative mx-auto flex min-h-[52vh] max-w-[1280px] flex-col justify-end px-4 pb-20 pt-20 sm:px-6">
          <p className="text-sm text-white/70">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / About Us
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            About Us
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">
            Driven by science. Inspired by patients.
          </p>
        </div>
      </section>

      <section className="relative z-10 -mt-10 px-4 sm:px-6">
        <div className="mx-auto max-w-[1280px]">
          <div className="module-lg flex min-h-[220px] items-center justify-center bg-dark px-10 py-12 text-white sm:min-h-[240px] sm:px-16 sm:py-16 lg:px-20 lg:py-20">
            <p className="font-serif max-w-4xl text-center text-lg font-normal leading-[1.7] text-white sm:text-xl lg:text-[1.35rem]">
              {company.about}
            </p>
          </div>
        </div>
      </section>

      <section id="purpose" className="scroll-mt-24 px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-[1280px]">
          <div className="module-lg bg-white px-10 py-12 sm:px-16 sm:py-16 lg:px-20">
            <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">
              Our Purpose
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              {company.purpose}
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {purposePillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-[1.5rem] bg-background p-5"
                >
                  <h3 className="font-bold text-ink">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="quality" className="scroll-mt-24 px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-[1280px]">
          <div className="module-lg grid overflow-hidden lg:grid-cols-2">
            <div className="px-10 py-12 sm:px-16 sm:py-16 bg-brand text-white">
              <h2 className="text-3xl font-extrabold sm:text-4xl">
                Quality Standards
              </h2>
              <p className="mt-4 text-sm text-white/90 sm:text-base">
                Our systems align with internationally recognized quality
                frameworks.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {company.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-deep"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative min-h-[260px]">
              <Image
                src="/images/stock/quality-lab.jpg"
                alt="Quality laboratory standards"
                fill
                className="object-cover"
                sizes="640px"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-[1280px]">
          <div className="module-lg overflow-hidden bg-white">
            <div className="relative h-56 sm:h-72">
              <Image
                src="/images/stock/medicines.jpg"
                alt="Procare pharmaceutical product range"
                fill
                className="object-cover"
                sizes="1280px"
              />
            </div>
            <div className="px-10 py-12 sm:px-16 sm:py-16">
              <h2 className="text-2xl font-extrabold text-ink">Our Catalogue</h2>
              <p className="mt-2 text-sm text-muted">
                We currently list <strong>{count}</strong> pharmaceutical
                products spanning gastro care, respiratory, antibiotics, pain
                relief, neuro care, supplements and injectables.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white"
                >
                  Browse Products
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-border px-5 py-2.5 text-sm font-bold text-ink"
                >
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
