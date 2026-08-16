import type { Metadata } from "next";
import Image from "next/image";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageBanner } from "@/components/sections/PageBanner";
import { solutions } from "@/lib/data/solutions";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Tailored Infrastructure Solutions",
  description:
    "Precision-engineered power and data continuity systems for Vietnam's industrial, data center, and telecommunications sectors.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageBanner
        kicker="Industry Leading Frameworks"
        title="Tailored Infrastructure Solutions"
        description="Precision-engineered power and data continuity systems designed for the rigorous demands of Vietnam's high-stakes industrial and commercial sectors."
        image={images.solutionDataCenter}
        imageAlt="Modular UPS system in a data center environment"
        cta={{ href: "/contact", label: "Request Engineering Consultation" }}
      />

      <section className="mx-auto max-w-container-max px-gutter py-16">
        <div className="grid grid-cols-1 gap-stack-lg lg:grid-cols-3">
          {solutions.map((item) => (
            <article
              key={item.id}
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <h2 className="absolute bottom-4 left-6 text-headline-sm text-on-primary">
                  {item.title}
                </h2>
              </div>
              <div className="flex flex-grow flex-col gap-6 p-6">
                <div>
                  <div className="mb-2 flex items-center gap-2 text-status-warning">
                    <span className="material-symbols-outlined text-sm">warning</span>
                    <h3 className="text-label-md text-on-surface">The Problem</h3>
                  </div>
                  <p className="text-body-md text-on-surface-variant">{item.problem}</p>
                </div>
                <div className="border-t border-surface-variant pt-4">
                  <div className="mb-2 flex items-center gap-2 text-secondary">
                    <span className="material-symbols-outlined text-sm">{item.icon}</span>
                    <h3 className="text-label-md text-on-surface">The Solution</h3>
                  </div>
                  <p className="text-body-md text-on-surface-variant">{item.solution}</p>
                </div>
                <div className="mt-auto rounded border border-surface-variant bg-surface-container-low p-4">
                  <h4 className="mb-2 text-label-md text-primary">Key Benefits</h4>
                  <ul className="space-y-2 text-body-md text-on-surface-variant">
                    {item.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2">
                        <span className="material-symbols-outlined mt-0.5 text-sm text-secondary">
                          check_circle
                        </span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mb-16 max-w-4xl px-gutter py-16">
        <div className="relative overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest p-8 shadow-sm md:p-12">
          <div className="absolute left-0 top-0 h-full w-1 bg-secondary" />
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-headline-md text-primary">Consult with Our Experts</h2>
            <p className="text-body-md text-on-surface-variant">
              Provide your facility details below, and our engineering team will architect a
              tailored infrastructure proposal.
            </p>
          </div>
          <ConsultationForm />
        </div>
      </section>

      <CtaBanner
        title="Not Sure Which Architecture Fits?"
        description="Send us your load profile and facility constraints — we will recommend the optimal redundancy and capacity configuration."
        primary={{ href: "/contact", label: "Yêu cầu báo giá" }}
        secondary={{ href: "/products", label: "Browse Products" }}
      />
    </>
  );
}
