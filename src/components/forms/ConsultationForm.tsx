"use client";

import { useInquirySubmit } from "@/components/forms/useInquirySubmit";

export function ConsultationForm() {
  const { state, error, submit } = useInquirySubmit();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const success = await submit({
      fullName: data.get("fullName"),
      companyName: data.get("companyName"),
      email: data.get("email"),
      industry: data.get("industry"),
      message: data.get("requirements"),
      source: "solutions",
    });
    if (success) {
      form.reset();
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      {state === "success" && (
        <div className="flex items-start gap-3 rounded-lg border border-status-success/30 bg-status-success/10 p-4 text-body-md">
          <span className="material-symbols-outlined mt-0.5 text-status-success">
            check_circle
          </span>
          <div>
            <p className="font-semibold text-on-surface">Request received</p>
            <p className="text-on-surface-variant">
              Our engineering team will review your scope and follow up shortly.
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
          <label htmlFor="fullName" className="text-label-md text-primary">
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="Enter your full name"
            className="rounded border border-outline-variant bg-surface-bright p-3 text-body-md transition-all focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="companyName" className="text-label-md text-primary">
            Company Name
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            placeholder="Enter your company name"
            className="rounded border border-outline-variant bg-surface-bright p-3 text-body-md transition-all focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-label-md text-primary">
            Corporate Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="name@company.com"
            className="rounded border border-outline-variant bg-surface-bright p-3 text-body-md transition-all focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="industry" className="text-label-md text-primary">
            Industry Sector
          </label>
          <select
            id="industry"
            name="industry"
            className="rounded border border-outline-variant bg-surface-bright p-3 text-body-md transition-all focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
            defaultValue="Data Center"
          >
            <option>Data Center</option>
            <option>Industrial &amp; Manufacturing</option>
            <option>Telecommunications</option>
            <option>Healthcare / Medical</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="requirements" className="text-label-md text-primary">
          Technical Requirements / Scope
        </label>
        <textarea
          id="requirements"
          name="requirements"
          rows={4}
          required
          placeholder="Briefly describe your power load capacity needs, facility footprint, or current pain points..."
          className="rounded border border-outline-variant bg-surface-bright p-3 text-body-md transition-all focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
        />
      </div>
      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={state === "submitting"}
          className="flex items-center gap-2 rounded bg-primary-container px-8 py-3 text-label-md text-on-primary transition-colors duration-200 hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === "submitting" ? "Submitting..." : "Request Engineering Consultation"}
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </div>
    </form>
  );
}