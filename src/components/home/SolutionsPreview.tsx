import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { solutions } from "@/lib/data/solutions";

export function SolutionsPreview() {
  return (
    <section className="bg-surface-subtle py-24">
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-gutter">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="Industry Solutions"
            title="Built for Your Environment"
            description="Application-specific power and cooling architectures for the sectors that cannot afford downtime."
          />
          <Link
            href="/solutions"
            className="group flex shrink-0 items-center gap-1 text-label-md text-secondary"
          >
            View All Solutions
            <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-stack-lg md:grid-cols-3">
          {solutions.map((item) => (
            <Link
              key={item.id}
              href="/solutions"
              className="group flex flex-col overflow-hidden rounded-lg border border-surface-variant bg-surface-container-lowest transition-shadow duration-300 hover:shadow-[0_4px_12px_rgba(10,37,64,0.05)]"
            >
              <div className="relative h-48 overflow-hidden bg-surface-variant">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-container/70 to-transparent" />
                <span className="absolute bottom-4 left-6 flex items-center gap-2 text-headline-sm text-on-primary">
                  <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
                  {item.title}
                </span>
              </div>
              <div className="flex flex-grow flex-col gap-3 p-6">
                <p className="text-body-md text-on-surface-variant">{item.solution}</p>
                <ul className="mt-auto flex flex-col gap-2 border-t border-surface-variant pt-4">
                  {item.benefits.slice(0, 2).map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-body-md text-on-surface-variant"
                    >
                      <span className="material-symbols-outlined mt-0.5 text-sm text-secondary">
                        check_circle
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}