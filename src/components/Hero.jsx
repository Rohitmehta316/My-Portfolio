import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownRight,
  Github,
  Linkedin,
  Atom,
  Sparkles,
  Hexagon,
} from "lucide-react";
import { personal as p } from "../data/personal";
import { useTyped } from "../hooks";
export default function Hero() {
  const typed = useTyped(p.roles);
  const soc = [
    [Github, p.socials.github, "GitHub"],
    [Linkedin, p.socials.linkedin, "LinkedIn"],
  ].filter((s) => s[1]);
  return (
    <section id="home" className="relative overflow-hidden pt-[64px]">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="absolute -right-32 top-40 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-8 lg:min-h-[calc(100vh-64px)] lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow mb-4 flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            {p.badge}
            <span className="h-px w-14 bg-brand/50" />
          </p>
          <h1 className="text-4xl font-bold leading-[1] tracking-tighter sm:text-5xl lg:text-6xl">
            Software <span className="grad-text block">Developer.</span>
          </h1>
          <p className="mt-4 text-lg text-muted">
            I’m a <span className="font-semibold text-fg">{typed}</span>
            <span className="animate-blink text-brand">|</span>
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
            {p.intro}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowDownRight size={16} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me <ArrowUpRight size={16} />
            </a>
            <div className="flex gap-2">
              {soc.map(([I, href, l]) => (
                <a
                  key={l}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={l}
                  className="btn btn-ghost !p-3"
                >
                  <I size={18} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative animate-float lg:max-w-md lg:justify-self-end w-full"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-violet-500/30 to-blue-500/30 blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl border border-line/10 bg-card/80 shadow-2xl backdrop-blur">
            <div className="flex items-center gap-2 border-b border-line/10 px-4 py-3">
              <i className="h-3 w-3 rounded-full bg-red-400" />
              <i className="h-3 w-3 rounded-full bg-amber-400" />
              <i className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="mx-auto font-mono text-xs text-muted">
                portfolio / developer.jsx
              </span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-7 text-muted">
              <code>
                {`const developer = {
  craft: `}
                <b className="font-normal text-amber-400">'Full stack'</b>
                {`,
  stack: [`}
                <b className="font-normal text-cyan-400">React</b>
                {`, `}
                <b className="font-normal text-cyan-400">Node.js</b>
                {`],
  mindset: `}
                <b className="font-normal text-amber-400">'always curious'</b>
                {`,
  building: `}
                <b className="font-normal text-violet-400">true</b>
                {`
}`}
              </code>
            </pre>
            <div className="flex justify-end border-t border-line/10 px-4 py-2 font-mono text-[11px] text-muted">
              ● Ready to build
            </div>
          </div>
          <FloatBadge className="-left-5 top-16" delay={0}>
            <Atom size={20} className="text-cyan-400" />
          </FloatBadge>
          <FloatBadge className="-right-3 top-1/3" delay={1}>
            <Hexagon size={20} className="text-emerald-400" />
          </FloatBadge>
          <FloatBadge className="-bottom-5 left-8" delay={2}>
            <Sparkles size={18} className="text-violet-400" />
            <span className="text-xs">
              <b className="block">Thoughtful by design</b>
              <span className="text-muted">From concept to launch</span>
            </span>
          </FloatBadge>
        </motion.div>
      </div>
    </section>
  );
}
const FloatBadge = ({ children, className, delay }) => (
  <motion.div
    animate={{ y: [0, -8, 0] }}
    transition={{ repeat: Infinity, duration: 4, delay }}
    className={`absolute flex items-center gap-3 rounded-xl border border-line/10 bg-card px-4 py-3 shadow-xl ${className}`}
  >
    {children}
  </motion.div>
);
