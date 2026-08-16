export const siteConfig = {
  name: "UPS Solutions Vietnam",
  shortName: "UPS Solutions",
  description:
    "Reliable UPS systems, precision cooling, and data center infrastructure for Vietnam. International standards with local engineering support.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ups-solutions-vietnam.vercel.app",
  locale: "en",
  contact: {
    email: "projects@ups-solutions.vn",
    whatsapp: "+84 90 123 4567",
    phone: "+84 28 3812 3456",
    address: "Building A, Tech Park Road, Nanshan District, Shenzhen, China",
    hours: "Monday - Friday: 9:00 AM - 6:00 PM (GMT+8)",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];
