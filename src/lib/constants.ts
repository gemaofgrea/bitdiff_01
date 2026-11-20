export const SITE_CONFIG = {
  name: "Next.js App",
  description: "Next.js starter with Tailwind CSS and Lucide Icons",
  links: {
    github: "https://github.com",
    docs: "https://nextjs.org/docs",
  },
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Features", href: "#features" },
] as const;

