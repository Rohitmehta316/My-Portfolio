import { Download } from "lucide-react";
import { personal as p } from "../data/personal";
import Reveal, { SectionHead } from "./Reveal";
export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 sm:px-10 py-14">
      <SectionHead
        n="01"
        label="A little about me"
        title="Building with"
        accent="purpose."
        note="A developer mindset, with a human point of view."
      />
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="text-xl font-medium leading-snug">
            Good software should feel{" "}
            <span className="grad-text">simple to use</span> and be{" "}
            <span className="grad-text">thoughtful under the hood.</span>
          </p>
          <div className="mt-6 space-y-4 text-muted">
            {p.about.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["MCA", "BCA", "MERN Stack", "Software Development"].map((c) => (
              <span key={c} className="chip">
                {c}
              </span>
            ))}
          </div>
          <a href={p.resume} download className="btn btn-ghost mt-8">
            Download resume <Download size={16} />
          </a>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="rounded-2xl border border-line/10 bg-card p-6 shadow-xl">
            <div className="mb-4 flex justify-between border-b border-line/10 pb-4 font-mono text-xs uppercase tracking-widest">
              <span className="text-brand">How I approach a build</span>
              <span className="text-muted">My process</span>
            </div>
            {p.process.map(([t, d], i) => (
              <div
                key={t}
                className="flex gap-4 border-b border-line/10 py-5 last:border-0"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand/10 font-mono text-sm text-brand">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-medium">{t}</h3>
                  <p className="text-sm text-muted">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
