import Link from "next/link";

import { publicRoutes } from "@/constants/routes";

const footerLinks = [
  { href: publicRoutes.opportunities, label: "فرصت‌ها" },
  { href: publicRoutes.companies, label: "شرکت‌ها" },
  { href: publicRoutes.about, label: "درباره ما" },
  { href: publicRoutes.contact, label: "تماس" },
  { href: publicRoutes.privacy, label: "حریم خصوصی" },
  { href: publicRoutes.terms, label: "شرایط استفاده" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-surface-alt">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <p className="text-lg font-black text-navy">InternMatch</p>
          <p className="max-w-sm text-sm leading-7 text-muted-foreground">
            پلتفرم کاریابی، کارآموزی و تطبیق هوشمند میان کارجویان و کارفرمایان.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3" aria-label="پاورقی">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted-foreground">© InternMatch</p>
      </div>
    </footer>
  );
}
