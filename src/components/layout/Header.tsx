"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig, navItems } from "@/lib/site";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 z-50 flex h-20 w-full items-center justify-between border-b border-outline-variant bg-surface px-gutter shadow-sm">
      <div className="mx-auto flex h-full w-full max-w-container-max items-center justify-between">
        <Link
          href="/"
          className="text-display-lg text-primary transition-opacity active:opacity-80"
        >
          {siteConfig.shortName}
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  isActive
                    ? "flex h-full items-center border-b-2 border-secondary pb-1 text-label-md text-secondary"
                    : "text-label-md text-on-surface-variant transition-colors duration-200 hover:text-secondary"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Search"
            className="text-on-surface-variant transition-colors hover:text-secondary"
          >
            <span className="material-symbols-outlined">search</span>
          </button>
          <span className="hidden text-label-md text-on-surface-variant md:inline-block">
            EN | VI
          </span>
          <Link
            href="/contact"
            className="hidden rounded bg-primary-container px-6 py-3 text-label-md text-on-primary transition-colors hover:bg-secondary md:block"
          >
            Yêu cầu báo giá
          </Link>
        </div>
      </div>
    </header>
  );
}
