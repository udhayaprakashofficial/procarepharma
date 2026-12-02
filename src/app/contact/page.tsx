import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { company } from "@/data/company";

type ContactPageProps = {
  searchParams: Promise<{ product?: string }>;
};

export const metadata = {
  title: "Contact",
  description:
    "Contact Procare Pharma and Specialities for product and distribution enquiries.",
};

async function ContactContent({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product } = await searchParams;

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      <div className="module px-10 py-12 sm:px-16 sm:py-16 bg-white">
        <ContactForm defaultProduct={product ?? ""} />
      </div>

      <div className="module px-10 py-12 sm:px-16 sm:py-16 bg-dark text-white">
        <h2 className="text-lg font-extrabold">Email</h2>
        <a
          href={`mailto:${company.email}`}
          className="mt-2 inline-block font-semibold text-brand-lime hover:underline"
        >
          {company.email}
        </a>

        <h2 className="mt-8 text-lg font-extrabold">Sales contacts</h2>
        <ul className="mt-4 space-y-3">
          {company.contacts.map((c) => (
            <li
              key={c.phone}
              className="flex items-center justify-between gap-3 rounded-xl bg-white/8 px-4 py-3 ring-1 ring-white/10"
            >
              <span className="font-semibold">{c.name}</span>
              <a
                href={`tel:${c.phone.replace(/\s/g, "")}`}
                className="text-sm font-semibold text-brand-lime"
              >
                {c.phone}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-white/60">
          Certifications: {company.certifications.join(" · ")}
        </p>
      </div>
    </div>
  );
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  return (
    <div className="pb-10">
      <section className="bg-shell text-white">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16">
          <p className="text-sm text-white/75">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / Contact
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/85">
            Reach our sales team for product information, pricing and
            distribution enquiries.
          </p>
        </div>
      </section>

      <div className="px-4 sm:px-6">
        <div className="mx-auto max-w-[1280px]">
          <Suspense
            fallback={
              <div className="mt-6 h-64 animate-pulse rounded-[2.75rem] bg-white" />
            }
          >
            <ContactContent searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
