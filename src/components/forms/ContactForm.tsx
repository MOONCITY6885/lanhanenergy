"use client";

import { useInquirySubmit } from "@/components/forms/useInquirySubmit";

export function ContactForm() {
  const { state, error, submit } = useInquirySubmit();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const success = await submit({
      fullName: data.get("name"),
      companyName: data.get("company"),
      email: data.get("work-email"),
      phone: data.get("phone"),
      projectType: data.get("project-type"),
      message: data.get("message"),
      source: "contact",
    });
    if (success) {
      form.reset();
    }
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
      {state === "success" && (
        <div className="flex items-start gap-3 rounded-lg border border-status-success/30 bg-status-success/10 p-4 text-body-md text-on-surface">
          <span className="material-symbols-outlined mt-0.5 text-status-success">
            check_circle
          </span>
          <div>
            <p className="font-semibold text-on-surface">Inquiry received</p>
            <p className="text-on-surface-variant">
              Thank you! Our engineering team will contact you within one business day.
            </p>
          </div>
        </div>
      )}
      {state === "error" && (
        <div className="flex items-start gap-3 rounded-lg border border-error/30 bg-error-container/40 p-4 text-body-md text-on-error-container">
          <span className="material-symbols-outlined mt-0.5 text-error">error</span>
          <div>
            <p className="font-semibold">Submission failed</p>
            <p>{error}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-label-md text-on-surface">
            Full Name <span className="text-error">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            required
            className="rounded-lg border border-outline-variant/50 bg-surface-subtle px-4 py-3 text-body-md transition-all focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="text-label-md text-on-surface">
            Company Name <span className="text-error">*</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Tech Infrastructure Inc."
            required
            className="rounded-lg border border-outline-variant/50 bg-surface-subtle px-4 py-3 text-body-md transition-all focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="work-email" className="text-label-md text-on-surface">
            Work Email <span className="text-error">*</span>
          </label>
          <input
            id="work-email"
            name="work-email"
            type="email"
            placeholder="john@company.com"
            required
            className="rounded-lg border border-outline-variant/50 bg-surface-subtle px-4 py-3 text-body-md transition-all focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-label-md text-on-surface">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+84 900 000 000"
            className="rounded-lg border border-outline-variant/50 bg-surface-subtle px-4 py-3 text-body-md transition-all focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="project-type" className="text-label-md text-on-surface">
          Project Type
        </label>
        <select
          id="project-type"
          name="project-type"
          className="cursor-pointer appearance-none rounded-lg border border-outline-variant/50 bg-surface-subtle px-4 py-3 text-body-md transition-all focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
          defaultValue=""
        >
          <option value="" disabled>
            Select equipment or facility type
          </option>
          <option value="data-center">Data Center / Server Room</option>
          <option value="industrial">Industrial Manufacturing</option>
          <option value="medical">Medical / Healthcare Facility</option>
          <option value="commercial">Commercial Building</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-label-md text-on-surface">
          Project Requirements &amp; Specifications <span className="text-error">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="Please describe capacity requirements, timeline, or specific models of interest..."
          className="resize-y rounded-lg border border-outline-variant/50 bg-surface-subtle px-4 py-3 text-body-md transition-all focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
        />
      </div>
      <div className="flex items-center justify-between pt-4">
        <p className="max-w-xs text-caption text-on-surface-variant">
          By submitting this form, you agree to our privacy policy regarding data handling for B2B
          inquiries.
        </p>
        <button
          type="submit"
          disabled={state === "submitting"}
          className="flex items-center gap-2 rounded-lg bg-primary-container px-8 py-3 text-label-md text-on-primary shadow-sm transition-colors duration-300 hover:bg-secondary hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === "submitting" ? "Submitting..." : "Submit Inquiry"}
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
      </div>
    </form>
  );
}