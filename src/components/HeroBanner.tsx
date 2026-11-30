import Image from "next/image";
import Link from "next/link";

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#e8f7f6] via-white to-[#f0f4ff]">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:py-14">
        <div className="relative z-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#10847e]">
            Procare Pharma and Specialities
          </p>
          <h1 className="text-3xl font-bold leading-tight text-[#30363c] sm:text-4xl lg:text-[2.75rem]">
            Quality medicines for every healthcare need
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#6e787e]">
            Tablets, capsules, softgels and injectables — gastro care,
            antibiotics, pain relief, neuro care and more. WHO · GMP · ISO
            9001:2015.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-full bg-[#10847e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0c6b66]"
            >
              Browse Medicines
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-[#10847e] px-6 py-3 text-sm font-semibold text-[#10847e] transition hover:bg-[#e8f7f6]"
            >
              Contact Sales
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-lg ring-1 ring-[#dfe3e6]">
            <Image
              src="/images/hero-healthcare.jpg"
              alt="Healthcare and pharmaceutical care illustration"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { title: "Gastro", img: "/images/cat-gastro.jpg" },
              { title: "Antibiotics", img: "/images/cat-antibiotics.jpg" },
              { title: "Pain Relief", img: "/images/cat-pain.jpg" },
              { title: "Injectables", img: "/images/cat-injectables.jpg" },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-2 rounded-xl border border-[#dfe3e6] bg-white/90 p-2 shadow-sm backdrop-blur"
              >
                <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={item.img}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="36px"
                  />
                </span>
                <span className="text-[11px] font-semibold text-[#30363c]">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
