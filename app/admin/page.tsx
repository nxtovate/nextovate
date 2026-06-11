import Link from "next/link";
import { promises as fs } from "fs";
import path from "path";
import { ArrowLeft, Mail, Phone, UserRound } from "lucide-react";
import { Badge, Card } from "@/components/ui";

type Lead = { id: string; name: string; phone: string; email: string; budget?: string; message: string; createdAt: string; status: string; sheetSynced?: boolean; sheetError?: string };
async function getLeads(): Promise<Lead[]> {
  try { return JSON.parse(await fs.readFile(path.join(process.cwd(), "data", "leads.json"), "utf8")); } catch { return []; }
}

export default async function AdminPage() {
  const leads = await getLeads();
  return (
    <main className="min-h-screen bg-aurora px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 rounded-full bg-panel px-4 py-2 text-sm font-medium text-ink shadow-soft"><ArrowLeft className="h-4 w-4" /> Back to portfolio</Link>
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div><Badge>Lead dashboard</Badge><h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-6xl">Client enquiries</h1><p className="mt-3 text-soft">Leads submitted through the portfolio contact form.</p></div>
          <Card className="rounded-3xl p-5"><div className="text-3xl font-semibold text-ink">{leads.length}</div><div className="text-sm text-soft">Total leads</div></Card>
        </div>
        <div className="grid gap-4">
          {leads.length === 0 && <Card><p className="text-soft">No leads yet. Submit the contact form once to test this dashboard.</p></Card>}
          {leads.map((lead) => (
            <Card key={lead.id} className="p-5">
              <div className="flex flex-col justify-between gap-4 lg:flex-row">
                <div className="min-w-0"><div className="flex flex-wrap items-center gap-3"><h2 className="text-xl font-semibold text-ink">{lead.name}</h2><span className="rounded-full bg-accent2/10 px-3 py-1 text-xs font-medium text-accent2">{lead.status}</span><span className={`rounded-full px-3 py-1 text-xs font-medium ${lead.sheetSynced ? "bg-accent2/10 text-accent2" : "bg-warm/15 text-ink"}`}>{lead.sheetSynced ? "Sheet synced" : "Local only"}</span><span className="text-xs text-soft">{new Date(lead.createdAt).toLocaleString()}</span></div><p className="mt-3 max-w-3xl text-sm leading-7 text-soft">{lead.message}</p>{lead.sheetError && <p className="mt-2 max-w-3xl text-xs text-soft">Sheet note: {lead.sheetError}</p>}</div>
                <div className="grid gap-2 text-sm text-soft sm:min-w-72"><p className="flex items-center gap-2"><Phone className="h-4 w-4 text-accent" /> {lead.phone}</p><p className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent" /> {lead.email}</p><p className="flex items-center gap-2"><UserRound className="h-4 w-4 text-accent" /> {lead.budget || "Budget not selected"}</p></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
