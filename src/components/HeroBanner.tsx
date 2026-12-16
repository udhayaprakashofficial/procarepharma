import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";

export function HeroBanner() {
  return (
    <section className="relative isolate min-h-[min(88vh,720px)] overflow-hidden bg-brand-deep text-white">
      <Image
        src="/images/stock/patient-care.jpg"
        alt="Healthcare team in a clinical setting"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#1a0f3a]/92 via-[#4829a0]/55 to-[#4829a0]/15"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-brand-deep/40 via-transparent to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[min(88vh,720px)] max-w-[1280px] flex-col justify-center px-4 py-20 sm:px-6 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-accent">
          {company.name}
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.25rem]">
          Advancing care for all
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          Pharmaceutical marketing and distribution across essential therapy
          areas, with specialty formulations for healthcare providers.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            href="/products"
            className="inline-flex rounded-full bg-brand-accent px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-accent-hover"
          >
            View products
          </Link>
          <Link
            href="/about"
            className="inline-flex rounded-full border border-white/60 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            Know more
          </Link>
        </div>
      </div>
    </section>
  );
}
