"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { ButtonLink, Input, Textarea } from "@/components/ui";
import { whatsappForPackage } from "@/lib/content";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    if (res.ok) { setStatus("success"); form.reset(); }
    else setStatus("error");
  }
  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <Input required name="name" placeholder="Your name" />
        <Input required name="phone" placeholder="Phone / WhatsApp" />
      </div>
      <Input required name="email" type="email" placeholder="Email address" />
      <select name="budget" className="w-full rounded-2xl border border-line bg-panel/70 px-4 py-3 text-sm text-ink outline-none focus:border-accent focus:ring-4 focus:ring-accent/10">
        <option>Budget range</option><option>₹15k–₹25k</option><option>₹35k–₹80k</option><option>₹80k+</option>
      </select>
      <Textarea required name="message" placeholder="Tell me about your project, deadline and goal..." />
      <button disabled={status === "loading"} className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-medium text-canvas shadow-dream transition hover:-translate-y-1 disabled:opacity-60">
        {status === "loading" ? "Sending..." : "Send project details"} <Send className="ml-2 h-4 w-4" />
      </button>
      {status === "success" && <p className="rounded-2xl bg-accent2/10 px-4 py-3 text-sm font-medium text-ink">Lead saved. Check `/admin` dashboard locally.</p>}
      {status === "error" && <p className="rounded-2xl bg-red-500/10 px-4 py-3 text-sm font-medium text-red-600">Something went wrong. Please use WhatsApp.</p>}
      <ButtonLink href={whatsappForPackage()} variant="secondary" className="w-full">Or send message on WhatsApp</ButtonLink>
    </form>
  );
}
