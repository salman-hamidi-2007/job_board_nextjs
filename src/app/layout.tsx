import type { Metadata } from "next";
import { Inter, Vazirmatn } from "next/font/google";
import type { ReactNode } from "react";

import { AppProviders } from "@/components/providers/app-providers";
import { DirectionProvider } from "@/components/ui/direction";
import { cn } from "@/lib/utils";

import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "InternMatch",
    template: "%s | InternMatch",
  },
  description: "پلتفرم کاریابی، کارآموزی و تطبیق هوشمند میان کارجویان، کارفرمایان و سازمان‌ها",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn(vazirmatn.variable, inter.variable, "h-full antialiased")}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <DirectionProvider dir="rtl">
          <AppProviders>{children}</AppProviders>
        </DirectionProvider>
      </body>
    </html>
  );
}
