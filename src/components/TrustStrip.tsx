import Image from "next/image";
import { company } from "@/data/company";

const items = [
  { title: "WHO Standards", desc: "Aligned manufacturing quality" },
  { title: "GMP Certified", desc: "Good Manufacturing Practice" },
  { title: "ISO 9001:2015", desc: "Quality management system" },
  { title: "Full Range", desc: "Tablets to injectables" },
];

export function TrustStrip() {
  return (
    <section className="relative overflow-hidden bg-[#10847e] text-white">
      <div className="absolute inset-y-0 right-0 hidden w-1/3 opacity-25 lg:block">
        <Image
          src="/images/hero-healthcare.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="33vw"
        />
      </div>
      <div className="relative mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
        <div className="mb-8 max-w-xl">
          <h2 className="text-2xl font-bold sm:text-3xl">
            India&apos;s trusted healthcare partner
          </h2>
          <p className="mt-2 text-sm text-white/85">
            {company.shortName} — {company.certifications.join(" · ")}
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm"
            >
              <p className="font-bold">{item.title}</p>
              <p className="mt-1 text-sm text-white/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
