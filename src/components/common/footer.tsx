import { SITE_CONFIG } from "@/lib/constants";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-1.5 px-4">
        <span>© 2026 {SITE_CONFIG.name}. Built with</span>
        <Heart className="h-4 w-4 text-red-500 fill-red-500 inline" />
        <span>Next.js & Tailwind CSS</span>
      </div>
    </footer>
  );
}
