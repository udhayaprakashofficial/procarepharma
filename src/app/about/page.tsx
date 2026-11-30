import Link from "next/link";
import { company } from "@/data/company";
import { getAllProducts } from "@/lib/products";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Procare Pharma and Specialities — WHO, GMP and ISO certified.",
};

export default function AboutPage() {
  const count = getAllProducts().length;

  return (
    <div className="mx-auto max-w-[900px] px-4 py-10 sm:px-6">
      <p className="text-sm text-[#6e787e]">
        <Link href="/" className="hover:text-[#10847e]">
          Home
        </Link>{" "}
        / About Us
      </p>
      <h1 className="mt-2 text-3xl font-bold text-[#30363c]">About Us</h1>
      <p className="mt-4 text-base leading-relaxed text-[#6e787e]">
        {company.about}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {company.certifications.map((cert) => (
          <div
            key={cert}
            className="rounded-xl border border-[#dfe3e6] bg-[#e8f7f6] p-5 text-center"
          >
            <p className="text-lg font-bold text-[#10847e]">{cert}</p>
            <p className="mt-1 text-xs text-[#6e787e]">Certified</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-[#dfe3e6] bg-[#f5f8fa] p-6">
        <h2 className="text-xl font-bold text-[#30363c]">Our catalogue</h2>
        <p className="mt-2 text-sm text-[#6e787e]">
          We currently list <strong>{count}</strong> pharmaceutical products
          spanning gastro care, respiratory, antibiotics, pain relief, neuro
          care, supplements and injectables.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-block rounded-full bg-[#10847e] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Browse products
        </Link>
      </div>

      <div className="mt-10">
        <h2 className="text-xl font-bold text-[#30363c]">Get in touch</h2>
        <p className="mt-2 text-sm text-[#6e787e]">
          Email{" "}
          <a
            href={`mailto:${company.email}`}
            className="font-semibold text-[#10847e]"
          >
            {company.email}
          </a>{" "}
          or reach our sales contacts on the{" "}
          <Link href="/contact" className="font-semibold text-[#10847e]">
            contact page
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
