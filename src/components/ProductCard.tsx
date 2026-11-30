import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { formImages } from "@/data/company";

const formColors: Record<string, string> = {
  Tablet: "bg-[#e8f7f6] text-[#10847e]",
  Capsule: "bg-[#eef6ff] text-[#3d6bb3]",
  "Softgel Capsule": "bg-[#f3f0ff] text-[#6c5ce7]",
  Injection: "bg-[#fff0f0] text-[#d64545]",
};

type ProductCardProps = {
  product: Product;
  fullWidth?: boolean;
};

export function ProductCard({ product, fullWidth = false }: ProductCardProps) {
  const imageSrc = formImages[product.form] ?? formImages.Tablet;

  return (
    <Link
      href={`/products/${product.slug}`}
      className={`group flex h-full flex-col rounded-xl border border-[#dfe3e6] bg-white p-3 transition hover:border-[#10847e] hover:shadow-md ${
        fullWidth
          ? "w-full"
          : "min-w-[180px] w-[180px] sm:min-w-[200px] sm:w-[200px] shrink-0"
      }`}
    >
      <div className="relative mb-3 h-36 overflow-hidden rounded-lg bg-[#f5f8fa]">
        <Image
          src={imageSrc}
          alt={`${product.name} — ${product.form}`}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="200px"
        />
        {product.newLaunch && (
          <span className="absolute left-2 top-2 rounded bg-[#10847e] px-1.5 py-0.5 text-[10px] font-semibold text-white shadow">
            New
          </span>
        )}
      </div>
      <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug text-[#30363c] group-hover:text-[#10847e]">
        {product.name}
      </h3>
      <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-[#6e787e]">
        {product.composition}
      </p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
            formColors[product.form] ?? "bg-gray-100 text-gray-600"
          }`}
        >
          {product.form}
        </span>
        {product.strength && (
          <span className="truncate text-[11px] font-medium text-[#30363c]">
            {product.strength}
          </span>
        )}
      </div>
    </Link>
  );
}
