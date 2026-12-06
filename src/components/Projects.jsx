import { motion } from "framer-motion";
import { ExternalLink, Github, Code2 } from "lucide-react";
import { projects } from "../data/projects";
import Reveal, { SectionHead } from "./Reveal";
function LinkBtn({ href, icon: I, label, primary }) {
  const cls = `btn ${primary ? "btn-ghost" : "btn-ghost"} !px-4 !py-2.5`;
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {label} <I size={15} />
    </a>
  ) : (
    <button disabled title="Link coming soon" className={cls}>
      {label} <I size={15} />
    </button>
  );
}
export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 sm:px-10 py-14">
      <SectionHead
        n="03"
        label="Selected work"
        title="Ideas into"
        accent="experiences."
        note="Four products and concepts, shaped with care."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.1}>
            <motion.article
              whileHover={{ y: -8 }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line/10 bg-card transition hover:border-brand/50 hover:shadow-2xl hover:shadow-violet-500/10"
            >
              <div
                className={`relative aspect-[2.15/1] overflow-hidden bg-gradient-to-br ${p.gradient}`}
              >
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="grid h-full place-items-center transition duration-500 group-hover:scale-105">
                    <div className="w-2/3 rounded-xl border border-line/15 bg-bg/70 p-4 backdrop-blur">
                      <div className="mb-3 flex gap-1.5">
                        <i className="h-2 w-2 rounded-full bg-red-400" />
                        <i className="h-2 w-2 rounded-full bg-amber-400" />
                        <i className="h-2 w-2 rounded-full bg-emerald-400" />
                      </div>
                      <div className="space-y-2">
                        <div className="h-2 w-3/4 rounded bg-brand/40" />
                        <div className="h-2 w-full rounded bg-line/10" />
                        <div className="h-2 w-2/3 rounded bg-line/10" />
                      </div>
                      <Code2 className="mx-auto mt-4 text-brand" size={22} />
                    </div>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex justify-between font-mono text-xs uppercase tracking-widest">
                  <span className="text-brand">{p.category}</span>
                  <span className="text-muted">0{p.id}</span>
                </div>
                <h3 className="mt-2 text-xl font-medium">{p.title}</h3>
                <p className="mt-2 text-muted">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-3 border-t border-line/10 pt-5 mt-6">
                  <LinkBtn
                    href={p.liveUrl}
                    icon={ExternalLink}
                    label="Live Demo"
                  />
                  <LinkBtn href={p.githubUrl} icon={Github} label="GitHub" />
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
