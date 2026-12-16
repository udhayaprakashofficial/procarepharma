import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";

export function ContactCTA() {
  return (
    <section className="px-4 py-6 pb-10 sm:px-6">
      <div className="mx-auto max-w-[1280px]">
        <div className="module-lg relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/stock/patient-care.jpg"
              alt=""
              fill
              className="procare-photo-tint object-cover"
              sizes="1280px"
            />
            <div className="procare-brand-gradient absolute inset-0" />
          </div>
          <div className="px-10 py-12 sm:px-16 sm:py-16 relative text-white">
            <h2 className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
              Ready to discuss products
              <br />
              or distribution?
            </h2>
            <p className="mt-4 max-w-lg text-sm text-white/85 sm:text-base">
              Reach our sales team for compositions, availability and
              partnership enquiries.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-deep transition hover:bg-brand-soft"
              >
                Contact Sales
              </Link>
              <a
                href={`mailto:${company.email}`}
                className="rounded-full border border-white/50 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                {company.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
