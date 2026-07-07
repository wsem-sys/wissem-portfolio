import { Mail } from "lucide-react";

import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand";
import { SITE } from "@/lib/site";

/** Rail social vertical fixé à gauche (grands écrans uniquement). */
export function SocialRail() {
  return (
    <div className="fixed bottom-0 left-7 z-40 hidden flex-col items-center gap-5 xl:flex">
      <a
        href={SITE.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        className="text-slate-500 transition-all duration-300 hover:-translate-y-0.5 hover:text-cyan-300"
      >
        <GitHubIcon />
      </a>
      <a
        href={SITE.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className="text-slate-500 transition-all duration-300 hover:-translate-y-0.5 hover:text-cyan-300"
      >
        <LinkedInIcon />
      </a>
      <a
        href={`mailto:${SITE.email}`}
        aria-label="Email"
        className="text-slate-500 transition-all duration-300 hover:-translate-y-0.5 hover:text-cyan-300"
      >
        <Mail className="size-5" />
      </a>
      <span className="h-24 w-px bg-gradient-to-b from-cyan-400/50 to-transparent" />
    </div>
  );
}
