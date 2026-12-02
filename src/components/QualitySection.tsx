import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";

export function QualitySection() {
  return (
    <section id="quality" className="scroll-mt-24 px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-[1280px]">
        <div className="module-lg grid overflow-hidden lg:grid-cols-2">
          <div className="px-10 py-12 sm:px-16 sm:py-16 flex flex-col justify-center bg-dark text-white">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-lime">
              Quality
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              Caring for People,
              <br />
              Patients & Partners
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
              Our mission extends beyond the product list. We invest in
              consistent quality systems and transparent communication with our
              distribution network.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {company.certifications.map((cert) => (
                <span
                  key={cert}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold"
                >
                  {cert}
                </span>
              ))}
            </div>
            <Link
              href="/contact"
              className="mt-8 inline-flex w-fit rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-hover"
            >
              Partner With Us
            </Link>
          </div>
          <div className="relative min-h-[300px]">
            <Image
              src="/images/stock/quality-lab.jpg"
              alt="Quality-focused pharmaceutical laboratory"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 640px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
