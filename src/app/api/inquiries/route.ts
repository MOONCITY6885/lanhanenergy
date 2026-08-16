import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type InquiryPayload = {
  fullName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  industry?: string;
  message?: string;
  source?: string;
};

function readText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: NextRequest) {
  let payload: InquiryPayload;
  try {
    payload = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const fullName = readText(payload.fullName);
  const companyName = readText(payload.companyName);
  const email = readText(payload.email);
  const message = readText(payload.message);
  const phone = readText(payload.phone);
  const projectType = readText(payload.projectType);
  const industry = readText(payload.industry);
  const source = readText(payload.source) || "website";

  if (!fullName || !companyName || !email || !message) {
    return NextResponse.json(
      { error: "Full name, company name, email and message are required." },
      { status: 400 },
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  const client = getSupabaseServerClient();
  if (!client) {
    return NextResponse.json(
      { error: "Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and a service role or anon key." },
      { status: 500 },
    );
  }

  const { error } = await client.from("inquiries").insert({
    full_name: fullName,
    company_name: companyName,
    email,
    phone: phone || null,
    project_type: projectType || null,
    industry: industry || null,
    message,
    source,
  });

  if (error) {
    console.error("[inquiries] Supabase insert failed:", error.message);
    return NextResponse.json(
      { error: "Failed to submit your inquiry. Please try again later." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}