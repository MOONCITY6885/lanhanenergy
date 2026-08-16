import Link from "next/link";

type CtaBannerProps = {
  title?: string;
  description?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
};

const defaults = {
  title: "Ready to Start your Project?",
  description:
    "Consult with our engineering team to design a robust power and infrastructure solution tailored to your facility's specific requirements.",
};

export function CtaBanner({
  title = defaults.title,
  description = defaults.description,
  primary = { href: "/contact", label: "Yêu cầu báo giá" },
  secondary = { href: "/products", label: "Technical Documents" },
}: CtaBannerProps) {
  return (
    <section className="bg-primary-container py-24 text-on-primary">
      <div className="mx-auto max-w-3xl px-margin-mobile text-center">
        <h2 className="mb-stack-md text-headline-md">{title}</h2>
        <p className="mb-stack-lg text-body-lg text-primary-fixed-dim">{description}</p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href={primary.href}
            className="rounded bg-secondary px-8 py-4 text-label-md text-on-secondary transition-colors hover:bg-secondary-container"
          >
            {primary.label}
          </Link>
          <Link
            href={secondary.href}
            className="rounded border border-outline-variant bg-transparent px-8 py-4 text-label-md text-on-primary transition-colors hover:border-primary-fixed hover:text-primary-fixed"
          >
            {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}