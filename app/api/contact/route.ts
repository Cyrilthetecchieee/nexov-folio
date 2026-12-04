import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

interface ContactPayload {
  fullName?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  description?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const fullName = (body.fullName ?? "").trim();
    const email = (body.email ?? "").trim();
    const company = (body.company ?? "").trim();
    const service = (body.service ?? "").trim();
    const budget = (body.budget ?? "").trim();
    const description = (body.description ?? "").trim();

    if (!fullName || !email || !service || !budget || !description) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const inquiry = {
      id: `inq_${Date.now()}`,
      receivedAt: new Date().toISOString(),
      fullName,
      email,
      company,
      service,
      budget,
      description,
    };

    // Persist inquiries locally in data/inquiries.json so submissions are genuinely stored
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "inquiries.json");
    await fs.mkdir(dataDir, { recursive: true });

    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }

    existing.push(inquiry);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");

    return NextResponse.json(
      {
        ok: true,
        id: inquiry.id,
        message: "Thank you! Your project inquiry has been recorded. Our team will reach out shortly.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
