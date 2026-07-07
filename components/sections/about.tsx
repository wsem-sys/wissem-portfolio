"use client";

import { useRef } from "react";

import { Counter } from "@/components/fx/counter";
import { Reveal } from "@/components/fx/reveal";
import { SectionHeading } from "@/components/fx/section-heading";
import { BIO, QUOTE, STATS, TIMELINE } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  /* La ligne de la timeline se dessine au fil du scroll. */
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
            start: "top 70%",
            end: "bottom 75%",
            scrub: 0.5,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="a-propos"
      ref={sectionRef}
      aria-labelledby="a-propos-title"
      className="relative py-28 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="01"
          label="À propos"
          titleId="a-propos-title"
          title={
            <>
              Un scientifique qui{" "}
              <span className="headline-gradient">code</span>
            </>
          }
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          {/* Bio, citation, compteurs */}
          <div>
            {BIO.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="mb-5 leading-relaxed text-slate-400">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.15}>
              <blockquote className="glass relative mt-8 overflow-hidden rounded-2xl p-7">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan-400 to-indigo-500"
                />
                <p className="font-display text-lg leading-relaxed font-medium text-slate-100 md:text-xl">
                  «&nbsp;{QUOTE}&nbsp;»
                </p>
              </blockquote>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {STATS.map((stat, i) => (
                <Reveal key={stat.label} delay={0.08 * i}>
                  <div className="glass rounded-2xl p-5 transition-colors duration-300 hover:border-cyan-400/30">
                    <p className="font-display text-3xl font-bold md:text-4xl">
                      <span className="headline-gradient">
                        {stat.infinity ? (
                          "∞"
                        ) : (
                          <Counter
                            value={stat.value ?? 0}
                            suffix={stat.suffix}
                          />
                        )}
                      </span>
                    </p>
                    <p className="mt-2 text-xs tracking-wide text-slate-500">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Timeline futuriste */}
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-px bg-white/10"
            />
            <span
              ref={lineRef}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-px origin-top bg-gradient-to-b from-cyan-400 via-sky-500 to-indigo-500"
              style={{ transform: "scaleY(0)" }}
            />
            <ol className="space-y-10">
              {TIMELINE.map((entry, i) => {
                const Icon = entry.icon;
                return (
                  <li key={entry.code} className="relative pl-12">
                    <span
                      aria-hidden="true"
                      className="absolute top-0.5 left-0 flex size-6 items-center justify-center rounded-full border border-cyan-400/30 bg-[#050505] shadow-[0_0_14px_rgba(34,211,238,0.35)]"
                    >
                      <Icon className="size-3 text-cyan-300" />
                    </span>
                    <Reveal delay={0.04 * i}>
                      <p className="hud">{entry.code}</p>
                      <h3 className="font-display mt-1.5 text-xl font-semibold text-white">
                        {entry.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {entry.description}
                      </p>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
