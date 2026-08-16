import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { articles } from "@/lib/data/news";

const chipStyles = {
  primary: "bg-primary-container text-on-primary",
  surface: "bg-surface-container-highest text-primary-container",
  tertiary: "bg-tertiary-container text-on-tertiary-container",
} as const;

export function InsightsPreview() {
  return (
    <section className="bg-surface-subtle py-24">
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-gutter">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="Industry Insights"
            title="Latest News & Technical Guides"
            description="Data center trends, UPS selection criteria, and field-tested engineering knowledge."
          />
          <Link
            href="/news"
            className="group flex shrink-0 items-center gap-1 text-label-md text-secondary"
          >
            View All Articles
            <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-stack-lg md:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-surface-variant bg-surface-container-lowest transition-shadow duration-300 hover:shadow-[0_4px_12px_rgba(10,37,64,0.05)]"
            >
              <Link href="/news" className="relative block h-48 overflow-hidden bg-surface-variant">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </Link>
              <div className="flex flex-grow flex-col p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`rounded px-2 py-1 text-caption uppercase tracking-wide ${chipStyles[article.categoryStyle]}`}
                  >
                    {article.category}
                  </span>
                  <span className="text-caption text-on-surface-variant">{article.readTime}</span>
                </div>
                <h3 className="mb-stack-sm text-headline-sm text-on-surface">
                  <Link href="/news" className="transition-colors hover:text-secondary">
                    {article.title}
                  </Link>
                </h3>
                <p className="mb-4 flex-grow text-body-md text-on-surface-variant">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between border-t border-surface-variant pt-4">
                  <span className="text-caption text-on-surface-variant">{article.date}</span>
                  <Link href="/news" className="flex items-center gap-1 text-label-md text-secondary">
                    Read More
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}