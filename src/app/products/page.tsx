import type { Metadata } from "next";
import Image from "next/image";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageBanner } from "@/components/sections/PageBanner";
import { products, productCategories, capacityFilters } from "@/lib/data/products";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "UPS & Infrastructure Products",
  description:
    "Precision engineered UPS systems and data center infrastructure for mission-critical enterprise environments in Vietnam.",
};

export default function ProductsPage() {
  return (
    <>
      <PageBanner
        kicker="Product Range"
        title="UPS & Infrastructure Products"
        description="Precision engineered high-density hardware for mission-critical enterprise environments — from modular three-phase UPS to precision cooling and rack power distribution."
        image={images.categoryUps}
        imageAlt="Industrial UPS units in a data center equipment room"
        cta={{ href: "/contact", label: "Request a Quote" }}
      />

      <div className="mx-auto w-full max-w-container-max flex-grow px-margin-mobile py-16 md:px-gutter">
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
          <aside className="md:col-span-3">
            <div className="sticky top-28 rounded border border-outline-variant bg-surface-container-lowest p-stack-md shadow-sm">
              <h2 className="mb-stack-md text-headline-sm text-primary">Filters</h2>

              <div className="mb-stack-lg">
                <h3 className="mb-stack-sm text-label-md uppercase tracking-wide text-on-surface-variant">
                  Category
                </h3>
                <ul className="flex flex-col gap-2">
                  {productCategories.map((cat, i) => (
                    <li key={cat}>
                      <label className="group flex cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          defaultChecked={i === 0}
                          className="h-4 w-4 rounded border-outline-variant text-secondary"
                          readOnly
                        />
                        <span className="text-body-md text-on-background group-hover:text-secondary">
                          {cat}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-stack-sm text-label-md uppercase tracking-wide text-on-surface-variant">
                  Capacity
                </h3>
                <ul className="flex flex-col gap-2">
                  {capacityFilters.map((cap, i) => (
                    <li key={cap}>
                      <label className="group flex cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          defaultChecked={i === 2}
                          className="h-4 w-4 rounded border-outline-variant text-secondary"
                          readOnly
                        />
                        <span className="text-body-md text-on-background group-hover:text-secondary">
                          {cap}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <div className="grid grid-cols-1 gap-stack-lg md:col-span-9 lg:grid-cols-2">
            {products.map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded border border-outline-variant bg-surface-container-lowest transition-shadow duration-300 hover:shadow-[0_4px_12px_rgba(10,37,64,0.05)]"
              >
                <div className="relative h-56 w-full">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="flex flex-grow flex-col p-stack-md">
                  <span className="mb-stack-sm inline-block w-max rounded bg-surface-container-highest px-2 py-1 text-caption text-primary-container">
                    {product.category}
                  </span>
                  <h3 className="mb-stack-md text-headline-sm text-primary">{product.name}</h3>
                  <ul className="mb-stack-lg flex flex-grow flex-col gap-stack-sm text-body-md text-on-surface-variant">
                    {product.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-[20px] text-secondary">
                          check_circle
                        </span>
                        {spec}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="w-full rounded border border-secondary py-3 text-label-md text-secondary transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    View Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <CtaBanner />
    </>
  );
}