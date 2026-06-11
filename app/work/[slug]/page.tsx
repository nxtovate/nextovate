import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { Badge, ButtonLink, Card } from "@/components/ui";
import { caseStudies, whatsappForPackage } from "@/lib/content";
import { CaseVisual } from "@/components/visuals";

export function generateStaticParams() { return caseStudies.map((p) => ({ slug: p.slug })); }

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = caseStudies.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <main className="min-h-screen bg-aurora px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Link href="/#work" className="mb-8 inline-flex items-center gap-2 rounded-full bg-panel px-4 py-2 text-sm font-medium text-ink shadow-soft"><ArrowLeft className="h-4 w-4" /> Back to work</Link>
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div><CaseVisual index={caseStudies.findIndex((p) => p.slug === slug)} /></div>
          <div><Badge>{project.type}</Badge><h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink sm:text-6xl">{project.title}</h1><p className="mt-5 text-xl leading-9 text-soft">{project.desc}</p><div className="mt-6 inline-flex rounded-full bg-accent2/10 px-4 py-2 text-sm font-medium text-accent2">{project.metric}</div></div>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_.8fr]">
          <Card><h2 className="text-2xl font-semibold text-ink">Project story</h2><p className="mt-4 leading-8 text-soft">{project.story}</p><h3 className="mt-8 text-xl font-semibold text-ink">Key results</h3><ul className="mt-4 space-y-3">{project.bullets.map((b)=><li key={b} className="flex gap-3 text-soft"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-accent2" /> {b}</li>)}</ul></Card>
          <Card><h2 className="text-2xl font-semibold text-ink">Tech stack</h2><div className="mt-5 flex flex-wrap gap-2">{project.stack.map((t)=><span key={t} className="rounded-full border border-line bg-panel px-3 py-1 text-sm text-soft">{t}</span>)}</div><ButtonLink href={whatsappForPackage(project.title)} className="mt-8 w-full">Build something similar <MessageCircle className="ml-2 h-4 w-4" /></ButtonLink></Card>
        </div>
      </div>
    </main>
  );
}
