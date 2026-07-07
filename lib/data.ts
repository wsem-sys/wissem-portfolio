import {
  Atom,
  Bot,
  Braces,
  BrainCircuit,
  Code,
  Coffee,
  Cpu,
  Database,
  FlaskConical,
  Globe,
  GraduationCap,
  Headset,
  Layers,
  Network,
  Rocket,
  ScanEye,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { SITE } from "@/lib/site";

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "À propos", href: "#a-propos" },
  { label: "Compétences", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "WISSEM AI", href: "#wissem-ai" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Contact", href: "#contact" },
];

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const ROLES = [
  "FULL-STACK DEVELOPER",
  "AI BUILDER",
  "FUTURE ENGINEER",
  "TECH EXPLORER",
  "SCIENCE ENTHUSIAST",
];

export const HERO_TAGLINE =
  "Je conçois des applications complètes et des systèmes intelligents — du backend Java aux agents IA — avec une obsession : construire dès aujourd’hui les technologies de demain.";

/* ------------------------------------------------------------------ */
/* À propos                                                            */
/* ------------------------------------------------------------------ */

export const QUOTE =
  "Je code pour propulser l’humanité grâce à la science, l’intelligence artificielle et les technologies du futur.";

export const BIO: string[] = [
  "Curieux depuis toujours, j’ai commencé par démonter des ordinateurs avant d’apprendre à les programmer. Formé aux sciences puis à la maintenance informatique, j’ai choisi le développement logiciel pour une raison simple : c’est l’outil le plus puissant jamais inventé pour transformer une idée en réalité.",
  "Aujourd’hui, je construis des applications full-stack robustes et j’explore l’intelligence artificielle — LLM, agents autonomes, machine learning — avec la rigueur d’un ingénieur et l’enthousiasme d’un scientifique. Mon moteur : comprendre comment tout fonctionne, puis le reconstruire en mieux.",
];

export type Stat = {
  label: string;
  value?: number;
  suffix?: string;
  infinity?: boolean;
};

export const STATS: Stat[] = [
  { value: 30, suffix: "+", label: "Projets réalisés" },
  { value: 6000, suffix: "+", label: "Heures de développement" },
  { value: 20, suffix: "+", label: "Technologies apprises" },
  { infinity: true, label: "Objectifs futurs" },
];

export type TimelineEntry = {
  code: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const TIMELINE: TimelineEntry[] = [
  {
    code: "LOG_01",
    title: "Premiers contacts",
    description:
      "Découverte de l’informatique par le hardware : démonter, comprendre, réparer, recommencer.",
    icon: Cpu,
  },
  {
    code: "LOG_02",
    title: "Formation scientifique",
    description:
      "Études scientifiques : méthode, logique et rigueur expérimentale appliquées à tout.",
    icon: GraduationCap,
  },
  {
    code: "LOG_03",
    title: "Maintenance informatique",
    description:
      "Diagnostic de systèmes complets, du matériel au logiciel : comprendre les machines de l’intérieur.",
    icon: Wrench,
  },
  {
    code: "LOG_04",
    title: "Développement logiciel",
    description:
      "Java, web full-stack, bases de données : de réparateur de machines à créateur de logiciels.",
    icon: Code,
  },
  {
    code: "LOG_05",
    title: "Intelligence artificielle",
    description:
      "LLM, agents, API OpenAI : construire des systèmes qui raisonnent, cherchent et agissent.",
    icon: BrainCircuit,
  },
  {
    code: "LOG_06",
    title: "Cap sur le futur",
    description:
      "Architecture logicielle, AR/VR, technologies spatiales : la suite du plan est déjà écrite.",
    icon: Rocket,
  },
];

/* ------------------------------------------------------------------ */
/* Compétences                                                         */
/* ------------------------------------------------------------------ */

export type Skill = { name: string; level?: number };

export type SkillModule = {
  module: string;
  name: string;
  status: string;
  icon: LucideIcon;
  skills: Skill[];
};

export const SKILL_MODULES: SkillModule[] = [
  {
    module: "01",
    name: "Frontend",
    status: "CALIBRÉ",
    icon: Atom,
    skills: [
      { name: "React", level: 90 },
      { name: "JavaScript", level: 92 },
      { name: "TypeScript", level: 85 },
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
    ],
  },
  {
    module: "02",
    name: "Backend",
    status: "CALIBRÉ",
    icon: Server,
    skills: [
      { name: "Java", level: 88 },
      { name: "Spring Boot", level: 84 },
      { name: "Python", level: 86 },
      { name: "Node.js", level: 78 },
    ],
  },
  {
    module: "03",
    name: "Bases de données",
    status: "CALIBRÉ",
    icon: Database,
    skills: [
      { name: "MySQL", level: 85 },
      { name: "PostgreSQL", level: 80 },
    ],
  },
  {
    module: "04",
    name: "Outils & systèmes",
    status: "CALIBRÉ",
    icon: Terminal,
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 90 },
      { name: "Docker", level: 74 },
      { name: "Linux", level: 84 },
    ],
  },
  {
    module: "05",
    name: "Intelligence artificielle",
    status: "CALIBRÉ",
    icon: BrainCircuit,
    skills: [
      { name: "LLM", level: 85 },
      { name: "OpenAI API", level: 88 },
      { name: "Agents IA", level: 82 },
      { name: "Machine Learning", level: 72 },
    ],
  },
  {
    module: "06",
    name: "R&D — Laboratoire",
    status: "EN EXPÉRIMENTATION",
    icon: FlaskConical,
    skills: [
      { name: "Next.js" },
      { name: "Three.js" },
      { name: "WebGL" },
      { name: "RAG" },
      { name: "Spring AI" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Projets                                                             */
/* ------------------------------------------------------------------ */

export type ProjectAccent =
  | "cyan"
  | "sky"
  | "emerald"
  | "rose"
  | "violet"
  | "blue"
  | "amber";

export type Project = {
  code: string;
  name: string;
  tagline: string;
  description: string;
  challenge: string;
  stack: string[];
  icon: LucideIcon;
  accent: ProjectAccent;
  github?: string;
  demo?: string;
  featured?: boolean;
};

/* TODO : pointez `github` / `demo` vers les dépôts et démos réels. */
export const PROJECTS: Project[] = [
  {
    code: "PRJ-01",
    name: "NOVA",
    tagline: "Assistant IA conversationnel",
    description:
      "Un assistant personnel propulsé par LLM : compréhension du langage naturel, mémoire contextuelle et outils connectés. Conçu comme un copilote du quotidien, capable de raisonner, chercher et agir.",
    challenge:
      "Orchestrer plusieurs agents spécialisés tout en gardant des réponses rapides et fiables.",
    stack: ["Python", "OpenAI API", "Agents IA", "RAG", "FastAPI"],
    icon: Bot,
    accent: "cyan",
    github: SITE.github,
    featured: true,
  },
  {
    code: "PRJ-02",
    name: "HORIZON",
    tagline: "Ce portfolio — une expérience 3D",
    description:
      "Le site que vous explorez : univers cosmique interactif, cœur holographique en WebGL, assistant IA intégré et animations cinématiques à 60 FPS.",
    challenge:
      "Maintenir 60 FPS avec un rendu 3D temps réel et des animations en cascade.",
    stack: ["Next.js 15", "TypeScript", "Three.js", "GSAP", "Tailwind CSS"],
    icon: Globe,
    accent: "sky",
    github: SITE.github,
    demo: "/",
  },
  {
    code: "PRJ-03",
    name: "PYLAB",
    tagline: "Laboratoire d’applications Python",
    description:
      "Scripts et outils d’automatisation, analyse de données, bots et utilitaires en ligne de commande : le terrain d’expérimentation permanent.",
    challenge:
      "Transformer des tâches manuelles répétitives en pipelines entièrement automatisés.",
    stack: ["Python", "Pandas", "CLI", "Automatisation"],
    icon: FlaskConical,
    accent: "emerald",
    github: SITE.github,
  },
  {
    code: "PRJ-04",
    name: "SENTINEL",
    tagline: "Outils de cybersécurité défensive",
    description:
      "Boîte à outils d’audit : cartographie réseau, détection de services exposés et rapports de vulnérabilités pour sécuriser ses propres systèmes.",
    challenge:
      "Analyser un réseau local complet sans générer de faux positifs.",
    stack: ["Python", "Nmap", "Réseaux", "Linux"],
    icon: ShieldCheck,
    accent: "rose",
    github: SITE.github,
  },
  {
    code: "PRJ-05",
    name: "NEBULA UI",
    tagline: "Applications React",
    description:
      "Collection d’interfaces React : dashboards interactifs, composants réutilisables et design systems, avec un focus performance et accessibilité.",
    challenge:
      "Construire des composants génériques réellement réutilisables d’un projet à l’autre.",
    stack: ["React", "TypeScript", "Vite", "CSS"],
    icon: Atom,
    accent: "violet",
    github: SITE.github,
  },
  {
    code: "PRJ-06",
    name: "ORBIT API",
    tagline: "API REST sécurisée",
    description:
      "API REST complète : authentification JWT, architecture en couches, documentation OpenAPI et déploiement conteneurisé.",
    challenge:
      "Concevoir une architecture claire qui reste simple à faire évoluer.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Docker", "JWT"],
    icon: Network,
    accent: "blue",
    github: SITE.github,
  },
  {
    code: "PRJ-07",
    name: "JAVAFORGE",
    tagline: "Projets Java",
    description:
      "Applications desktop, algorithmes, structures de données et gestion de bases de données — le socle de ma rigueur d’ingénieur.",
    challenge:
      "Appliquer les design patterns au bon endroit, sans sur-ingénierie.",
    stack: ["Java", "POO", "JavaFX", "MySQL"],
    icon: Coffee,
    accent: "amber",
    github: SITE.github,
  },
];

/* ------------------------------------------------------------------ */
/* Roadmap                                                             */
/* ------------------------------------------------------------------ */

export type RoadmapStatus =
  | "EN COURS"
  | "EN PRÉPARATION"
  | "PLANIFIÉ"
  | "HORIZON";

export type RoadmapPhase = {
  phase: string;
  title: string;
  description: string;
  status: RoadmapStatus;
  icon: LucideIcon;
};

export const ROADMAP: RoadmapPhase[] = [
  {
    phase: "01",
    title: "Expert Java",
    description:
      "Maîtrise avancée de l’écosystème : JVM, Spring, tests, design patterns et performance.",
    status: "EN COURS",
    icon: Coffee,
  },
  {
    phase: "02",
    title: "Architecte logiciel",
    description:
      "Systèmes distribués, clean architecture, scalabilité et décisions techniques structurantes.",
    status: "EN PRÉPARATION",
    icon: Layers,
  },
  {
    phase: "03",
    title: "IA avancée",
    description:
      "Agents autonomes, fine-tuning, RAG et machine learning appliqués à des produits réels.",
    status: "EN COURS",
    icon: BrainCircuit,
  },
  {
    phase: "04",
    title: "Réalité augmentée",
    description:
      "Superposer l’information au monde réel : WebXR, vision par ordinateur, interfaces spatiales.",
    status: "PLANIFIÉ",
    icon: ScanEye,
  },
  {
    phase: "05",
    title: "Réalité virtuelle",
    description:
      "Construire des mondes immersifs : moteurs 3D, interactions naturelles, présence.",
    status: "PLANIFIÉ",
    icon: Headset,
  },
  {
    phase: "06",
    title: "Ingénieur logiciel senior",
    description:
      "Leadership technique : mentorat, revues de code, qualité et vision produit.",
    status: "EN PRÉPARATION",
    icon: Braces,
  },
  {
    phase: "07",
    title: "Technologies spatiales",
    description:
      "Contribuer aux logiciels d’exploration : simulation, télémétrie, systèmes embarqués.",
    status: "HORIZON",
    icon: Rocket,
  },
];

/* ------------------------------------------------------------------ */
/* WISSEM AI                                                           */
/* ------------------------------------------------------------------ */

export const AI_SUGGESTIONS = [
  "Qui est Wissem ?",
  "Quels sont ses projets ?",
  "Quelles sont ses compétences ?",
  "Pourquoi recruter Wissem ?",
];
