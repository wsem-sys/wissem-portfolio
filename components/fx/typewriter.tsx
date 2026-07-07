"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type TypewriterProps = {
  words: string[];
  className?: string;
};

/** Machine à écrire cyclique : tape, marque une pause, efface, passe au mot suivant. */
export function Typewriter({ words, className }: TypewriterProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const word = words[wordIndex];
    let delay = deleting ? 28 : 58;
    if (!deleting && charCount === word.length) delay = 1800;
    else if (deleting && charCount === 0) delay = 350;

    const timer = setTimeout(() => {
      if (!deleting && charCount === word.length) {
        setDeleting(true);
        return;
      }
      if (deleting && charCount === 0) {
        setDeleting(false);
        setWordIndex((wordIndex + 1) % words.length);
        return;
      }
      setCharCount(charCount + (deleting ? -1 : 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, deleting, wordIndex, words, reduced]);

  const text = reduced ? words[0] : words[wordIndex].slice(0, charCount);

  return (
    <span className={className}>
      {/* Liste complète pour les lecteurs d’écran */}
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        {text}
        <span className="animate-caret ml-0.5 text-cyan-300">▍</span>
      </span>
    </span>
  );
}
