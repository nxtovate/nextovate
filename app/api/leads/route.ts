// import { NextResponse } from "next/server";
// import { promises as fs } from "fs";
// import path from "path";

// const file = path.join(process.cwd(), "data", "leads.json");

// type Lead = {
//   id: string;
//   name: string;
//   phone: string;
//   email: string;
//   budget?: string;
//   message: string;
//   createdAt: string;
//   status: string;
//   sheetSynced?: boolean;
//   sheetError?: string;
// };

// async function readLeads(): Promise<Lead[]> {
//   try {
//     return JSON.parse(await fs.readFile(file, "utf8"));
//   } catch {
//     return [];
//   }
// }

// async function writeLeads(leads: Lead[]) {
//   await fs.mkdir(path.dirname(file), { recursive: true });
//   await fs.writeFile(file, JSON.stringify(leads, null, 2));
// }

// async function syncLeadToGoogleSheet(lead: Lead): Promise<{ synced: boolean; error?: string }> {
//   const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

//   // If env is not configured, keep local lead saving working.
//   if (!webhookUrl) {
//     return { synced: false, error: "GOOGLE_SHEETS_WEBHOOK_URL is not configured" };
//   }

//   try {
//     const controller = new AbortController();
//     const timeout = setTimeout(() => controller.abort(), 8000);

//     const response = await fetch(webhookUrl, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         id: lead.id,
//         name: lead.name,
//         phone: lead.phone,
//         email: lead.email,
//         budget: lead.budget || "",
//         message: lead.message,
//         status: lead.status,
//         createdAt: lead.createdAt,
//         source: "Portfolio Website"
//       }),
//       signal: controller.signal
//     });

//     clearTimeout(timeout);

//     if (!response.ok) {
//       const text = await response.text().catch(() => "");
//       return { synced: false, error: `Google Sheets webhook failed: ${response.status} ${text}`.slice(0, 240) };
//     }

//     return { synced: true };
//   } catch (error) {
//     return {
//       synced: false,
//       error: error instanceof Error ? error.message.slice(0, 240) : "Unknown Google Sheets sync error"
//     };
//   }
// }

// export async function GET() {
//   const leads = await readLeads();
//   return NextResponse.json({ leads });
// }

// export async function POST(req: Request) {
//   const body = await req.json();

//   if (!body.name || !body.phone || !body.email || !body.message) {
//     return NextResponse.json({ error: "Missing fields" }, { status: 400 });
//   }

//   const lead: Lead = {
//     id: crypto.randomUUID(),
//     name: String(body.name).slice(0, 120),
//     phone: String(body.phone).slice(0, 80),
//     email: String(body.email).slice(0, 120),
//     budget: String(body.budget || "").slice(0, 80),
//     message: String(body.message).slice(0, 1200),
//     createdAt: new Date().toISOString(),
//     status: "New"
//   };

//   const sheetResult = await syncLeadToGoogleSheet(lead);
//   lead.sheetSynced = sheetResult.synced;
//   if (sheetResult.error) lead.sheetError = sheetResult.error;

//   const leads = await readLeads();
//   leads.unshift(lead);
//   await writeLeads(leads);

//   return NextResponse.json({ ok: true, lead, sheetSynced: lead.sheetSynced });
// }


import { NextResponse } from "next/server";

type Lead = {
  id: string;
  name: string;
  phone: string;
  email: string;
  budget?: string;
  message: string;
  createdAt: string;
  status: string;
  sheetSynced?: boolean;
  sheetError?: string;
};

async function syncLeadToGoogleSheet(
  lead: Lead
): Promise<{ synced: boolean; error?: string }> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  if (!webhookUrl) {
    return {
      synced: false,
      error: "GOOGLE_SHEETS_WEBHOOK_URL is not configured",
    };
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: lead.id,
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        budget: lead.budget || "",
        message: lead.message,
        status: lead.status,
        createdAt: lead.createdAt,
        source: "Portfolio Website",
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      const text = await response.text().catch(() => "");

      return {
        synced: false,
        error: `Google Sheets webhook failed: ${response.status} ${text}`.slice(
          0,
          240
        ),
      };
    }

    return { synced: true };
  } catch (error) {
    return {
      synced: false,
      error:
        error instanceof Error
          ? error.message.slice(0, 240)
          : "Unknown Google Sheets sync error",
    };
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Lead API is running",
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (
      !body.name ||
      !body.phone ||
      !body.email ||
      !body.message
    ) {
      return NextResponse.json(
        {
          error: "Missing required fields",
        },
        {
          status: 400,
        }
      );
    }

    const lead: Lead = {
      id: crypto.randomUUID(),
      name: String(body.name).slice(0, 120),
      phone: String(body.phone).slice(0, 80),
      email: String(body.email).slice(0, 120),
      budget: String(body.budget || "").slice(0, 80),
      message: String(body.message).slice(0, 1200),
      createdAt: new Date().toISOString(),
      status: "New",
    };

    const sheetResult = await syncLeadToGoogleSheet(lead);

    lead.sheetSynced = sheetResult.synced;

    if (sheetResult.error) {
      lead.sheetError = sheetResult.error;
    }

    return NextResponse.json({
      ok: true,
      lead,
      sheetSynced: lead.sheetSynced,
    });
  } catch (error) {
    console.error("Lead API Error:", error);

    return NextResponse.json(
      {
        ok: false,
        error: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}