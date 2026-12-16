import Link from "next/link";
import { company, categories } from "@/data/company";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-auto bg-dark text-white">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Logo light compact />
          <div className="mt-5 space-y-2 text-sm text-white/75">
            <a
              href={`mailto:${company.email}`}
              className="flex items-center gap-2 hover:text-white"
            >
              <MailIcon />
              {company.email}
            </a>
            {company.office.mobiles.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <PhoneIcon />
                {phone}
              </a>
            ))}
            <a
              href={`tel:${company.office.landline.replace(/-/g, "")}`}
              className="block pl-5 text-xs text-white/60 hover:text-white"
            >
              {company.office.landline}
            </a>
          </div>
          <div className="mt-6 space-y-2 text-xs font-bold uppercase tracking-[0.14em]">
            <Link href="/contact" className="block hover:text-brand-accent">
              Contact Us
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.16em]">
            About Us
          </h3>
          <ul className="space-y-2.5 text-sm text-white/75">
            <li>
              <Link href="/about" className="hover:text-white">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/about#purpose" className="hover:text-white">
                Our Purpose
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.16em]">
            Our Products
          </h3>
          <ul className="space-y-2.5 text-sm text-white/75">
            {categories.slice(0, 6).map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/products?category=${cat.id}`}
                  className="hover:text-white"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 mt-8 text-xs font-bold uppercase tracking-[0.16em]">
            Partnership
          </h3>
          <Link
            href="/contact"
            className="inline-block rounded-md border border-white/30 px-3 py-2 text-xs font-bold uppercase tracking-wide hover:bg-white/10"
          >
            Distribution Enquiry
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 {company.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function MailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6h16v12H4V6zm0 0l8 7 8-7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 4h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4c0 1-1 2-2 2C10 22 2 14 2 6c0-1 1-2 2-2z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
