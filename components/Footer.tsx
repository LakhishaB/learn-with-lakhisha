import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_TEL_HREF,
  FORMS_REACH_OUT,
  MORE_INFO_CONTACT,
} from "@/lib/contact";

export function Footer() {
  return (
    <footer className="border-t-4 border-brand-orange bg-brand-burgundy text-white">
      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-2xl font-black uppercase tracking-tight">
              Learn with <span className="text-brand-orange">Lakhisha</span>
            </p>
            <p className="mt-2 max-w-md font-semibold text-brand-cyan">
              {FORMS_REACH_OUT}
            </p>
            <p className="mt-1 text-sm font-bold uppercase tracking-wider text-brand-cream">
              Virtual · 24/7 · Flexible hours
            </p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm font-bold text-brand-cream">
              {MORE_INFO_CONTACT}
            </p>
            <a
              href={CONTACT_TEL_HREF}
              className="mt-2 inline-block text-3xl font-black text-brand-orange transition hover:brightness-110 md:text-4xl"
            >
              {CONTACT_PHONE_DISPLAY}
            </a>
          </div>
        </div>
        <p className="mt-10 border-t border-white/20 pt-6 text-center text-sm font-medium text-brand-cyan/80">
          © {new Date().getFullYear()} Learn with Lakhisha. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
