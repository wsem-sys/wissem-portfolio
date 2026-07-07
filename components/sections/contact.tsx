"use client";

import { Check, Clock, Copy, Globe, Mail, Send } from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/components/fx/reveal";
import { SectionHeading } from "@/components/fx/section-heading";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/lib/site";

type FormStatus = "idle" | "sending" | "sent";

const FIELD_CLASSES =
  "mt-2 rounded-xl border-white/10 bg-white/[0.03] text-slate-100 placeholder:text-slate-600 focus-visible:border-cyan-400/50";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Presse-papiers indisponible : l’adresse reste lisible à côté. */
    }
  };

  /* Sans backend : le formulaire compose un mailto pré-rempli. */
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const subject = encodeURIComponent(`[PORTFOLIO] Message de ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    setTimeout(() => {
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 4000);
    }, 800);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative py-28 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="06"
          label="Contact"
          titleId="contact-title"
          title={
            <>
              Centre de{" "}
              <span className="headline-gradient">commandement</span>
            </>
          }
          description="Un projet, une opportunité, une question ? Le canal est ouvert."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Panneau de transmission */}
          <Reveal>
            <div className="glass flex h-full flex-col rounded-3xl p-7">
              <p className="hud">Canal de transmission</p>

              <ul className="mt-6 space-y-5">
                <li className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-3 text-sm text-slate-300">
                    <Mail
                      className="size-4 text-cyan-300"
                      aria-hidden="true"
                    />
                    {SITE.email}
                  </span>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copier l’adresse email"
                    className="flex size-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    {copied ? (
                      <Check className="size-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="size-3.5" />
                    )}
                  </button>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <span
                    className="animate-pulse-dot size-2 shrink-0 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  Disponible — ouvert aux opportunités
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <Clock className="size-4 text-cyan-300" aria-hidden="true" />
                  Réponse en moins de 24 h
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <Globe className="size-4 text-cyan-300" aria-hidden="true" />
                  Base : Terre · Système solaire
                </li>
              </ul>

              <div className="mt-auto space-y-3 pt-10">
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="glass flex items-center justify-between rounded-xl px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <GitHubIcon className="size-4" /> GitHub
                  </span>
                  <span aria-hidden="true" className="text-slate-500">
                    ↗
                  </span>
                </a>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="glass flex items-center justify-between rounded-xl px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <LinkedInIcon className="size-4" /> LinkedIn
                  </span>
                  <span aria-hidden="true" className="text-slate-500">
                    ↗
                  </span>
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="glass flex items-center justify-between rounded-xl px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="size-4" /> Email direct
                  </span>
                  <span aria-hidden="true" className="text-slate-500">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Formulaire */}
          <Reveal delay={0.1}>
            <form onSubmit={submit} className="glass rounded-3xl p-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="hud">
                    Identifiant
                  </label>
                  <Input
                    id="contact-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom"
                    required
                    autoComplete="name"
                    className={FIELD_CLASSES}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="hud">
                    Fréquence de retour
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.com"
                    required
                    autoComplete="email"
                    className={FIELD_CLASSES}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="hud">
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Décrivez votre projet, votre opportunité ou votre question…"
                  required
                  rows={7}
                  className={FIELD_CLASSES}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400 px-7 py-3.5 text-sm font-semibold text-[#041016] shadow-[0_0_32px_rgba(56,189,248,0.35)] transition-all duration-300 hover:shadow-[0_0_48px_rgba(56,189,248,0.55)] hover:brightness-110 disabled:opacity-60 sm:w-auto"
              >
                {status === "idle" ? (
                  <>
                    <Send className="size-4" aria-hidden="true" />
                    Transmettre le message
                  </>
                ) : status === "sending" ? (
                  "Transmission en cours…"
                ) : (
                  <>
                    <Check className="size-4" aria-hidden="true" />
                    Canal ouvert — client mail lancé
                  </>
                )}
              </button>

              <p className="mt-4 font-mono text-[11px] text-slate-600">
                L’envoi ouvre votre client mail — aucune donnée n’est stockée
                sur un serveur.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
