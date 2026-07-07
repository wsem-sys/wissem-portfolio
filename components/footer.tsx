"use client";

import { useLenis } from "lenis/react";
import { Mail } from "lucide-react";

import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand";
import { NAV_LINKS } from "@/lib/data";
import { SITE } from "@/lib/site";

export function Footer() {
  const lenis = useLenis();

  const goTo = (href: string) => {
    if (lenis) lenis.scrollTo(href, { offset: -72, duration: 1.4 });
    else document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Marque */}
          <div>
            <a
              href="#accueil"
              onClick={(e) => {
                e.preventDefault();
                goTo("#accueil");
              }}
              className="font-display text-xl font-bold tracking-[0.3em] text-white"
            >
              W<span className="headline-gradient">K</span>
              <span className="text-cyan-400">.</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Développeur Full-Stack &amp; IA. Je construis aujourd’hui les
              technologies des vingt prochaines années.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Navigation pied de page">
            <h2 className="hud">Navigation</h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(link.href);
                    }}
                    className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Réseaux */}
          <div>
            <h2 className="hud">Transmission</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-cyan-300"
                >
                  <GitHubIcon className="size-4" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-cyan-300"
                >
                  <LinkedInIcon className="size-4" /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-cyan-300"
                >
                  <Mail className="size-4" /> {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-6 font-mono text-[11px] tracking-wider text-slate-500 md:flex-row md:items-center">
          <p>© 2026 {SITE.name} — Tous droits réservés.</p>
          <p className="text-slate-600">
            Probabilité de réussite : 10 000 000 000 %
          </p>
          <p>Next.js · Three.js · GSAP</p>
        </div>
      </div>
    </footer>
  );
}
