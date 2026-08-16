import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { products } from "@/lib/data/products";

const highlights = [
  "On-line double-conversion topology for sine-wave output",
  "Hot-swappable modules and N+1 redundancy architectures",
  "Efficiency up to 96.5% to reduce total cost of ownership",
  "Integrated monitoring for predictive asset management",
];

export function FeaturedProducts() {
  return (
    <section className="relative overflow-hidden bg-primary-container py-24 text-on-primary">
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(#dbe1ff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative z-10 mx-auto max-w-container-max px-margin-mobile md:px-gutter">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -left-6 -top-6 hidden h-40 w-40 rounded-full bg-secondary/20 blur-2xl lg:block" />
            <SectionHeading
              dark
              kicker="Flagship Hardware"
              title="Engineered for Mission-Critical Loads"
              description="Explore our certified UPS series trusted by data center, healthcare, and industrial facilities for uninterrupted power assurance."
            />
            <ul className="mt-6 flex flex-col gap-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-body-md text-surface-container-high">
                  <span className="material-symbols-outlined mt-0.5 shrink-0 text-[20px] text-secondary-fixed-dim">
                    check_circle
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded border border-primary bg-primary px-6 py-3 text-label-md text-on-primary shadow-sm transition-all hover:border-secondary hover:bg-secondary"
              >
                View All Products
              </Link>
              <Link
                href="/contact"
                className="rounded border border-outline-variant bg-transparent px-6 py-3 text-label-md text-on-primary transition-colors hover:border-primary-fixed hover:text-primary-fixed"
              >
                Request a Quote
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.id}
                href="/products"
                className="group flex items-center gap-4 rounded-lg border border-white/10 bg-surface-container-lowest/95 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(0,0,0,0.25)] lg:flex-row xl:flex-col"
              >
                <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-md xl:h-32 xl:w-full">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 150px, 33vw"
                  />
                </div>
                <div className="min-w-0 flex-1 xl:pt-3">
                  <span className="mb-1 inline-block text-caption uppercase tracking-wide text-secondary">
                    {product.category}
                  </span>
                  <h3 className="text-label-md text-primary">{product.name}</h3>
                  <p className="mt-1 truncate text-caption text-on-surface-variant">
                    {product.specs[0]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}