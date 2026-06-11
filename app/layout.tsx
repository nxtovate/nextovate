import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikhil Pandey — Creative Freelance Full Stack Developer",
  description: "Premium Next.js websites, SaaS dashboards, performance migrations and full-stack products by Nikhil Pandey.",
  openGraph: {
    title: "Nikhil Pandey — Creative Freelance Full Stack Developer",
    description: "Conversion-focused websites and web apps with Next.js, React, TypeScript and beautiful motion.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="noise antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
