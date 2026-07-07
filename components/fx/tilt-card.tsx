"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useRef } from "react";

import { cn } from "@/lib/utils";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
};

/**
 * Carte 3D interactive : inclinaison au survol + variables CSS
 * `--px` / `--py` (position du curseur) pour les effets de lueur.
 */
export function TiltCard({ children, className, maxTilt = 9 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 160, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 160, damping: 18 });

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--px", `${px * 100}%`);
    el.style.setProperty("--py", `${py * 100}%`);
    if (!reduced) {
      rotateY.set((px - 0.5) * maxTilt);
      rotateX.set(-(py - 0.5) * maxTilt);
    }
  };

  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={cn("group relative will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
