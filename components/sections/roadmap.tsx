"use client";

import { useRef } from "react";

import { Reveal } from "@/components/fx/reveal";
import { SectionHeading } from "@/components/fx/section-heading";
import { ROADMAP, type RoadmapStatus } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<RoadmapStatus, string> = {
  "EN COURS": "border-cyan-400/40 bg-cyan-400/10 text-cyan-300",
  "EN PRÉPARATION": "border-sky-400/30 bg-sky-400/10 text-sky-300",
  PLANIFIÉ: "border-slate-400/20 bg-slate-400/5 text-slate-400",
  HORIZON: "border-violet-400/30 bg-violet-400/10 text-violet-300",
};

export function Roadmap() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  /* Trajectoire de mission dessinée au fil du scroll. */
  useGSAP(
    () => {
      if (!lineRef.current) return;
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 80%",
            scrub: 0.5,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="roadmap"
      ref={sectionRef}
      aria-labelledby="roadmap-title"
      className="relative py-28 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          align="center"
          index="05"
          label="Roadmap"
          titleId="roadmap-title"
          title={
            <>
              Plan de vol vers le{" "}
              <span className="headline-gradient">futur</span>
            </>
          }
          description="Une trajectoire planifiée comme une mission spatiale : chaque phase prépare la suivante."
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* Rail de mission */}
          <span
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-px -translate-x-1/2 bg-white/10 md:left-1/2"
          />
          <span
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-px origin-top -translate-x-1/2 bg-gradient-to-b from-cyan-400 via-sky-500 to-violet-500 md:left-1/2"
            style={{ transform: "scaleY(0)" }}
          />

          <ol className="space-y-12">
            {ROADMAP.map((phase, i) => {
              const Icon = phase.icon;
              const onLeft = i % 2 === 0;
              return (
                <li key={phase.phase} className="relative pl-12 md:pl-0">
                  {/* Nœud orbital */}
                  <span
                    aria-hidden="true"
                    className="absolute top-7 left-4 z-10 -translate-x-1/2 md:left-1/2"
                  >
                    <span
                      className={cn(
                        "block size-3 rounded-full",
                        phase.status === "EN COURS"
                          ? "bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.9)]"
                          : "border border-slate-500 bg-[#050505]",
                      )}
                    />
                  </span>

                  <Reveal delay={0.04}>
                    <div
                      className={cn(
                        "md:w-[calc(50%-2.5rem)]",
                        onLeft ? "md:mr-auto" : "md:ml-auto",
                      )}
                    >
                      <article className="glass relative overflow-hidden rounded-2xl p-6 transition-colors duration-300 hover:border-cyan-400/30">
                        <span
                          aria-hidden="true"
                          className="ghost-number absolute -top-2 right-3 text-[64px] leading-none font-bold"
                        >
                          {phase.phase}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/10">
                            <Icon
                              className="size-4 text-cyan-300"
                              aria-hidden="true"
                            />
                          </span>
                          <div>
                            <p className="hud">Phase_{phase.phase}</p>
                            <h3 className="font-display text-lg font-semibold text-white">
                              {phase.title}
                            </h3>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-slate-400">
                          {phase.description}
                        </p>
                        <span
                          className={cn(
                            "mt-4 inline-flex rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.2em]",
                            STATUS_STYLES[phase.status],
                          )}
                        >
                          {phase.status}
                        </span>
                      </article>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
