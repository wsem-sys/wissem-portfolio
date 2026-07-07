"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Bot, RotateCcw, Send, User } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/fx/reveal";
import { SectionHeading } from "@/components/fx/section-heading";
import { AI_SUGGESTIONS } from "@/lib/data";
import { AI_GREETING, askWissemAI } from "@/lib/wissem-ai";
import { cn } from "@/lib/utils";

type Message = {
  id: number;
  role: "user" | "ai";
  text: string;
  animate?: boolean;
};

type TypedTextProps = {
  text: string;
  animate: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
  onDone: () => void;
};

/** Affiche le texte caractère par caractère, façon terminal. */
function TypedText({ text, animate, containerRef, onDone }: TypedTextProps) {
  const reduced = useReducedMotion();
  const skip = !animate || reduced;
  const [count, setCount] = useState(skip ? text.length : 0);
  const doneRef = useRef(false);

  useEffect(() => {
    if (skip || count >= text.length) {
      if (!doneRef.current) {
        doneRef.current = true;
        onDone();
      }
      return;
    }
    const timer = setTimeout(() => {
      setCount((current) => Math.min(current + 2, text.length));
      const el = containerRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    }, 16);
    return () => clearTimeout(timer);
  }, [count, skip, text, onDone, containerRef]);

  return <>{text.slice(0, count)}</>;
}

function AiAvatar() {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
      <Bot className="size-4" aria-hidden="true" />
    </span>
  );
}

export function WissemAI() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [thinking, setThinking] = useState(false);
  const idRef = useRef(0);
  const timeoutRef = useRef<number | null>(null);
  const startedRef = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  /* Message d’accueil déclenché quand la section devient visible. */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !startedRef.current) {
          startedRef.current = true;
          setBusy(true);
          idRef.current += 1;
          setMessages([
            { id: idRef.current, role: "ai", text: AI_GREETING, animate: true },
          ]);
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const scrollToEnd = useCallback(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  const onTypingDone = useCallback(() => setBusy(false), []);

  const send = useCallback(
    (raw: string) => {
      const question = raw.trim();
      if (!question || busy) return;
      setInput("");
      setBusy(true);
      idRef.current += 1;
      setMessages((prev) => [
        ...prev,
        { id: idRef.current, role: "user", text: question },
      ]);
      requestAnimationFrame(scrollToEnd);

      setThinking(true);
      timeoutRef.current = window.setTimeout(
        () => {
          setThinking(false);
          idRef.current += 1;
          setMessages((prev) => [
            ...prev,
            {
              id: idRef.current,
              role: "ai",
              text: askWissemAI(question),
              animate: true,
            },
          ]);
          requestAnimationFrame(scrollToEnd);
        },
        550 + Math.random() * 550,
      );
    },
    [busy, scrollToEnd],
  );

  const reset = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    idRef.current += 1;
    setMessages([
      { id: idRef.current, role: "ai", text: AI_GREETING, animate: false },
    ]);
    setThinking(false);
    setBusy(false);
    setInput("");
  };

  return (
    <section
      id="wissem-ai"
      ref={sectionRef}
      aria-labelledby="wissem-ai-title"
      className="relative py-28 md:py-36"
    >
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          align="center"
          index="04"
          label="Intelligence artificielle"
          titleId="wissem-ai-title"
          title={<span className="headline-gradient">WISSEM AI</span>}
          description="Mon double numérique. Posez-lui vos questions : il connaît mon parcours, mes projets et mes ambitions."
        />

        <Reveal delay={0.1}>
          <div className="glass mt-14 overflow-hidden rounded-3xl">
            {/* Barre de fenêtre */}
            <div className="flex items-center justify-between border-b border-white/5 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-rose-400/70" />
                  <span className="size-2.5 rounded-full bg-amber-400/70" />
                  <span className="size-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <span className="hud">WISSEM_AI · Noyau cognitif v3</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-emerald-300">
                  <span className="animate-pulse-dot size-1.5 rounded-full bg-emerald-400" />
                  EN LIGNE
                </span>
                <button
                  type="button"
                  onClick={reset}
                  aria-label="Réinitialiser la conversation"
                  className="text-slate-500 transition hover:text-cyan-300"
                >
                  <RotateCcw className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Fil de discussion */}
            <div
              ref={scrollRef}
              data-lenis-prevent
              className="h-[420px] space-y-5 overflow-y-auto px-5 py-6"
              aria-live="polite"
            >
              {messages.map((message, i) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex gap-3",
                    message.role === "user" && "flex-row-reverse",
                  )}
                >
                  {message.role === "ai" ? (
                    <AiAvatar />
                  ) : (
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300">
                      <User className="size-4" aria-hidden="true" />
                    </span>
                  )}
                  <div
                    className={cn(
                      "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line",
                      message.role === "ai"
                        ? "glass rounded-tl-sm text-slate-200"
                        : "rounded-tr-sm border border-blue-400/25 bg-blue-500/15 text-blue-50",
                    )}
                  >
                    {message.role === "ai" ? (
                      <TypedText
                        text={message.text}
                        animate={!!message.animate && i === messages.length - 1}
                        containerRef={scrollRef}
                        onDone={onTypingDone}
                      />
                    ) : (
                      message.text
                    )}
                  </div>
                </div>
              ))}

              {thinking ? (
                <div className="flex gap-3">
                  <AiAvatar />
                  <div className="glass flex items-center gap-1.5 rounded-2xl rounded-tl-sm px-4 py-3.5">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={{ opacity: [0.2, 1, 0.2] }}
                        transition={{
                          repeat: Infinity,
                          duration: 1.2,
                          delay: dot * 0.15,
                        }}
                        className="size-1.5 rounded-full bg-cyan-300"
                      />
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Questions suggérées */}
            <div className="flex flex-wrap gap-2 border-t border-white/5 px-5 py-3.5">
              {AI_SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => send(suggestion)}
                  disabled={busy}
                  className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3.5 py-1.5 font-mono text-[11px] text-cyan-200 transition hover:border-cyan-400/50 hover:bg-cyan-400/10 disabled:opacity-40"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            {/* Saisie */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-3 border-t border-white/5 px-5 py-4"
            >
              <label htmlFor="ai-input" className="sr-only">
                Votre question
              </label>
              <input
                id="ai-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Transmettre une requête…"
                autoComplete="off"
                className="h-11 flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-400/50"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Envoyer la question"
                className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-[#041016] transition hover:brightness-110 disabled:opacity-40"
              >
                <Send className="size-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </Reveal>

        <p className="mt-4 text-center font-mono text-[11px] text-slate-600">
          Assistant local à base de règles — aucune requête réseau, aucune
          donnée stockée.
        </p>
      </div>
    </section>
  );
}
