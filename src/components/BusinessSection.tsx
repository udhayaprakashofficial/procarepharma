import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/company";

export function BusinessSection() {
  const highlights = categories.filter((c) =>
    ["gastro", "antibiotics", "injectables", "supplements"].includes(c.id),
  );

  return (
    <section className="px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-[1280px]">
        <div className="module-lg relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/stock/office-team.jpg"
              alt=""
              fill
              className="procare-photo-tint object-cover"
              sizes="1280px"
            />
            <div className="absolute inset-0 bg-dark/75" />
          </div>
          <div className="px-10 py-12 sm:px-16 sm:py-16 relative text-white">
            <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Our Business
            </h2>
            <p className="mt-3 max-w-xl text-base text-white/85 sm:text-lg">
              Delivering dependable pharmaceutical specialities across therapy
              areas
            </p>
          </div>
        </div>

        <div className="module-lg px-10 py-12 sm:px-16 sm:py-16 mt-6 bg-white">
          <p className="max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            Procare operates across oral solids, softgels and injectables —
            spanning gastro care, infection management, pain relief, neuro care
            and wellness. Explore our therapy areas and request product details
            from our sales team.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="group"
              >
                <div className="relative aspect-square overflow-hidden rounded-full ring-4 ring-brand-soft">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="240px"
                  />
                </div>
                <h3 className="mt-4 text-center text-sm font-bold text-ink">
                  {cat.name}
                </h3>
                <p className="mt-1 text-center text-xs text-muted">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/products"
              className="inline-flex rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-hover"
            >
              View Full Catalogue
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
