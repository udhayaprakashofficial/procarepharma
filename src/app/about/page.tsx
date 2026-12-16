import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";
import { getAllProducts } from "@/lib/products";

export const metadata = {
  title: "About Procare Pharma and Specialities",
  description:
    "Founded in 2022 in Chennai — pharmaceutical marketing, distribution, and quality-assured specialty formulations.",
};

export default function AboutPage() {
  const count = getAllProducts().length;

  return (
    <div className="pb-10">
      <section className="procare-brand-gradient text-white">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
          <p className="text-sm text-white/75">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / About Us
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            About {company.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            Pharmaceutical marketing and distribution from Chennai — since{" "}
            {company.founded}.
          </p>
        </div>
      </section>

      <section id="who-we-are" className="scroll-mt-24 px-4 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-[1280px]">
          <div className="module-lg bg-white px-10 py-12 sm:px-16 sm:py-16">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-deep">
              Who we are
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              {company.whoWeAre}
            </p>
            <p className="mt-4 text-sm font-semibold text-ink">
              Headquarters: {company.headquarters}
            </p>
          </div>
        </div>
      </section>

      <section
        id="mission-vision"
        className="scroll-mt-24 px-4 py-2 sm:px-6 sm:py-4"
      >
        <div className="mx-auto grid max-w-[1280px] gap-6 lg:grid-cols-2">
          <MissionVisionCard title="Our mission" body={company.mission} />
          <MissionVisionCard title="Our vision" body={company.vision} />
        </div>
      </section>

      <section id="what-we-do" className="scroll-mt-24 px-4 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-[1280px]">
          <div className="module-lg bg-white px-10 py-12 sm:px-16 sm:py-16">
            <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">
              What we do
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              End-to-end pharmaceutical marketing, sourcing, and supply chain
              solutions tailored to healthcare needs.
            </p>
            <ul className="mt-10 space-y-6">
              {company.whatWeDo.map((item) => (
                <li
                  key={item.title}
                  className="rounded-[1.5rem] border border-border bg-background p-6"
                >
                  <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="purpose" className="scroll-mt-24 px-4 py-2 sm:px-6 sm:py-4">
        <div className="mx-auto max-w-[1280px]">
          <div className="module-lg bg-dark px-10 py-12 text-white sm:px-16 sm:py-16">
            <h2 className="text-3xl font-extrabold sm:text-4xl">Why choose us</h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {company.whyChooseUs.map((item) => (
                <li
                  key={item.title}
                  className="rounded-[1.5rem] border border-white/15 bg-white/5 p-5"
                >
                  <h3 className="font-bold text-brand-accent">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-[1280px]">
          <div className="module-lg overflow-hidden bg-white">
            <div className="relative h-56 sm:h-72">
              <Image
                src="/images/stock/medicines.jpg"
                alt="Procare pharmaceutical product range"
                fill
                className="object-cover"
                sizes="1280px"
              />
            </div>
            <div className="px-10 py-12 sm:px-16 sm:py-16">
              <h2 className="text-2xl font-extrabold text-ink">Our catalogue</h2>
              <p className="mt-2 text-sm text-muted">
                We currently list <strong>{count}</strong> products spanning
                gastro, respiratory, antibiotics, pain relief, neuro care,
                supplements, and injectables.
              </p>
              <Link
                href="/products"
                className="mt-6 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-hover"
              >
                Browse products
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="partner" className="scroll-mt-24 px-4 pb-4 sm:px-6">
        <div className="mx-auto max-w-[1280px]">
          <div className="module-lg border border-border bg-brand-soft px-10 py-12 sm:px-16 sm:py-16">
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">
              Let&apos;s work together
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              Partner with us for distribution, product inquiries, or healthcare
              supply. Connect with our Chennai team.
            </p>
            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="font-bold text-ink">Email</dt>
                <dd>
                  <a
                    href={`mailto:${company.email}`}
                    className="font-semibold text-brand-deep hover:underline"
                  >
                    {company.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-ink">Mobile</dt>
                <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                  {company.office.mobiles.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="font-semibold text-brand-deep hover:underline"
                    >
                      {phone}
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="font-bold text-ink">Landline</dt>
                <dd>
                  <a
                    href={`tel:${company.office.landline.replace(/-/g, "")}`}
                    className="font-semibold text-brand-deep hover:underline"
                  >
                    {company.office.landline}
                  </a>
                </dd>
              </div>
            </dl>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-brand-accent px-6 py-3 text-sm font-bold text-white hover:bg-brand-accent-hover"
            >
              Contact form
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function MissionVisionCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="module-lg bg-white px-10 py-12 sm:px-16 sm:py-14">
      <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">{title}</h2>
      <p className="mt-4 text-base leading-relaxed text-muted">{body}</p>
    </div>
  );
}
