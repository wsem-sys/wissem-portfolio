import { Reveal } from "@/components/fx/reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  titleId: string;
  description?: string;
  align?: "left" | "center";
};

/** En-tête de section façon HUD : index mono, titre display, ligne d’énergie. */
export function SectionHeading({
  index,
  label,
  title,
  titleId,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}
    >
      <p className="hud">{`// ${index} — ${label}`}</p>
      <h2
        id={titleId}
        className="font-display mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400">
          {description}
        </p>
      ) : null}
      <span
        className={cn(
          "mt-6 block h-px w-24 bg-gradient-to-r from-cyan-400/80 to-transparent",
          align === "center" &&
            "mx-auto bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent",
        )}
      />
    </Reveal>
  );
}
