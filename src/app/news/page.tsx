import type { Metadata } from "next";
import Image from "next/image";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageBanner } from "@/components/sections/PageBanner";
import { articles } from "@/lib/data/news";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "News & Technical Insights",
  description:
    "Data center trends, UPS selection guides, and field-tested engineering insights from UPS Solutions Vietnam.",
};

const chipStyles = {
  primary: "bg-primary-container text-on-primary",
  surface: "bg-surface-container-highest text-primary-container",
  tertiary: "bg-tertiary-container text-on-tertiary-container",
} as const;

export default function NewsPage() {
  const [featured, ...rest] = articles;

  return (
    <>
      <PageBanner
        kicker="Industry Insights"
        title="News & Technical Insights"
        description="Data center trends, UPS selection criteria, and field-tested engineering knowledge from our Vietnam delivery teams."
        image={images.newsDataCenterGuide}
        imageAlt="Modern data center aisle with server racks and UPS units"
        cta={{ href: "/contact", label: "Talk to an Engineer" }}
      />

      <section className="mx-auto max-w-container-max px-margin-mobile py-16 md:px-gutter">
        {featured?.featured ? (
          <article className="group mb-16 grid grid-cols-1 overflow-hidden rounded-lg border border-surface-variant bg-surface-container-lowest transition-shadow duration-300 hover:shadow-[0_4px_12px_rgba(10,37,64,0.05)] lg:grid-cols-2">
            <div className="relative min-h-[280px] overflow-hidden bg-surface-variant">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <span className="mb-4 inline-block w-max rounded bg-secondary-fixed px-2 py-1 text-caption uppercase tracking-wide text-on-secondary-fixed">
                Featured
              </span>
              <h2 className="mb-stack-sm text-headline-md text-on-surface">{featured.title}</h2>
              <p className="mb-stack-lg text-body-md text-on-surface-variant">{featured.excerpt}</p>
              <div className="flex items-center justify-between border-t border-surface-variant pt-4">
                <div className="flex items-center gap-4 text-caption text-on-surface-variant">
                  <span>{featured.date}</span>
                  <span>{featured.readTime}</span>
                </div>
                <span className="flex items-center gap-1 text-label-md text-secondary">
                  Read More
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </div>
            </div>
          </article>
        ) : null}

        <div className="grid grid-cols-1 gap-stack-lg md:grid-cols-3">
          {rest.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-surface-variant bg-surface-container-lowest transition-shadow duration-300 hover:shadow-[0_4px_12px_rgba(10,37,64,0.05)]"
            >
              <div className="relative h-48 overflow-hidden bg-surface-variant">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-grow flex-col p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`rounded px-2 py-1 text-caption uppercase tracking-wide ${chipStyles[article.categoryStyle]}`}
                  >
                    {article.category}
                  </span>
                  <span className="text-caption text-on-surface-variant">{article.readTime}</span>
                </div>
                <h3 className="mb-stack-sm text-headline-sm text-on-surface">{article.title}</h3>
                <p className="mb-4 flex-grow text-body-md text-on-surface-variant">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between border-t border-surface-variant pt-4">
                  <span className="text-caption text-on-surface-variant">{article.date}</span>
                  <span className="flex items-center gap-1 text-label-md text-secondary">
                    Read More
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}