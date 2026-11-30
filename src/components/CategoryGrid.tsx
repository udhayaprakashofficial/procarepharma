import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/company";

export function CategoryGrid() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6">
      <h2 className="mb-5 text-xl font-bold text-[#30363c] sm:text-2xl">
        Shop by Category
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {categories
          .filter((c) => c.id !== "tablets-capsules")
          .map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className="group overflow-hidden rounded-xl border border-[#dfe3e6] bg-white transition hover:border-[#10847e] hover:shadow-md"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, 200px"
                />
              </div>
              <div className="p-3" style={{ backgroundColor: cat.color }}>
                <p className="text-sm font-bold text-[#30363c]">{cat.name}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-[#6e787e]">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
      </div>
    </section>
  );
}
