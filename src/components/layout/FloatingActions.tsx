import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function FloatingActions() {
  return (
    <div className="fixed bottom-base right-margin-mobile z-50 flex flex-col gap-stack-md">
      <Link
        href="/contact"
        className="group relative flex items-center justify-center rounded-full bg-secondary p-4 text-on-secondary shadow-lg transition-transform duration-300 hover:scale-110 active:scale-90"
        aria-label="Request a Quote"
      >
        <span className="material-symbols-outlined filled">request_quote</span>
        <span className="pointer-events-none absolute right-full mr-4 whitespace-nowrap rounded bg-industrial-dark px-3 py-1.5 text-caption text-on-primary opacity-0 transition-opacity group-hover:opacity-100">
          Yêu cầu báo giá
        </span>
      </Link>
      <a
        href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center rounded-full bg-secondary p-4 text-on-secondary shadow-lg transition-transform duration-300 hover:scale-110 active:scale-90"
        aria-label="WhatsApp Chat"
      >
        <span className="material-symbols-outlined filled">chat</span>
        <span className="pointer-events-none absolute right-full mr-4 whitespace-nowrap rounded bg-industrial-dark px-3 py-1.5 text-caption text-on-primary opacity-0 transition-opacity group-hover:opacity-100">
          WhatsApp Chat
        </span>
      </a>
    </div>
  );
}
