import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { InquiryFormCard } from "@/components/InquiryFormCard";
import { SubjectIcon } from "@/components/SubjectIcon";
import { highlights, subjectsList, subjectIcons } from "@/lib/subjects";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* Hero — bold cover */}
        <section className="hero-gradient relative overflow-hidden border-b-4 border-brand-burgundy">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(243,166,75,0.4),transparent_50%)]" />
          <div className="relative mx-auto max-w-7xl px-5 py-16 md:py-24 lg:py-28">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-brand-burgundy">
              Private · Virtual · 24/7
            </p>
            <h1 className="mt-4 text-balance font-black uppercase leading-[0.95] text-brand-burgundy">
              <span className="block text-5xl md:text-7xl lg:text-8xl">
                Learn with
              </span>
              <span className="mt-1 block text-6xl text-brand-orange md:text-8xl lg:text-9xl">
                Lakhisha
              </span>
            </h1>
            <p className="mt-8 max-w-3xl text-xl font-bold leading-snug text-brand-burgundy md:text-2xl lg:text-3xl">
              <span className="bg-brand-burgundy px-2 py-0.5 text-brand-cream">
                PRIVATE ONE-ON-ONE COACHING
              </span>{" "}
              — from a tutor who knows advanced math, science, test prep, and so
              much more. Real strategies. Real results. Built around{" "}
              <span className="underline decoration-brand-orange decoration-4 underline-offset-4">
                your
              </span>{" "}
              student.
            </p>
            <p className="mt-5 max-w-2xl text-lg font-bold text-brand-burgundy/90">
              Available <strong className="text-brand-burgundy">24 hours a day, 7 days a week.</strong>{" "}
              Virtual sessions. Flexible hours. Zero pressure to commit.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#demo"
                className="rounded-lg bg-brand-burgundy px-8 py-4 text-sm font-black uppercase tracking-wide text-white shadow-bold transition hover:bg-brand-burgundy-dark"
              >
                Free 30-min demo →
              </a>
              <a
                href="#forms"
                className="rounded-lg border-4 border-brand-burgundy bg-white px-8 py-4 text-sm font-black uppercase tracking-wide text-brand-burgundy transition hover:bg-brand-cream"
              >
                Choose your path
              </a>
            </div>
          </div>
        </section>

        {/* Stats bar — tutor.com style */}
        <section className="border-b-4 border-brand-burgundy bg-brand-burgundy py-8 text-white">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-3">
            {[
              { stat: "VIRTUAL", sub: "Learn from anywhere" },
              { stat: "24/7", sub: "Flexible scheduling" },
              { stat: "1-ON-1", sub: "Fully personalized" },
            ].map((item, i) => (
              <div
                key={item.stat}
                className={`text-center ${i < 2 ? "sm:border-r sm:border-brand-orange/40" : ""}`}
              >
                <p className="text-3xl font-black tracking-tight text-brand-orange md:text-4xl">
                  {item.stat}
                </p>
                <p className="mt-1 text-sm font-bold uppercase tracking-wider text-brand-cyan">
                  {item.sub}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FREE DEMO — top priority */}
        <section id="demo" className="bg-brand-cyan py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mb-8 text-center">
              <span className="inline-block rounded-full bg-brand-orange px-4 py-1 text-xs font-black uppercase tracking-widest text-white">
                Start here
              </span>
              <h2 className="mt-4 text-4xl font-black uppercase text-brand-burgundy md:text-5xl lg:text-6xl">
                Free 30-Minute Demo Class
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg font-bold text-brand-burgundy">
                Try before you commit. Meet Lakhisha, set goals, and work through a
                real problem — <strong>completely free.</strong> Fill out the form
                and we&apos;ll reach out to you.
              </p>
            </div>

            <div className="mx-auto max-w-lg lg:max-w-xl">
              <InquiryFormCard
                type="demo"
                accent="burgundy"
                title="No commitment"
                headline="Book Your Free Demo Now"
                description="Zero risk. Maximum clarity. See if we're the right fit in one powerful half-hour session."
              />
            </div>
          </div>
        </section>

        {/* Three forms side by side */}
        <section id="forms" className="border-y-4 border-brand-burgundy bg-brand-cream py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mb-10 text-center">
              <h2 className="text-4xl font-black uppercase text-brand-burgundy md:text-5xl">
                Ready to Level Up?
              </h2>
              <p className="mt-3 text-lg font-bold text-brand-burgundy/90">
                <strong className="text-brand-orange">FILL OUT THE FORMS</strong> — we
                will reach out with next steps and details.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3 lg:items-stretch">
              <InquiryFormCard
                type="sat-act"
                id="sat-act"
                accent="orange"
                title="Test prep"
                headline="SAT + ACT"
                description="Crush the exam with help from a tutor who scored 35+ on the ACT and 1500+ on the SAT. Proven strategies, real score gains — fill out the form and let's build your plan."
              />
              <InquiryFormCard
                type="subject"
                id="subject"
                accent="burgundy"
                title="Academic tutoring"
                headline="Subject-Specific"
                description="Master any class with a 4.0 GPA tutor. From Calculus 3 to AP Physics — step-by-step, patient, and built for YOUR pace. Fill out the form to get started."
              />
              <InquiryFormCard
                type="essay"
                id="essay"
                accent="orange"
                title="College apps"
                headline="Essay & Writing Help"
                description="FILL OUT THE FORM for college essay advice & writing help. Your draft read by students admitted into UT-Austin who know what winning essays look like."
              />
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <h2 className="text-center text-3xl font-black uppercase text-brand-burgundy md:text-4xl">
              Why Students Choose Lakhisha
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border-4 border-brand-burgundy bg-brand-cyan/40 p-5 text-center"
                >
                  <p className="text-sm font-black uppercase leading-snug text-brand-burgundy">
                    {item}
                  </p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-10 max-w-3xl text-center text-lg font-bold text-brand-burgundy">
              <strong className="text-brand-orange">Fill out the forms</strong> — we
              will reach out to you.
            </p>
          </div>
        </section>

        {/* Subjects offered — list */}
        <section id="subjects" className="border-t-4 border-brand-orange bg-brand-burgundy py-14 text-white md:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <h2 className="text-center text-4xl font-black uppercase md:text-5xl">
              <span className="text-brand-orange">Subjects</span> Offered
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center font-bold text-brand-cyan">
              From test prep to homework help — comprehensive support across every
              subject below.
            </p>

            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {subjectsList.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border-4 border-brand-orange bg-brand-burgundy-dark p-6"
                >
                  <h3 className="text-lg font-black uppercase text-brand-orange">
                    {group.category}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 font-semibold text-brand-cream"
                      >
                        <span className="h-2 w-2 shrink-0 rounded-full bg-brand-orange" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subject icons — bottom */}
        <section id="icons" className="bg-brand-cream py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <h2 className="text-center text-3xl font-black uppercase text-brand-burgundy md:text-4xl">
              Explore by Subject
            </h2>
            <p className="mt-2 text-center font-bold text-brand-burgundy/80">
              Tap a path — then fill out the matching form above.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
              {subjectIcons.map((item) => (
                <a
                  key={item.id}
                  href="#forms"
                  className="group flex flex-col items-center rounded-2xl border-4 border-brand-burgundy bg-white p-6 text-center shadow-card transition hover:-translate-y-1 hover:shadow-bold"
                >
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.color} shadow-bold transition group-hover:scale-110`}
                  >
                    <SubjectIcon id={item.id} />
                  </div>
                  <p className="mt-4 text-sm font-black uppercase text-brand-burgundy">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs font-bold text-brand-burgundy/70">
                    {item.sub}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
