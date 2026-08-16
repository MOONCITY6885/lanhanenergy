const stats = [
  { value: "99.99%", label: "Uptime Availability", icon: "verified" },
  { value: "15+", label: "Years in Vietnam", icon: "calendar_month" },
  { value: "1,200+", label: "Projects Delivered", icon: "domain" },
  { value: "24/7", label: "Nationwide SLA Support", icon: "support_agent" },
];

export function StatsBar() {
  return (
    <section className="relative z-20 mx-auto -mt-14 max-w-container-max px-margin-mobile md:px-gutter">
      <div className="grid grid-cols-2 gap-base rounded-lg border border-outline-variant bg-surface-container-lowest p-stack-lg shadow-[0_4px_12px_rgba(10,37,64,0.08)] md:grid-cols-4 md:gap-stack-lg md:p-stack-lg">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center gap-3">
            <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container text-secondary sm:flex">
              <span className="material-symbols-outlined text-[20px]">{stat.icon}</span>
            </span>
            <div>
              <p className="text-display-lg-mobile text-primary">{stat.value}</p>
              <p className="text-caption uppercase tracking-wide text-on-surface-variant">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}