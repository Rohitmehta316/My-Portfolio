import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { personal as p } from "../data/personal";
import Reveal, { SectionHead } from "./Reveal";
const init = { name: "", email: "", subject: "", message: "" };
function Field({ k, label, type = "text", ph, area, value, error, onChange }) {
  return (
    <label className="block text-sm">
      <span className="mb-2 block">{label}</span>
      {area ? (
        <textarea
          rows={5}
          value={value}
          onChange={onChange}
          placeholder={ph}
          className="input resize-y"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={ph}
          className="input"
        />
      )}
      {error && (
        <span className="mt-1 block text-xs text-red-400">{error}</span>
      )}
    </label>
  );
}
export default function Contact() {
  const [f, setF] = useState(init),
    [err, setErr] = useState({}),
    [status, setStatus] = useState(null),
    [busy, setBusy] = useState(false);
  const validate = () => {
    const e = {};
    if (f.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email))
      e.email = "Enter a valid email address.";
    if (f.subject.trim().length < 3) e.subject = "Add a short subject.";
    if (f.message.trim().length < 10)
      e.message = "Message should be at least 10 characters.";
    return e;
  };
  const change = (k) => (ev) => {
    setF({ ...f, [k]: ev.target.value });
    setErr({ ...err, [k]: "" });
  };
  const submit = async (ev) => {
    ev.preventDefault();
    setStatus(null);
    const e = validate();
    setErr(e);
    if (Object.keys(e).length) return;
    const {
      VITE_EMAILJS_SERVICE_ID: s,
      VITE_EMAILJS_TEMPLATE_ID: t,
      VITE_EMAILJS_PUBLIC_KEY: k,
    } = import.meta.env;
    if (!s || !t || !k)
      return setStatus({
        ok: false,
        msg: "Email service isn’t configured yet. Add your EmailJS keys to .env.",
      });
    setBusy(true);
    try {
      await emailjs.send(
        s,
        t,
        {
          name: f.name,
          email: f.email,
          from_name: f.name,
          from_email: f.email,
          subject: f.subject,
          message: f.message,
          reply_to: f.email,
        },
        { publicKey: k },
      );
      setStatus({ ok: true, msg: "Message sent! I’ll get back to you soon." });
      setF(init);
    } catch {
      setStatus({
        ok: false,
        msg: "Something went wrong. Please try again or email me directly.",
      });
    }
    setBusy(false);
  };
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 sm:px-10 py-14">
      <SectionHead
        n="05"
        label="Your next good idea"
        title="Let’s make it"
        accent="real."
        note="Have an opportunity, a question, or a good problem to solve? I’d love to hear about it."
      />
      <div className="grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="flex h-full flex-col rounded-2xl border border-line/10 bg-card p-6">
            <p className="eyebrow flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Open to opportunities
            </p>
            <h3 className="mt-5 text-3xl font-medium leading-tight">
              Good things start with <span className="grad-text">a hello.</span>
            </h3>
            <p className="mt-4 text-muted">
              Tell me a little about what you’re working on. I’ll get back to
              you as soon as I can.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${p.email}`}
                className="flex items-center gap-3 text-sm hover:text-brand"
              >
                <Mail size={18} />
                {p.email}
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${p.email}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary !px-4 !py-2.5"
              >
                Send email <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="mt-auto flex flex-wrap gap-3 pt-10">
              <a
                href={p.socials.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <Github size={16} />
                GitHub
              </a>
              <a
                href={p.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-3">
          <form
            onSubmit={submit}
            noValidate
            className="space-y-5 rounded-2xl border border-line/10 bg-card p-6"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                k="name"
                value={f.name}
                error={err.name}
                onChange={change("name")}
                label="Your name"
                ph="Jane Smith"
              />
              <Field
                k="email"
                value={f.email}
                error={err.email}
                onChange={change("email")}
                label="Email address"
                type="email"
                ph="jane@company.com"
              />
            </div>
            <Field
              k="subject"
              value={f.subject}
              error={err.subject}
              onChange={change("subject")}
              label="Subject"
              ph="What would you like to talk about?"
            />
            <Field
              k="message"
              value={f.message}
              error={err.message}
              onChange={change("message")}
              label="Your message"
              ph="A little context goes a long way…"
              area
            />
            {status && (
              <p
                role="alert"
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${status.ok ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400" : "border-red-500/30 bg-red-500/10 text-red-400"}`}
              >
                {status.ok ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <AlertCircle size={18} />
                )}
                {status.msg}
              </p>
            )}
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted">All fields required</span>
              <button disabled={busy} className="btn btn-primary">
                {busy ? (
                  <>
                    Sending <Loader2 size={16} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Send message <Send size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}