import { SectionHeading } from "@/components/sections/SectionHeading";

const benefits = [
  {
    icon: "verified",
    title: "Authorized Distribution",
    description:
      "Direct partnerships with leading global manufacturers ensuring authentic hardware and full warranty support.",
  },
  {
    icon: "engineering",
    title: "Certified Engineering Team",
    description:
      "Our technicians are factory-trained to handle complex installations, commissioning, and predictive maintenance.",
  },
  {
    icon: "support_agent",
    title: "24/7 SLA Support",
    description:
      "Dedicated rapid-response teams available nationwide to minimize downtime and secure critical operations.",
  },
];

const metrics = [
  { label: "Uptime Guarantee", value: "Up to 99.999%" },
  { label: "Response Time", value: "< 4 Hours (Nationwide)" },
  { label: "Spare Parts Availability", value: "Local Depots (HCM/HN)" },
  { label: "Preventative Maintenance", value: "Quarterly / Bi-Annual" },
];

export function WhyChooseUs() {
  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-gutter">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              kicker="Why Us"
              title="Why Choose UPS Solutions Vietnam?"
              description="We combine global tier-1 equipment with local engineering expertise to deliver infrastructure that meets rigorous international uptime standards."
            />
            <div className="mt-8 space-y-6">
              {benefits.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className="material-symbols-outlined filled mt-1 shrink-0 text-secondary">
                    {item.icon}
                  </span>
                  <div>
                    <h4 className="mb-1 text-label-md text-on-surface">{item.title}</h4>
                    <p className="text-body-md text-on-surface-variant">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest shadow-sm">
            <div className="flex items-center justify-between border-b border-outline-variant bg-surface-container px-6 py-4">
              <span className="text-label-md text-on-surface">Service Level Metrics</span>
              <span className="rounded bg-status-success px-2 py-1 text-xs font-bold uppercase tracking-wide text-on-primary">
                Active
              </span>
            </div>
            <table className="w-full border-collapse text-left">
              <tbody>
                {metrics.map((row, i) => (
                  <tr
                    key={row.label}
                    className={i % 2 === 0 ? "border-b border-surface-variant bg-surface-subtle" : ""}
                  >
                    <td className="w-1/2 px-6 py-4 text-label-md text-on-surface">{row.label}</td>
                    <td className="px-6 py-4 text-body-md text-on-surface-variant">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}