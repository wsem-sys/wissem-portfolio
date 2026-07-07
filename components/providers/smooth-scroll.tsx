"use client";

import { MotionConfig } from "framer-motion";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";

import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Synchronise Lenis avec le ticker GSAP pour que ScrollTrigger
 * et le smooth scroll partagent la même horloge.
 */
function GsapBridge() {
  const lenis = useLenis(ScrollTrigger.update);

  useEffect(() => {
    if (!lenis) return;
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(update);
    };
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          autoRaf: false,
          duration: 1.15,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        }}
      >
        <GsapBridge />
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
