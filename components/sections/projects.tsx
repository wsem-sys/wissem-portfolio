"use client";

import { ExternalLink, Zap } from "lucide-react";

import { Reveal } from "@/components/fx/reveal";
import { SectionHeading } from "@/components/fx/section-heading";
import { TiltCard } from "@/components/fx/tilt-card";
import { GitHubIcon } from "@/components/icons/brand";
import { PROJECTS, type Project, type ProjectAccent } from "@/lib/data";
import { cn } from "@/lib/utils";

const ACCENTS: Record<
  ProjectAccent,
  {
    text: string;
    border: string;
    gradient: string;
    glow: string;
  }
> = {
  cyan: {
    text: "text-cyan-300",
    border: "group-hover:border-cyan-400/40",
    gradient: "from-cyan-500/25",
    glow: "rgba(34, 211, 238, 0.13)",
  },
  sky: {
    text: "text-sky-300",
    border: "group-hover:border-sky-400/40",
    gradient: "from-sky-500/25",
    glow: "rgba(56, 189, 248, 0.13)",
  },
  emerald: {
    text: "text-emerald-300",
    border: "group-hover:border-emerald-400/40",
    gradient: "from-emerald-500/25",
    glow: "rgba(52, 211, 153, 0.13)",
  },
  rose: {
    text: "text-rose-300",
    border: "group-hover:border-rose-400/40",
    gradient: "from-rose-500/25",
    glow: "rgba(251, 113, 133, 0.13)",
  },
  violet: {
    text: "text-violet-300",
    border: "group-hover:border-violet-400/40",
    gradient: "from-violet-500/25",
    glow: "rgba(167, 139, 250, 0.13)",
  },
  blue: {
    text: "text-blue-300",
    border: "group-hover:border-blue-400/40",
    gradient: "from-blue-500/25",
    glow: "rgba(96, 165, 250, 0.13)",
  },
  amber: {
    text: "text-amber-300",
    border: "group-hover:border-amber-400/40",
    gradient: "from-amber-500/25",
    glow: "rgba(251, 191, 36, 0.13)",
  },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const accent = ACCENTS[project.accent];
  const Icon = project.icon;

  return (
    <Reveal
      delay={0.05 * (index % 3)}
      className={cn("h-full", project.featured && "md:col-span-2")}
    >
      <TiltCard className="h-full">
        <article
          className={cn(
            "glass relative flex h-full flex-col overflow-hidden rounded-2xl transition-colors duration-300",
            accent.border,
          )}
        >
          {/* Lueur qui suit le curseur */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: `radial-gradient(420px circle at var(--px, 50%) var(--py, 50%), ${accent.glow}, transparent 60%)`,
            }}
          />

          {/* Visuel holographique */}
          <div
            className={cn(
              "relative h-40 shrink-0 overflow-hidden bg-gradient-to-br to-transparent",
              accent.gradient,
            )}
          >
            <div className="grid-bg absolute inset-0" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="ghost-number absolute -top-3 right-4 text-[92px] leading-none font-bold"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <Icon
              aria-hidden="true"
              className={cn(
                "absolute bottom-5 left-6 size-12 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12",
                accent.text,
              )}
            />
            <span className="hud absolute top-4 left-6">{project.code}</span>
          </div>

          {/* Contenu */}
          <div className="flex flex-1 flex-col p-6">
            <h3 className="font-display text-xl font-bold text-white">
              {project.name}
            </h3>
            <p
              className={cn(
                "mt-1 font-mono text-[11px] tracking-[0.18em] uppercase",
                accent.text,
              )}
            >
              {project.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {project.description}
            </p>
            <p className="mt-3 flex items-start gap-2 text-[13px] leading-relaxed text-slate-500">
              <Zap
                className="mt-0.5 size-3.5 shrink-0 text-amber-300/80"
                aria-hidden="true"
              />
              <span>
                <span className="font-medium text-slate-300">Défi :</span>{" "}
                {project.challenge}
              </span>
            </p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                >
                  <GitHubIcon className="size-3.5" />
                  Code source
                </a>
              ) : null}
              {project.demo ? (
                <a
                  href={project.demo}
                  target={project.demo.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                >
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                  Démo
                </a>
              ) : (
                <span className="font-mono text-[10px] tracking-[0.2em] text-slate-600">
                  DÉMO EN ORBITE PROCHAINEMENT
                </span>
              )}
            </div>
          </div>
        </article>
      </TiltCard>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section
      id="projets"
      aria-labelledby="projets-title"
      className="relative py-28 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          label="Projets"
          titleId="projets-title"
          title={
            <>
              Technologies{" "}
              <span className="headline-gradient">découvertes</span>
            </>
          }
          description="Chaque projet est une expérience : un problème réel, une solution construite, des leçons apprises."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.code} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
