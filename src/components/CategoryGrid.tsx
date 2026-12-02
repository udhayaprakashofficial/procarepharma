import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/company";

export function CategoryGrid() {
  return (
    <section className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
      <h2 className="mb-6 text-2xl font-extrabold text-ink sm:text-3xl">
        Therapy Areas
      </h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories
          .filter((c) => c.id !== "tablets-capsules")
          .map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className="group overflow-hidden rounded-2xl border border-border bg-white transition hover:border-brand hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, 280px"
                />
              </div>
              <div className="p-4" style={{ backgroundColor: cat.color }}>
                <p className="text-sm font-bold text-ink">{cat.name}</p>
                <p className="mt-1 line-clamp-2 text-xs text-muted">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
      </div>
    </section>
  );
}
