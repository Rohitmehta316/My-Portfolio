import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { personal as p } from "../data/personal";
import { sections } from "./Navbar";
export default function Footer() {
  const soc = [
    [Github, p.socials.github, "GitHub"],
    [Linkedin, p.socials.linkedin, "LinkedIn"],
  ].filter((s) => s[1]);
  return (
    <footer className="border-t border-line/10">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 py-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-lg font-semibold">{p.fullName}</p>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              {p.title}
            </p>
          </div>
          <nav className="flex flex-wrap gap-5 text-sm text-muted">
            {sections.map((s) => (
              <a key={s} href={`#${s}`} className="capitalize hover:text-fg">
                {s}
              </a>
            ))}
          </nav>
          <div className="flex gap-2">
            {soc.map(([I, href, l]) => (
              <a
                key={l}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={l}
                className="btn btn-ghost !p-2.5"
              >
                <I size={17} />
              </a>
            ))}
            <a
              href={`mailto:${p.email}`}
              aria-label="Email"
              className="btn btn-ghost !p-2.5"
            >
              <Mail size={17} />
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line/10 pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p className="font-mono uppercase tracking-wider">
            © {new Date().getFullYear()} {p.fullName}. Built with care.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 font-mono uppercase tracking-wider hover:text-brand"
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
