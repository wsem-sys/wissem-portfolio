"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/fx/reveal";
import { SectionHeading } from "@/components/fx/section-heading";
import { TiltCard } from "@/components/fx/tilt-card";
import { SKILL_MODULES } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <section
      id="competences"
      aria-labelledby="competences-title"
      className="relative py-28 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          label="Compétences"
          titleId="competences-title"
          title={
            <>
              Laboratoire{" "}
              <span className="headline-gradient">technologique</span>
            </>
          }
          description="Chaque module est calibré en conditions réelles : projets concrets, expérimentations et itérations permanentes."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_MODULES.map((mod, i) => {
            const Icon = mod.icon;
            const hasLevels = mod.skills.some(
              (skill) => typeof skill.level === "number",
            );
            const experimental = !hasLevels;

            return (
              <Reveal key={mod.module} delay={0.06 * i} className="h-full">
                <TiltCard maxTilt={6} className="h-full">
                  <div className="glass relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-colors duration-300 group-hover:border-cyan-400/35">
                    {/* Lueur qui suit le curseur */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(360px circle at var(--px, 50%) var(--py, 50%), rgba(56, 189, 248, 0.1), transparent 65%)",
                      }}
                    />

                    <div className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                        <Icon
                          className="size-5 text-cyan-300"
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <p className="hud">Module_{mod.module}</p>
                        <h3 className="font-display mt-0.5 text-lg font-semibold text-white">
                          {mod.name}
                        </h3>
                      </div>
                    </div>

                    <p
                      className={cn(
                        "mt-3 font-mono text-[10px] tracking-[0.22em]",
                        experimental
                          ? "text-amber-300/80"
                          : "text-emerald-300/80",
                      )}
                    >
                      ● {mod.status}
                    </p>

                    {hasLevels ? (
                      <ul className="mt-5 space-y-3.5">
                        {mod.skills.map((skill) => (
                          <li key={skill.name}>
                            <div className="flex items-baseline justify-between">
                              <span className="text-sm text-slate-300">
                                {skill.name}
                              </span>
                              <span className="font-mono text-[11px] text-cyan-300/80">
                                {skill.level}%
                              </span>
                            </div>
                            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/5">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{
                                  duration: 1.1,
                                  ease: [0.16, 1, 0.3, 1],
                                  delay: 0.1,
                                }}
                                className="relative h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                              >
                                <span
                                  aria-hidden="true"
                                  className="animate-scan-x absolute inset-y-0 w-8 bg-white/30 blur-[6px]"
                                />
                              </motion.div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {mod.skills.map((skill) => (
                          <span
                            key={skill.name}
                            className="rounded-full border border-amber-400/20 bg-amber-400/5 px-3 py-1 font-mono text-[11px] text-amber-200"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
