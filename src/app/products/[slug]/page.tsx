import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { ProductCarousel } from "@/components/ProductCarousel";
import { formImages } from "@/data/company";
import { getProductBySlug, getRelatedProducts } from "@/lib/products";
import { products } from "@/data/products";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.composition,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <div>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <p className="text-sm text-[#6e787e]">
          <Link href="/" className="hover:text-[#10847e]">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/products" className="hover:text-[#10847e]">
            Medicines
          </Link>{" "}
          / {product.name}
        </p>

        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-[#dfe3e6] bg-[#f5f8fa]">
            <Image
              src={formImages[product.form] ?? formImages.Tablet}
              alt={`${product.name} — ${product.form}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 560px"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/55 to-transparent p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/90">
                {product.form}
              </p>
              <p className="text-lg font-bold text-white">{product.name}</p>
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-bold text-[#30363c]">{product.name}</h1>
            <p className="mt-3 text-base leading-relaxed text-[#6e787e]">
              {product.composition}
            </p>

            <dl className="mt-6 space-y-3 rounded-xl border border-[#dfe3e6] bg-[#f5f8fa] p-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#6e787e]">Dosage form</dt>
                <dd className="font-semibold text-[#30363c]">{product.form}</dd>
              </div>
              {product.strength && (
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6e787e]">Strength</dt>
                  <dd className="font-semibold text-[#30363c]">
                    {product.strength}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt className="text-[#6e787e]">Therapeutic area</dt>
                <dd className="font-semibold text-[#30363c]">
                  {product.therapeuticArea}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/contact?product=${encodeURIComponent(product.name)}`}
                className="rounded-full bg-[#10847e] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0c6b66]"
              >
                Enquire about this product
              </Link>
              <Link
                href="/products"
                className="rounded-full border border-[#dfe3e6] px-6 py-3 text-sm font-semibold text-[#30363c]"
              >
                Back to catalogue
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 max-w-xl">
          <ContactForm defaultProduct={product.name} />
        </div>
      </div>

      <div className="bg-[#f5f8fa]">
        <ProductCarousel
          title="Related Products"
          subtitle="You may also be interested in"
          products={related}
        />
      </div>
    </div>
  );
}
