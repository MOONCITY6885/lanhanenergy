import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";

export function HomeHero() {
  return (
    <section className="relative flex min-h-[620px] w-full items-center overflow-hidden bg-industrial-dark lg:min-h-[680px]">
      <div className="absolute inset-0 h-full w-full">
        <Image
          src={images.hero}
          alt="Modern data center interior with server racks"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-industrial-dark via-industrial-dark/85 to-primary-container/30" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-container-max px-margin-mobile py-28 md:px-gutter lg:py-32">
        <div className="max-w-2xl">
          <span className="mb-stack-md inline-block rounded bg-secondary-fixed px-3 py-1 text-label-md uppercase tracking-wider text-on-secondary-fixed">
            Industrial Infrastructure
          </span>
          <h1 className="mb-stack-lg text-display-lg-mobile leading-tight text-on-primary md:text-display-lg">
            Reliable Power &amp; Data Center Solutions for Vietnam
          </h1>
          <p className="mb-stack-lg text-body-lg text-surface-container-high">
            Ensuring operational continuity with international standard UPS systems, precision
            cooling, and comprehensive IT infrastructure for enterprise and industrial
            applications.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/solutions"
              className="rounded border border-primary bg-primary px-6 py-3 text-label-md text-on-primary shadow-sm transition-all hover:border-secondary hover:bg-secondary"
            >
              Explore Solutions
            </Link>
            <Link
              href="/contact"
              className="rounded border border-surface-container-high bg-transparent px-6 py-3 text-label-md text-on-primary transition-all hover:bg-surface-container-high hover:text-industrial-dark"
            >
              Contact Experts
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}