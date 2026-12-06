import { motion } from "framer-motion";
export default function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}
export function SectionHead({ n, label, title, accent, note }) {
  return (
    <Reveal className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <p className="eyebrow mb-3">
          <span className="text-brand">{n}</span>{" "}
          <span className="mx-2 inline-block h-px w-10 bg-line/20 align-middle" />
          {label}
        </p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title} <span className="grad-text">{accent}</span>
        </h2>
      </div>
      {note && <p className="max-w-xs text-muted md:text-right">{note}</p>}
    </Reveal>
  );
}
