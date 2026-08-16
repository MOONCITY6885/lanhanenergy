import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { images } from "@/lib/images";

const categories = [
  {
    title: "Uninterruptible Power Supply (UPS)",
    description:
      "Single-phase and three-phase systems delivering clean, continuous power to protect critical loads from anomalies.",
    image: images.categoryUps,
    imageAlt: "Industrial UPS units in equipment room",
    span: "md:col-span-2",
    type: "image" as const,
  },
  {
    title: "Precision Cooling",
    description: "Advanced thermal management for high-density IT spaces.",
    image: images.categoryCooling,
    imageAlt: "Precision cooling unit in server room",
    type: "image" as const,
  },
  {
    title: "IT Infrastructure",
    description: "Racks, PDUs, and environmental monitoring systems.",
    icon: "dns",
    type: "icon" as const,
  },
];

const digital = {
  title: "Software & Monitoring",
  description:
    "Real-time visibility and proactive management of your entire physical infrastructure ecosystem.",
};

export function CategoryShowcase() {
  return (
    <section className="bg-surface-subtle py-24">
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-gutter">
        <div className="mb-16">
          <SectionHeading
            kicker="Product Portfolio"
            title="Core Product Categories"
            description="Engineered for absolute reliability in mission-critical environments."
          />
        </div>

        <div className="grid auto-rows-[300px] grid-cols-1 gap-base md:grid-cols-3 md:gap-stack-md">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              href="/products"
              className={`glass-card group relative cursor-pointer overflow-hidden rounded-lg ${cat.span ?? ""}`}
            >
              {cat.type === "image" ? (
                <>
                  <Image
                    src={cat.image!}
                    alt={cat.imageAlt!}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-container/90 to-transparent" />
                  <div className="absolute bottom-0 left-0 w-full p-stack-lg">
                    <h3 className="mb-stack-sm text-headline-sm text-on-primary">{cat.title}</h3>
                    <p className="max-w-md text-body-md text-surface-container-high">
                      {cat.description}
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex h-full flex-col items-center justify-center bg-surface-bright p-stack-lg text-center">
                  <span className="material-symbols-outlined filled mb-stack-md text-4xl text-secondary">
                    {cat.icon}
                  </span>
                  <h3 className="mb-stack-sm text-headline-sm text-on-surface">{cat.title}</h3>
                  <p className="text-body-md text-on-surface-variant">{cat.description}</p>
                </div>
              )}
            </Link>
          ))}

          <Link
            href="/solutions"
            className="glass-card group relative col-span-1 cursor-pointer overflow-hidden rounded-lg md:col-span-2"
          >
            <div className="absolute inset-0 flex items-center gap-8 bg-surface-container-highest p-stack-lg">
              <div className="flex-1">
                <span className="mb-stack-sm inline-block rounded bg-surface-container px-2 py-1 text-caption uppercase text-on-surface-variant">
                  Digital Management
                </span>
                <h3 className="mb-stack-sm text-headline-sm text-on-surface">{digital.title}</h3>
                <p className="mb-stack-md text-body-md text-on-surface-variant">
                  {digital.description}
                </p>
                <span className="flex items-center gap-1 text-label-md text-secondary">
                  Learn More
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}