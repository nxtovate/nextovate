import Link from "next/link";
import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center rounded-full border border-line bg-panel/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-soft shadow-sm", className)}>{children}</span>;
}

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("glass rounded-dream p-6 shadow-soft transition duration-300", className)} {...props} />;
}

export function SectionTitle({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <Badge>{eyebrow}</Badge>
      <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-base leading-8 text-soft sm:text-lg">{children}</p>}
    </div>
  );
}

export function ButtonLink({ href, children, className, variant = "primary", ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; variant?: "primary" | "secondary" | "ghost" }) {
  const classes = {
    primary: "bg-ink text-canvas shadow-dream hover:-translate-y-1 hover:shadow-mint",
    secondary: "bg-panel text-ink ring-1 ring-line hover:-translate-y-1 hover:ring-accent/50",
    ghost: "bg-transparent text-soft hover:bg-panel/60 hover:text-ink"
  };
  return (
    <Link href={href} className={cn("inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition duration-300", classes[variant], className)} {...props}>
      {children}
    </Link>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn("w-full rounded-2xl border border-line bg-panel/70 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-soft/60 focus:border-accent focus:ring-4 focus:ring-accent/10", props.className)} />;
}
export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn("min-h-32 w-full rounded-2xl border border-line bg-panel/70 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-soft/60 focus:border-accent focus:ring-4 focus:ring-accent/10", props.className)} />;
}
