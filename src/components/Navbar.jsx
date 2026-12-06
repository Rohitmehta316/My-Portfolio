import { useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight, Code2 } from "lucide-react";
import { personal } from "../data/personal";
export const sections = ["about", "skills", "projects", "education", "contact"];
export default function Navbar({ active, dark, toggle }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/10 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <a href="#home" className="flex items-center gap-3">
          <span className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-violet-400/80 ring-2 ring-white/20">
            {personal.avatar ? (
              <img
                src={personal.avatar}
                alt={personal.fullName}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <span className="grid h-full w-full place-items-center font-bold text-white">
                {personal.name[0]}
              </span>
            )}
          </span>
          <span>
            <span className="block font-semibold leading-none">
              {personal.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Full Stack Developer
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <a
              key={s}
              href={`#${s}`}
              className={`relative rounded-lg px-4 py-2 text-sm capitalize transition ${active === s ? "bg-brand/10 text-brand" : "text-muted hover:text-fg"}`}
            >
              {s}
              {active === s && (
                <span className="absolute inset-x-5 -bottom-1 h-0.5 rounded bg-brand" />
              )}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="btn btn-ghost !p-2.5"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#contact" className="btn btn-ghost hidden sm:inline-flex">
            Let’s talk <ArrowUpRight size={16} />
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            className="btn btn-ghost !p-2.5 md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-line/10 bg-bg px-5 py-3 md:hidden">
          {sections.map((s) => (
            <a
              key={s}
              href={`#${s}`}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-3 py-3 capitalize ${active === s ? "text-brand" : "text-muted"}`}
            >
              {s}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
