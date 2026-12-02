import Image from "next/image";
import Link from "next/link";

export function HeroBanner() {
  return (
    <section className="relative min-h-[72vh] overflow-hidden bg-dark text-white lg:min-h-[78vh]">
      <Image
        src="/images/stock/hero-care.jpg"
        alt="Healthcare professionals delivering patient care"
        fill
        priority
        className="green-grade object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[#003d42]/55 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#003d42]/90 via-[#003d42]/55 to-transparent" />

      <div className="relative mx-auto flex min-h-[72vh] max-w-[1280px] flex-col justify-end px-4 pb-24 pt-24 sm:px-6 lg:min-h-[78vh] lg:justify-center lg:pb-28">
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[4rem]">
          Advancing
          <br />
          Care for All
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
          Quality pharmaceutical specialities across therapy areas — supported
          by WHO, GMP and ISO 9001:2015 aligned standards.
        </p>
        <div className="mt-8">
          <Link
            href="/about"
            className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-deep transition hover:bg-brand-soft"
          >
            Know More
          </Link>
        </div>
      </div>
    </section>
  );
}
