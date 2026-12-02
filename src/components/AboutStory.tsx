import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";

export function AboutStory() {
  return (
    <section className="px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-[1280px]">
        <div className="module-lg grid overflow-hidden bg-white lg:grid-cols-2">
          <div className="px-10 py-12 sm:px-16 sm:py-16 flex flex-col justify-center bg-brand text-white">
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
              Our Presence
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
              From a focused specialities vision to a growing catalogue trusted
              by distribution partners — Procare delivers consistent
              formulations across gastro, infection, pain, neuro care and
              hospital injectables.
            </p>
            <Link
              href="/products"
              className="mt-8 inline-flex w-fit rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-deep transition hover:bg-brand-soft"
            >
              View our Product Range
            </Link>
          </div>
          <div className="relative min-h-[280px] lg:min-h-full">
            <Image
              src="/images/stock/business-desk.jpg"
              alt="Professional pharmaceutical business operations"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 640px"
            />
          </div>
        </div>

        <div className="module-lg mt-6 grid overflow-hidden bg-white lg:grid-cols-2">
          <div className="relative order-2 min-h-[280px] lg:order-1 lg:min-h-full">
            <Image
              src="/images/stock/lab-science.jpg"
              alt="Science-led pharmaceutical quality"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 640px"
            />
          </div>
          <div className="px-10 py-12 sm:px-16 sm:py-16 order-1 flex flex-col justify-center lg:order-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-deep">
              The Procare Story
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
              Driven by Science,
              <br />
              Inspired by Patients
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
              {company.about}
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex w-fit rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-hover"
            >
              Know More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
