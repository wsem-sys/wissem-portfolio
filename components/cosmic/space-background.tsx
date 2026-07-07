"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  z: number;
  r: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  tint: string;
};

type Meteor = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
};

const TINTS = ["#e2e8f0", "#bae6fd", "#e0e7ff", "#fde68a"];

/**
 * Univers vivant en arrière-plan : nébuleuses CSS animées,
 * champ d’étoiles scintillantes sur canvas 2D (parallaxe souris + scroll)
 * et étoiles filantes occasionnelles. Coût GPU/CPU minimal.
 */
export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let meteor: Meteor | null = null;
    let nextMeteorAt = performance.now() + 4000 + Math.random() * 5000;
    let raf = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(Math.floor((width * height) / 4200), 320);
      stars = Array.from({ length: count }, () => {
        const z = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          r: 0.4 + z * 1.3,
          baseAlpha: 0.25 + z * 0.6,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 1.1,
          tint:
            TINTS[
              Math.random() < 0.82 ? 0 : 1 + Math.floor(Math.random() * 3)
            ],
        };
      });
    }

    function drawStars(now: number) {
      const scroll = window.scrollY;
      for (const s of stars) {
        const twinkle = reduced
          ? 1
          : 0.65 + 0.35 * Math.sin(now * 0.001 * s.speed + s.phase);
        const px = s.x + mouse.x * (4 + s.z * 16);
        let py = s.y - scroll * s.z * 0.12 + mouse.y * (3 + s.z * 10);
        py = ((py % height) + height) % height;
        ctx!.globalAlpha = s.baseAlpha * twinkle;
        ctx!.fillStyle = s.tint;
        ctx!.beginPath();
        ctx!.arc(px, py, s.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;
    }

    function drawMeteor(now: number) {
      if (!meteor) {
        if (now >= nextMeteorAt) {
          meteor = {
            x: width * (0.15 + Math.random() * 0.7),
            y: -20,
            vx: 4 + Math.random() * 3.5,
            vy: 5 + Math.random() * 3,
            life: 0,
            maxLife: 90,
          };
          nextMeteorAt = now + 6000 + Math.random() * 8000;
        }
        return;
      }
      meteor.life += 1;
      meteor.x += meteor.vx;
      meteor.y += meteor.vy;
      const fade = 1 - meteor.life / meteor.maxLife;
      if (fade <= 0 || meteor.x > width + 80 || meteor.y > height + 80) {
        meteor = null;
        return;
      }
      const tail = 14;
      const grad = ctx!.createLinearGradient(
        meteor.x,
        meteor.y,
        meteor.x - meteor.vx * tail,
        meteor.y - meteor.vy * tail,
      );
      grad.addColorStop(0, `rgba(186, 230, 253, ${0.85 * fade})`);
      grad.addColorStop(1, "rgba(186, 230, 253, 0)");
      ctx!.strokeStyle = grad;
      ctx!.lineWidth = 1.6;
      ctx!.beginPath();
      ctx!.moveTo(meteor.x, meteor.y);
      ctx!.lineTo(meteor.x - meteor.vx * tail, meteor.y - meteor.vy * tail);
      ctx!.stroke();
    }

    function frame(now: number) {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      ctx!.clearRect(0, 0, width, height);
      drawStars(now);
      drawMeteor(now);
      raf = requestAnimationFrame(frame);
    }

    function onMouse(e: MouseEvent) {
      mouse.tx = e.clientX / width - 0.5;
      mouse.ty = e.clientY / height - 0.5;
    }

    function onVisibility() {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);

    if (reduced) {
      drawStars(0);
    } else {
      raf = requestAnimationFrame(frame);
      window.addEventListener("mousemove", onMouse, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Nébuleuses en dérive lente */}
      <div
        className="absolute -top-[18%] -left-[12%] h-[58vmax] w-[58vmax] rounded-full opacity-[0.17] blur-[110px]"
        style={{
          background: "radial-gradient(circle, #1e3a8a 0%, transparent 62%)",
          animation: "aurora-1 44s ease-in-out infinite alternate",
        }}
      />
      <div
        className="absolute top-[28%] -right-[16%] h-[52vmax] w-[52vmax] rounded-full opacity-[0.13] blur-[120px]"
        style={{
          background: "radial-gradient(circle, #4c1d95 0%, transparent 60%)",
          animation: "aurora-2 56s ease-in-out infinite alternate",
        }}
      />
      <div
        className="absolute -bottom-[22%] left-[18%] h-[48vmax] w-[48vmax] rounded-full opacity-[0.12] blur-[110px]"
        style={{
          background: "radial-gradient(circle, #0e7490 0%, transparent 60%)",
          animation: "aurora-3 64s ease-in-out infinite alternate",
        }}
      />
      {/* Champ d’étoiles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* Vignette de profondeur */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 52%, rgba(2, 4, 10, 0.6) 100%)",
        }}
      />
      {/* Grain */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
