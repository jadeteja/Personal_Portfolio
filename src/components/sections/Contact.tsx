"use client";

import { useState } from "react";
import { Copy, Check, Mail, ArrowUp, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            "Unable to transmit message right now. Please use the direct email link."
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Signal transmitted successfully.");
      setForm({ name: "", email: "", subject: "", message: "", honeypot: "" });
    } catch {
      setStatus("error");
      setFeedback("Network error. Please use the direct email link.");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-28 sm:py-36 px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto"
    >
      <div className="space-y-4 mb-14">
        <p className="font-mono text-xs tracking-[0.25em] text-[#82D9FF]">
          06 / ESTABLISH CONNECTION
        </p>
        <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-bold tracking-tight text-[#FFFFFF] leading-tight">
          LET&apos;S BUILD
          <br />
          SOMETHING EXTRAORDINARY.
        </h2>
      </div>

      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="hud-panel rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#9199AC]">EXPLORER</span>
              <p className="font-display text-xl font-semibold text-[#FFFFFF]">
                {PROFILE.name}
              </p>
              <p className="text-sm text-[#9199AC]">{PROFILE.location}</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#E8EDF5]/10">
              <span className="font-mono text-xs text-[#9199AC]">DIRECT EMAIL</span>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-sm text-[#82D9FF] hover:underline"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg border border-[#E8EDF5]/15 text-[#9199AC] hover:text-[#82D9FF] cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {PROFILE.showPublicPhone && (
              <div className="space-y-1">
                <span className="font-mono text-xs text-[#9199AC]">PHONE</span>
                <p className="font-mono text-sm text-[#E8EDF5]">{PROFILE.phone}</p>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="px-4 py-2 rounded-full bg-[#E8EDF5] text-[#030305] font-hud text-xs font-semibold tracking-wider hover:bg-[#82D9FF] transition-colors inline-flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5" />
                SEND EMAIL
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full border border-[#E8EDF5]/20 text-[#E8EDF5] font-mono text-xs hover:border-[#82D9FF] hover:text-[#82D9FF] transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full border border-[#E8EDF5]/20 text-[#E8EDF5] font-mono text-xs hover:border-[#82D9FF] hover:text-[#82D9FF] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 font-mono text-xs text-[#9199AC] hover:text-[#82D9FF] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            BACK TO TOP
          </button>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 hud-panel-glow rounded-2xl p-6 sm:p-8 space-y-5"
        >
          {/* Honeypot */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.honeypot}
            onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="font-mono text-xs text-[#9199AC]">
                NAME
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg bg-[#030305] border border-[#E8EDF5]/15 px-3.5 py-2.5 text-sm text-[#E8EDF5] focus:border-[#82D9FF] focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="font-mono text-xs text-[#9199AC]">
                EMAIL
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg bg-[#030305] border border-[#E8EDF5]/15 px-3.5 py-2.5 text-sm text-[#E8EDF5] focus:border-[#82D9FF] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-subject" className="font-mono text-xs text-[#9199AC]">
              SUBJECT
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full rounded-lg bg-[#030305] border border-[#E8EDF5]/15 px-3.5 py-2.5 text-sm text-[#E8EDF5] focus:border-[#82D9FF] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="font-mono text-xs text-[#9199AC]">
              MESSAGE
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-lg bg-[#030305] border border-[#E8EDF5]/15 px-3.5 py-2.5 text-sm text-[#E8EDF5] focus:border-[#82D9FF] focus:outline-none"
            />
          </div>

          {feedback && (
            <p
              role="status"
              className={`font-mono text-xs ${
                status === "success" ? "text-[#82D9FF]" : "text-red-400"
              }`}
            >
              {feedback}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="px-7 py-3.5 rounded-full bg-[#E8EDF5] text-[#030305] font-hud text-xs font-semibold tracking-[0.18em] hover:bg-[#82D9FF] transition-colors inline-flex items-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            {status === "loading" ? "TRANSMITTING..." : "TRANSMIT MESSAGE"}
          </button>
        </form>
      </div>
    </section>
  );
}
