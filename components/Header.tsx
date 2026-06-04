"use client";

import { useState } from "react";

const links = [
  { href: "#demo", label: "Free Demo" },
  { href: "#forms", label: "Get Started" },
  { href: "#subjects", label: "Subjects" },
  { href: "#icons", label: "Explore" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-brand-burgundy bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a
          href="#"
          className="text-xl font-black uppercase tracking-tight text-brand-burgundy md:text-2xl"
        >
          Learn with{" "}
          <span className="text-brand-orange">Lakhisha</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-bold uppercase tracking-wide text-brand-burgundy transition hover:text-brand-orange"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#demo"
            className="rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-black uppercase text-white shadow-bold transition hover:brightness-110"
          >
            Book free demo
          </a>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-brand-burgundy lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            {open ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t-2 border-brand-burgundy/10 px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 font-bold uppercase text-brand-burgundy"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#demo"
              className="mt-2 rounded-lg bg-brand-orange py-3 text-center font-black uppercase text-white"
              onClick={() => setOpen(false)}
            >
              Book free demo
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
