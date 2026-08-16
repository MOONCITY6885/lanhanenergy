import Link from "next/link";
import { siteConfig, navItems } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-inverse-surface bg-primary px-gutter py-stack-lg text-on-primary">
      <div className="mx-auto grid max-w-container-max grid-cols-1 gap-base md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="mb-stack-md text-headline-md">{siteConfig.shortName}</div>
          <p className="max-w-xs text-body-md text-on-primary-container">
            Providing high-quality power solutions and data center infrastructure in Vietnam.
          </p>
        </div>

        <div>
          <h4 className="mb-stack-sm text-label-md">Solutions</h4>
          <ul className="space-y-2 text-body-md text-on-primary-container">
            {navItems.slice(0, 3).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-secondary-fixed-dim">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-stack-sm text-label-md">Company</h4>
          <ul className="space-y-2 text-body-md text-on-primary-container">
            <li>
              <Link href="/contact" className="transition-colors hover:text-secondary-fixed-dim">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-stack-sm text-label-md">Legal</h4>
          <ul className="space-y-2 text-body-md text-on-primary-container">
            <li>
              <span className="opacity-80">Privacy Policy</span>
            </li>
            <li>
              <span className="opacity-80">Terms of Service</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-container-max flex-col items-center justify-between border-t border-inverse-surface pt-8 text-body-md text-on-primary-container md:flex-row">
        <div>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</div>
      </div>
    </footer>
  );
}
