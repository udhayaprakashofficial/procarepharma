import Link from "next/link";

export function StoryQuote() {
  return (
    <section className="relative z-10 -mt-10 px-4 sm:px-6">
      <div className="mx-auto max-w-[1280px]">
        <div className="module-lg flex flex-col items-center bg-dark px-10 py-12 text-center text-white sm:px-16 sm:py-16 lg:px-20 lg:py-20">
          <p className="font-serif max-w-4xl text-xl font-normal leading-[1.6] sm:text-2xl lg:text-[1.85rem]">
            Quality medicines are measured not only by volume — but by the trust
            they earn in every prescription filled.
          </p>
          <p className="mt-6 text-sm font-medium text-white/70 sm:text-base">
            This is the Procare commitment to clinicians and partners.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-hover"
          >
            Know More
          </Link>
        </div>
      </div>
    </section>
  );
}
