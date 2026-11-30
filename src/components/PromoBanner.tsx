import Image from "next/image";
import Link from "next/link";

export function PromoBanner() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6">
      <Link
        href="/products"
        className="group relative block overflow-hidden rounded-2xl shadow-md ring-1 ring-[#dfe3e6]"
      >
        <div className="relative aspect-[21/7] min-h-[140px] sm:min-h-[180px]">
          <Image
            src="/images/promo-banner.jpg"
            alt="Procare Pharma product range promotional banner"
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c6b66]/85 via-[#10847e]/55 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/90">
              Full pharmaceutical range
            </p>
            <h2 className="mt-1 max-w-md text-xl font-bold text-white sm:text-3xl">
              Trusted formulations for every therapy need
            </h2>
            <span className="mt-3 inline-flex w-fit rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#10847e] sm:text-sm">
              Explore catalogue →
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}
