import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Our Project Team",
  description:
    "Contact UPS Solutions Vietnam for UPS specifications, sizing, and B2B project planning. Engineering support available.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-container-max flex-grow px-gutter py-12 md:py-24">
      <div className="mb-12 text-center md:text-left">
        <h1 className="mb-4 text-display-lg text-primary-container">Contact Our Project Team</h1>
        <p className="max-w-2xl text-body-lg text-on-surface-variant">
          Ready to discuss your power infrastructure requirements? Our engineering team is available
          to assist with specifications, sizing, and project planning.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <div className="rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-sm transition-shadow hover:shadow-md">
            <h2 className="mb-6 text-headline-sm text-primary-container">Direct Inquiries</h2>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container">
                  <span className="material-symbols-outlined text-secondary">mail</span>
                </div>
                <div>
                  <h3 className="mb-1 text-label-md text-on-surface-variant">Email</h3>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-body-md font-medium text-primary"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container">
                  <span className="material-symbols-outlined text-status-success">forum</span>
                </div>
                <div>
                  <h3 className="mb-1 text-label-md text-on-surface-variant">
                    WhatsApp (Priority Support)
                  </h3>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`}
                    className="text-body-md font-medium text-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {siteConfig.contact.whatsapp}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container">
                  <span className="material-symbols-outlined text-secondary">call</span>
                </div>
                <div>
                  <h3 className="mb-1 text-label-md text-on-surface-variant">
                    Phone (Vietnam HQ)
                  </h3>
                  <a href={`tel:${siteConfig.contact.phone}`} className="text-body-md font-medium text-primary">
                    {siteConfig.contact.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl bg-primary-container p-8 text-on-primary shadow-sm">
            <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-secondary/20" />
            <h2 className="relative z-10 mb-6 text-headline-sm">Global Headquarters</h2>
            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined mt-1 opacity-80">location_on</span>
                <div>
                  <h3 className="mb-1 text-label-md text-on-primary-container">China HQ</h3>
                  <p className="text-body-md">{siteConfig.contact.address}</p>
                </div>
              </div>
              <div className="mt-2 flex items-start gap-4">
                <span className="material-symbols-outlined mt-1 opacity-80">schedule</span>
                <div>
                  <h3 className="mb-1 text-label-md text-on-primary-container">Business Hours</h3>
                  <p className="text-body-md">{siteConfig.contact.hours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="h-full rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-sm">
            <h2 className="mb-2 text-headline-sm text-primary-container">B2B Inquiry Form</h2>
            <p className="mb-8 text-body-md text-on-surface-variant">
              Please provide details about your project to help us route your request to the
              appropriate engineering specialist.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
