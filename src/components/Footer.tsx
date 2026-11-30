import Link from "next/link";
import { company, categories } from "@/data/company";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#dfe3e6] bg-[#f5f8fa]">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <Logo compact />
          <p className="mt-4 text-sm leading-relaxed text-[#6e787e]">
            {company.tagline} WHO · GMP · ISO 9001:2015 certified pharmaceutical
            specialities.
          </p>
          <a
            href={`mailto:${company.email}`}
            className="mt-3 inline-block text-sm font-semibold text-[#10847e] hover:underline"
          >
            {company.email}
          </a>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-[#30363c]">
            Company
          </h3>
          <ul className="space-y-2 text-sm text-[#6e787e]">
            <li>
              <Link href="/about" className="hover:text-[#10847e]">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-[#10847e]">
                All Medicines
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#10847e]">
                Contact / Enquire
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-[#30363c]">
            Categories
          </h3>
          <ul className="space-y-2 text-sm text-[#6e787e]">
            {categories.slice(0, 6).map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/products?category=${cat.id}`}
                  className="hover:text-[#10847e]"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-[#30363c]">
            Sales Contacts
          </h3>
          <ul className="space-y-2 text-sm text-[#6e787e]">
            {company.contacts.map((c) => (
              <li key={c.phone}>
                <span className="font-medium text-[#30363c]">{c.name}</span>
                <br />
                <a
                  href={`tel:${c.phone.replace(/\s/g, "")}`}
                  className="hover:text-[#10847e]"
                >
                  {c.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#dfe3e6] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-4 text-xs text-[#6e787e] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © 2026 {company.name}. All Rights Reserved.
          </p>
          <p>Certifications: {company.certifications.join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}
