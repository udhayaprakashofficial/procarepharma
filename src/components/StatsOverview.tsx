import Link from "next/link";
import { company, categories } from "@/data/company";
import { getAllProducts } from "@/lib/products";

export function StatsOverview() {
  const productCount = getAllProducts().length;
  const therapyAreas = categories.filter((c) => c.id !== "tablets-capsules").length;

  const stats = [
    { value: `${productCount}+`, label: "Products", href: "/products" },
    { value: `${therapyAreas}`, label: "Therapy Areas", href: "/products" },
    {
      value: `${company.certifications.length}`,
      label: "Quality Standards",
      href: "/about#quality",
    },
    {
      value: `${company.contacts.length}`,
      label: "Sales Contacts",
      href: "/contact",
    },
  ];

  return (
    <section className="px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-[1280px]">
        <div className="module-lg px-10 py-12 sm:px-16 sm:py-16 bg-white">
          <div className="mb-10 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-deep">
              Overview
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
              Local Impact.
              <br />
              Human Touch.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((stat) => (
              <Link key={stat.label} href={stat.href} className="group">
                <p className="text-4xl font-extrabold text-brand sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-ink">{stat.label}</p>
                <span className="mt-3 inline-block text-xs font-bold text-brand-deep group-hover:underline">
                  Know More
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
