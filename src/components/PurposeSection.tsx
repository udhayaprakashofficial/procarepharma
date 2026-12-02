import Image from "next/image";
import Link from "next/link";
import { company, purposePillars } from "@/data/company";

export function PurposeSection() {
  return (
    <section id="purpose" className="scroll-mt-24 px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-[1280px]">
        <div className="module-lg relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/stock/nature-green.jpg"
              alt=""
              fill
              className="object-cover"
              sizes="1280px"
            />
            <div className="absolute inset-0 bg-[#003d42]/78" />
          </div>
          <div className="px-10 py-12 sm:px-16 sm:py-16 relative grid gap-10 text-white lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-lime">
                Our Purpose
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.75rem]">
                We Catalyze Treatments
                <br />
                That Transform Care
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                {company.purpose}
              </p>
              <Link
                href="/about#purpose"
                className="mt-8 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-deep"
              >
                Know More
              </Link>
            </div>
            <div className="space-y-4">
              {purposePillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-white/15 bg-white/8 p-5 backdrop-blur-sm"
                >
                  <h3 className="text-base font-bold">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
