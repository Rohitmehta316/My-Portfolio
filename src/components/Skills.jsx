import { motion } from "framer-motion";
import { skills } from "../data/skills";
import Reveal, { SectionHead } from "./Reveal";
export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 sm:px-10 py-14">
      <SectionHead
        n="02"
        label="The toolkit"
        title="Fluent in the"
        accent="MERN stack."
        note="The right tool for the right layer — and the curiosity to keep learning."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.07}>
            <motion.div
              whileHover={{ y: -6 }}
              className="group relative h-full overflow-hidden rounded-2xl border border-line/10 bg-card p-5 transition hover:border-brand/50 hover:shadow-xl hover:shadow-violet-500/10"
            >
              <div
                className={`absolute inset-x-6 top-0 h-0.5 bg-gradient-to-r ${s.accent}`}
              />
              <span className="absolute right-6 top-6 font-mono text-xs text-muted">
                0{i + 1}
              </span>
              <h3 className="mt-6 text-xl font-medium">{s.title}</h3>
              <p className="mb-5 text-sm text-muted">{s.sub}</p>
              <div className="flex flex-wrap gap-2">
                {s.items.map((t) => (
                  <span
                    key={t}
                    className="chip transition group-hover:border-brand/30"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
