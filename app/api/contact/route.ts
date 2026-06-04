import { NextResponse } from "next/server";
import {
  FORM_ERROR_FALLBACK,
  SHEETS_NOT_CONFIGURED,
} from "@/lib/contact";

type InquiryType = "demo" | "sat-act" | "subject" | "essay" | "tutoring";

interface ContactBody {
  type: InquiryType;
  name: string;
  email: string;
  phone?: string;
  studentGrade?: string;
  subjects?: string;
  message: string;
}

const typeLabels: Record<InquiryType, string> = {
  demo: "Free 30-Min Demo",
  "sat-act": "SAT + ACT",
  subject: "Subject-Specific (4.0)",
  essay: "College Essay",
  tutoring: "General Tutoring",
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody;

    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim();
    if (!webhookUrl) {
      console.error("GOOGLE_SHEET_WEBHOOK_URL is not set");
      return NextResponse.json({ error: SHEETS_NOT_CONFIGURED }, { status: 503 });
    }

    const inquiryType = body.type ?? "tutoring";
    const payload = {
      secret: process.env.GOOGLE_SHEET_SECRET?.trim() ?? "",
      timestamp: new Date().toISOString(),
      type: typeLabels[inquiryType] ?? inquiryType,
      name: body.name.trim(),
      email: body.email.trim(),
      phone: body.phone?.trim() ?? "",
      studentGrade: body.studentGrade?.trim() ?? "",
      subjects: body.subjects?.trim() ?? "",
      message: body.message.trim(),
    };

    const sheetRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });

    const text = await sheetRes.text();
    let result: { success?: boolean; error?: string } = {};
    try {
      result = JSON.parse(text) as { success?: boolean; error?: string };
    } catch {
      // Apps Script may return non-JSON on misconfiguration
      if (!sheetRes.ok) {
        console.error("Google Sheet webhook failed:", sheetRes.status, text);
        return NextResponse.json({ error: FORM_ERROR_FALLBACK }, { status: 500 });
      }
    }

    if (!sheetRes.ok || result.error) {
      console.error("Google Sheet error:", result.error ?? text);
      return NextResponse.json({ error: FORM_ERROR_FALLBACK }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
