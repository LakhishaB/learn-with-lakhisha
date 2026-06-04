"use client";

import { useState, FormEvent } from "react";
import { FORM_ERROR_FALLBACK } from "@/lib/contact";

export type InquiryType = "demo" | "sat-act" | "subject" | "essay";

interface InquiryFormCardProps {
  type: InquiryType;
  id?: string;
  title: string;
  headline: string;
  description: string;
  accent?: "orange" | "burgundy" | "cyan";
  compact?: boolean;
}

const typeLabels: Record<InquiryType, string> = {
  demo: "Free Demo Request",
  "sat-act": "SAT + ACT Inquiry",
  subject: "Subject-Specific Inquiry",
  essay: "College Essay Inquiry",
};

export function InquiryFormCard({
  type,
  id,
  title,
  headline,
  description,
  accent = "orange",
  compact = false,
}: InquiryFormCardProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const accentBorder =
    accent === "burgundy"
      ? "border-brand-burgundy"
      : accent === "cyan"
        ? "border-brand-cyan"
        : "border-brand-orange";

  const accentBtn =
    accent === "burgundy"
      ? "bg-brand-burgundy hover:bg-brand-burgundy-dark"
      : accent === "cyan"
        ? "bg-brand-burgundy hover:bg-brand-burgundy-dark"
        : "bg-brand-orange hover:brightness-110";

  const headerBg =
    accent === "burgundy"
      ? "bg-brand-burgundy"
      : accent === "cyan"
        ? "bg-brand-cyan text-brand-burgundy"
        : "bg-brand-orange";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      type,
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      studentGrade: String(data.get("studentGrade") ?? ""),
      subjects: String(data.get("subjects") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMessage(json.error ?? "Something went wrong.");
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setErrorMessage(FORM_ERROR_FALLBACK);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        id={id}
        className={`flex h-full flex-col rounded-2xl border-4 ${accentBorder} bg-white p-6 text-center shadow-card`}
      >
        <p className="text-4xl">✓</p>
        <h3 className="mt-3 text-lg font-black uppercase text-brand-burgundy">
          You&apos;re in!
        </h3>
        <p className="mt-2 text-sm font-semibold text-brand-burgundy/80">
          Lakhisha will contact you soon.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm font-bold text-brand-orange underline-offset-2 hover:underline"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <div
      id={id}
      className={`flex h-full flex-col overflow-hidden rounded-2xl border-4 ${accentBorder} bg-white shadow-bold`}
    >
      <div className={`px-5 py-4 ${headerBg} ${accent === "cyan" ? "" : "text-white"}`}>
        <p className="text-xs font-black uppercase tracking-widest opacity-90">
          {title}
        </p>
        <h3 className="mt-1 text-xl font-black uppercase leading-tight md:text-2xl">
          {headline}
        </h3>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-4 text-sm font-bold leading-snug text-brand-burgundy">
          {description}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col space-y-3" noValidate>
          <input
            id={`${type}-name`}
            name="name"
            required
            autoComplete="name"
            placeholder="Your name *"
            className="w-full rounded-lg border-2 border-brand-burgundy/20 bg-brand-cream/50 px-3 py-2.5 text-sm font-semibold text-brand-burgundy placeholder:font-medium placeholder:text-brand-burgundy/50 focus:border-brand-orange focus:outline-none"
          />
          <input
            id={`${type}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Email *"
            className="w-full rounded-lg border-2 border-brand-burgundy/20 bg-brand-cream/50 px-3 py-2.5 text-sm font-semibold text-brand-burgundy placeholder:font-medium placeholder:text-brand-burgundy/50 focus:border-brand-orange focus:outline-none"
          />
          {!compact && (
            <input
              id={`${type}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="Phone (optional)"
              className="w-full rounded-lg border-2 border-brand-burgundy/20 bg-brand-cream/50 px-3 py-2.5 text-sm font-semibold text-brand-burgundy placeholder:font-medium placeholder:text-brand-burgundy/50 focus:border-brand-orange focus:outline-none"
            />
          )}
          <input
            id={`${type}-grade`}
            name="studentGrade"
            placeholder={
              type === "essay"
                ? "Grade / application year"
                : "Student grade / year"
            }
            className="w-full rounded-lg border-2 border-brand-burgundy/20 bg-brand-cream/50 px-3 py-2.5 text-sm font-semibold text-brand-burgundy placeholder:font-medium placeholder:text-brand-burgundy/50 focus:border-brand-orange focus:outline-none"
          />
          <input
            id={`${type}-subjects`}
            name="subjects"
            placeholder={
              type === "sat-act"
                ? "Target SAT/ACT score, test date…"
                : type === "essay"
                  ? "Essay type, schools, deadlines…"
                  : "Subject(s) — Calc, Physics, etc."
            }
            className="w-full rounded-lg border-2 border-brand-burgundy/20 bg-brand-cream/50 px-3 py-2.5 text-sm font-semibold text-brand-burgundy placeholder:font-medium placeholder:text-brand-burgundy/50 focus:border-brand-orange focus:outline-none"
          />
          <textarea
            id={`${type}-message`}
            name="message"
            required
            rows={compact ? 2 : 3}
            placeholder="Tell us your goals *"
            className="w-full resize-none rounded-lg border-2 border-brand-burgundy/20 bg-brand-cream/50 px-3 py-2.5 text-sm font-semibold text-brand-burgundy placeholder:font-medium placeholder:text-brand-burgundy/50 focus:border-brand-orange focus:outline-none"
          />

          {status === "error" && (
            <p className="text-xs font-bold text-red-600" role="alert">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className={`mt-auto w-full rounded-lg py-3 text-sm font-black uppercase tracking-wide text-white transition disabled:opacity-60 ${accentBtn}`}
          >
            {status === "loading" ? "Sending…" : `Submit — ${typeLabels[type]}`}
          </button>
        </form>
      </div>
    </div>
  );
}
