import type { ReactNode } from "react";

type SectionHeadingProps = {
  kicker?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  children?: ReactNode;
};

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {kicker && (
        <span
          className={`mb-stack-sm inline-block rounded px-3 py-1 text-label-md uppercase tracking-wider ${
            dark
              ? "bg-secondary-fixed text-on-secondary-fixed"
              : "bg-surface-container-highest text-primary-container"
          }`}
        >
          {kicker}
        </span>
      )}
      <h2
        className={`mb-stack-sm text-headline-md ${
          dark ? "text-on-primary" : "text-on-surface"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-body-lg ${
            dark ? "text-surface-container-high" : "text-on-surface-variant"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}