import Link from "next/link";
import { HeroBanner } from "@/components/HeroBanner";
import { OfferingsStrip } from "@/components/OfferingsStrip";
import { PromoBanner } from "@/components/PromoBanner";
import { CategoryGrid } from "@/components/CategoryGrid";
import { ProductCarousel } from "@/components/ProductCarousel";
import { TrustStrip } from "@/components/TrustStrip";
import { company } from "@/data/company";
import {
  getFeaturedProducts,
  getNewLaunches,
  getTrendingProducts,
  getProductsByCategory,
} from "@/lib/products";

export default function HomePage() {
  const featured = getFeaturedProducts();
  const newLaunches = getNewLaunches();
  const trending = getTrendingProducts();
  const injectables = getProductsByCategory("injectables");

  return (
    <>
      <HeroBanner />

      <div className="border-y border-[#dfe3e6] bg-[#f5f8fa]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <p className="text-sm text-[#6e787e]">
            Need bulk orders or product information?
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/contact"
              className="rounded-full bg-[#10847e] px-4 py-2 text-xs font-semibold text-white"
            >
              Enquire Now
            </Link>
            <a
              href={`mailto:${company.email}`}
              className="rounded-full border border-[#10847e] px-4 py-2 text-xs font-semibold text-[#10847e]"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>

      <OfferingsStrip />
      <PromoBanner />

      <div className="bg-[#f5f8fa]">
        <CategoryGrid />
      </div>

      <ProductCarousel
        title="New Launches"
        subtitle="New wellness range just for you!"
        products={newLaunches}
        viewAllHref="/products?filter=new"
      />

      <div className="bg-[#f5f8fa]">
        <ProductCarousel
          title="Trending Near You"
          subtitle="Popular specialities from our range"
          products={trending}
          viewAllHref="/products?filter=trending"
        />
      </div>

      <ProductCarousel
        title="In The Spotlight"
        subtitle="Featured Procare formulations"
        products={featured}
        viewAllHref="/products?filter=featured"
      />

      <div className="bg-[#f5f8fa]">
        <ProductCarousel
          title="Injectables"
          subtitle="Hospital & critical care range"
          products={injectables}
          viewAllHref="/products?category=injectables"
        />
      </div>

      <TrustStrip />

      <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
        <h2 className="text-xl font-bold text-[#30363c] sm:text-2xl">
          Your one-stop pharmaceutical partner
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#6e787e]">
          <p>
            {company.name} supplies quality medicines across gastro care,
            respiratory, antibiotics, pain management, neuro care, vitamins and
            hospital injectables.
          </p>
          <p>
            Every product is backed by our commitment to{" "}
            {company.certifications.join(", ")} standards. Browse the catalogue
            or contact our sales team for distribution enquiries.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/products"
            className="rounded-full bg-[#10847e] px-5 py-2.5 text-sm font-semibold text-white"
          >
            View All Products
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-[#dfe3e6] px-5 py-2.5 text-sm font-semibold text-[#30363c]"
          >
            About Procare
          </Link>
        </div>
      </section>
    </>
  );
}
