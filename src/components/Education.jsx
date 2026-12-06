import { Building2, CalendarDays } from "lucide-react";
import { education } from "../data/education";
import Reveal, { SectionHead } from "./Reveal";
export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 sm:px-10 py-14">
      <SectionHead
        n="04"
        label="Education"
        title="The foundation behind"
        accent="my work."
        note="My computer applications education, from undergraduate fundamentals to postgraduate study."
      />
      <div className="relative grid gap-6 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.short} delay={i * 0.12}>
            <div className="h-full overflow-hidden rounded-2xl border border-line/10 bg-card p-6 transition hover:-translate-y-1 hover:border-brand/50">
              <div className="flex justify-between font-mono text-xs uppercase tracking-widest text-brand">
                <span>{e.level}</span>
                <span className="text-muted">0{i + 1}</span>
              </div>
              <span className="mt-6 grid h-12 w-14 place-items-center rounded-xl bg-brand/10 text-lg font-bold text-brand">
                {e.short}
              </span>
              <h3 className="mt-4 text-xl font-medium">{e.degree}</h3>
              <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
                <span className="flex items-center gap-2">
                  <Building2 size={16} />
                  {e.institution}
                </span>
                <span className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  {e.years}
                </span>
              </p>
              <p className="mt-4 text-muted">{e.details}</p>
              <p className="mb-3 mt-6 border-t border-line/10 pt-5 font-mono text-[11px] uppercase tracking-widest text-muted">
                Study focus
              </p>
              <div className="flex flex-wrap gap-2">
                {e.focus.map((f) => (
                  <span key={f} className="chip">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
