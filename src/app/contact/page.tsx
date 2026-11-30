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
    <div className="mt-8 grid gap-8 lg:grid-cols-2">
      <ContactForm defaultProduct={product ?? ""} />

      <div>
        <div className="rounded-2xl border border-[#dfe3e6] bg-[#f5f8fa] p-6">
          <h2 className="text-lg font-bold text-[#30363c]">Email</h2>
          <a
            href={`mailto:${company.email}`}
            className="mt-2 inline-block font-semibold text-[#10847e] hover:underline"
          >
            {company.email}
          </a>

          <h2 className="mt-6 text-lg font-bold text-[#30363c]">
            Sales contacts
          </h2>
          <ul className="mt-3 space-y-3">
            {company.contacts.map((c) => (
              <li
                key={c.phone}
                className="flex items-center justify-between gap-3 rounded-lg border border-[#dfe3e6] bg-white px-4 py-3"
              >
                <span className="font-semibold text-[#30363c]">{c.name}</span>
                <a
                  href={`tel:${c.phone.replace(/\s/g, "")}`}
                  className="text-sm font-semibold text-[#10847e]"
                >
                  {c.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 rounded-xl border border-[#dfe3e6] p-4 text-sm text-[#6e787e]">
          Certifications: {company.certifications.join(" · ")}
        </div>
      </div>
    </div>
  );
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      <p className="text-sm text-[#6e787e]">
        <Link href="/" className="hover:text-[#10847e]">
          Home
        </Link>{" "}
        / Contact
      </p>
      <h1 className="mt-2 text-3xl font-bold text-[#30363c]">Contact Us</h1>
      <p className="mt-2 max-w-xl text-sm text-[#6e787e]">
        Reach our sales team for product information, pricing and distribution
        enquiries.
      </p>

      <Suspense
        fallback={
          <div className="mt-8 h-64 animate-pulse rounded-2xl bg-[#f5f8fa]" />
        }
      >
        <ContactContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
