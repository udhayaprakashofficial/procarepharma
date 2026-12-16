import Link from "next/link";

export function StoryQuote() {
  return (
    <section className="border-y border-white/10 bg-dark text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-14 text-center sm:px-6 sm:py-16 lg:py-20">
        <p className="font-serif mx-auto max-w-3xl text-xl leading-relaxed sm:text-2xl lg:text-[1.75rem]">
          Quality medicines are measured not only by volume — but by the trust
          they earn in every prescription filled.
        </p>
        <p className="mx-auto mt-5 max-w-2xl text-sm text-white/75 sm:text-base">
          This is the Procare commitment to clinicians and distribution partners.
        </p>
        <Link
          href="/about"
          className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-deep transition hover:bg-brand-soft"
        >
          Our story
        </Link>
      </div>
    </section>
  );
}