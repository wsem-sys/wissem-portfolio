"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowUpRight, ChevronDown, Rocket } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef } from "react";

import { Typewriter } from "@/components/fx/typewriter";
import { HERO_TAGLINE, ROLES } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";

const HeroCore = dynamic(() => import("@/components/three/hero-core"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center">
      <div className="core-orb opacity-70" />
    </div>
  ),
});

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const lenis = useLenis();

  const goTo = (href: string) => {
    if (lenis) lenis.scrollTo(href, { offset: -72, duration: 1.5 });
    else document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  /* Parallaxe de sortie : le contenu s’efface, le noyau descend. */
  useGSAP(
    () => {
      if (reduced) return;
      const trigger = {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
      };
      gsap.to(contentRef.current, {
        yPercent: -10,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: trigger,
      });
      gsap.to(visualRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: trigger,
      });
    },
    { scope: sectionRef, dependencies: [reduced] },
  );

  return (
    <section
      id="accueil"
      ref={sectionRef}
      aria-label="Accueil"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <div className="grid-bg absolute inset-0" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pt-28 pb-24 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Colonne texte */}
        <motion.div
          ref={contentRef}
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={item} className="hud flex items-center gap-2.5">
            <span className="animate-pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-cyan-400" />
            Système en ligne — portfolio v2.077
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display mt-6 text-6xl leading-[0.95] font-bold tracking-tight sm:text-7xl lg:text-8xl"
          >
            <span className="block text-white">WISSEM</span>
            <span className="headline-gradient text-glow block">KHLIFI</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-7 font-mono text-base text-cyan-200/90 sm:text-xl"
          >
            <span className="mr-2 text-cyan-500" aria-hidden="true">
              &gt;_
            </span>
            <Typewriter words={ROLES} />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400"
          >
            {HERO_TAGLINE}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => goTo("#a-propos")}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400 px-7 py-3 text-sm font-semibold text-[#041016] shadow-[0_0_32px_rgba(56,189,248,0.35)] transition-all duration-300 hover:shadow-[0_0_48px_rgba(56,189,248,0.55)] hover:brightness-110"
            >
              <Rocket className="size-4" aria-hidden="true" />
              Découvrir mon univers
            </button>
            <button
              type="button"
              onClick={() => goTo("#projets")}
              className="glass inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium text-slate-200 transition-all duration-300 hover:border-cyan-400/40 hover:text-white"
            >
              Voir mes projets
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          </motion.div>
        </motion.div>

        {/* Colonne visuelle : noyau IA holographique */}
        <motion.div
          ref={visualRef}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
          aria-hidden="true"
        >
          <div className="absolute inset-0 -z-10 rounded-full bg-cyan-500/10 blur-[100px]" />
          <div className="hidden h-[420px] md:block lg:h-[540px]">
            <HeroCore />
          </div>
          <div className="flex justify-center py-6 md:hidden">
            <div className="core-orb" />
          </div>
        </motion.div>
      </div>

      {/* Indicateur de défilement */}
      <motion.a
        href="#a-propos"
        onClick={(e) => {
          e.preventDefault();
          goTo("#a-propos");
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition-colors hover:text-cyan-300"
        aria-label="Défiler vers la section À propos"
      >
        <span className="hud" style={{ fontSize: 9 }}>
          Défiler
        </span>
        <ChevronDown className="size-4 animate-bounce" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
