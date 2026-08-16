import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type PageBannerProps = {
  kicker?: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  cta?: {
    href: string;
    label: string;
    outline?: boolean;
  };
  children?: ReactNode;
};

export function PageBanner({
  kicker,
  title,
  description,
  image,
  imageAlt,
  cta,
  children,
}: PageBannerProps) {
  return (
    <section className="relative flex min-h-[440px] w-full items-center overflow-hidden bg-industrial-dark">
      <div className="absolute inset-0 h-full w-full">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-industrial-dark via-industrial-dark/85 to-primary-container/40" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-container-max px-margin-mobile py-20 md:px-gutter">
        {kicker && (
          <span className="mb-stack-md inline-block rounded bg-secondary-fixed px-3 py-1 text-label-md uppercase tracking-wider text-on-secondary-fixed">
            {kicker}
          </span>
        )}
        <h1 className="mb-stack-lg max-w-3xl text-display-lg-mobile leading-tight text-on-primary md:text-display-lg">
          {title}
        </h1>
        {description && (
          <p className="mb-stack-lg max-w-2xl text-body-lg text-surface-container-high">
            {description}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-4">
          {cta && (
            <Link
              href={cta.href}
              className={
                cta.outline
                  ? "rounded border border-surface-container-high bg-transparent px-6 py-3 text-label-md text-on-primary transition-all hover:bg-surface-container-high hover:text-industrial-dark"
                  : "rounded border border-primary bg-primary px-6 py-3 text-label-md text-on-primary shadow-sm transition-all hover:border-secondary hover:bg-secondary"
              }
            >
              {cta.label}
            </Link>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}