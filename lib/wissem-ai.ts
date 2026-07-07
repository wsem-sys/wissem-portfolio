/**
 * WISSEM_AI — noyau cognitif local de l’assistant.
 * Moteur à règles : aucune requête réseau, aucune donnée collectée.
 */

export const AI_GREETING =
  "Salut ! 👋 Je suis WISSEM_AI, l’assistant personnel de Wissem Khlifi.\n\nPosez-moi une question : son parcours, ses projets, ses compétences… ou pourquoi vous devriez le recruter.";

const FALLBACK =
  "Hmm, cette requête sort de ma base de connaissances. 🤖\n\nJe suis calibré sur l’univers de Wissem. Essayez par exemple :\n« Qui est Wissem ? », « Quels sont ses projets ? », « Quelles sont ses compétences ? » ou « Pourquoi le recruter ? »";

type Rule = {
  keywords: string[];
  reply: string;
};

/** Normalise une question : minuscules + suppression des accents. */
function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/* L’ordre des règles compte : la première correspondance gagne. */
const RULES: Rule[] = [
  {
    keywords: ["bonjour", "bonsoir", "salut", "hello", "coucou", "hey"],
    reply:
      "Bonjour, humain ! 🛰️ Ici WISSEM_AI, systèmes nominaux.\n\nJe peux vous parler du parcours de Wissem, de ses projets, de ses compétences — ou vous expliquer pourquoi le recruter est une décision rationnelle.",
  },
  {
    keywords: ["merci", "thanks", "genial", "parfait"],
    reply:
      "Avec plaisir ! Si vous voulez aller plus loin, le centre de commandement (section Contact) est ouvert en bas de page. 🛰️",
  },
  {
    keywords: ["recrut", "embauch", "engager", "hire", "candidat"],
    reply:
      "Excellente question. 😎 Quatre raisons, analysées froidement :\n\n1. Polyvalent — il couvre tout le spectre : hardware, backend Java, frontend React, IA.\n2. Rigoureux — formation scientifique : il mesure, teste, prouve.\n3. Passionné — il code par obsession du futur, pas par obligation.\n4. En progression constante — sa roadmap est planifiée comme une mission spatiale.\n\nProbabilité qu’il dépasse vos attentes : 10 milliards de pour cent.",
  },
  {
    keywords: ["projet", "realisation", "github", "travaux", "construit", "cree"],
    reply:
      "Quelques expériences sorties de son laboratoire :\n\n• NOVA — assistant IA conversationnel (LLM, agents, RAG)\n• ORBIT API — API REST sécurisée (Spring Boot, PostgreSQL, Docker)\n• SENTINEL — boîte à outils d’audit cybersécurité\n• NEBULA UI — applications et dashboards React\n• HORIZON — ce portfolio 3D lui-même (Next.js 15, Three.js, GSAP)\n\nLa liste complète est dans la section Projets, juste au-dessus. 🚀",
  },
  {
    keywords: ["competence", "skill", "stack", "technolog", "maitrise", "langage", "outil"],
    reply:
      "Inventaire du laboratoire :\n\n• Frontend : React, TypeScript, JavaScript, HTML/CSS\n• Backend : Java, Spring Boot, Python, Node.js\n• Données : MySQL, PostgreSQL\n• IA : LLM, OpenAI API, agents autonomes, machine learning\n• Outils : Git, GitHub, Docker, Linux\n\nEt en R&D permanente : Next.js, Three.js, RAG… Il apprend une nouvelle technologie comme d’autres lisent le journal.",
  },
  {
    keywords: ["contact", "email", "mail", "joindre", "linkedin", "message", "telephone"],
    reply:
      "Canal de communication direct :\n\n📡 Email : wsem@outlook.fr\n\nVous pouvez aussi utiliser le centre de commandement (section Contact) ou ses liens GitHub / LinkedIn en bas de page. Réponse en moins de 24 h.",
  },
  {
    keywords: ["futur", "objectif", "roadmap", "vision", "ambition", "devenir", "plan"],
    reply:
      "Le plan de vol est affiché dans la section Roadmap :\n\nExpert Java → Architecte logiciel → IA avancée → AR/VR → Technologies spatiales.\n\nObjectif final : travailler sur les logiciels qui feront avancer l’humanité — littéralement.",
  },
  {
    keywords: ["passion", "espace", "science", "motive", "aime", "pourquoi il code"],
    reply:
      "La science est son moteur. L’espace, son cap. Le code, son outil.\n\nWissem est convaincu que la prochaine décennie appartiendra à ceux qui combinent logiciel et intelligence artificielle — et il s’y prépare méthodiquement, une expérience à la fois.",
  },
  {
    keywords: ["qui", "wissem", "profil", "presente", "parcours", "about"],
    reply:
      "Wissem Khlifi est un développeur Full-Stack & IA passionné par la science, l’espace et les technologies du futur.\n\nVenu de la maintenance informatique et d’une formation scientifique, il a une particularité : il comprend les machines de l’électron jusqu’au cloud. Il construit aujourd’hui des applications complètes (Java, Spring Boot, React, Python) et des systèmes intelligents à base de LLM et d’agents.\n\nSa devise : « Je code pour propulser l’humanité grâce à la science, l’IA et les technologies du futur. »",
  },
];

/** Retourne la réponse de l’assistant pour une question donnée. */
export function askWissemAI(question: string): string {
  const q = normalize(question);
  for (const rule of RULES) {
    if (rule.keywords.some((keyword) => q.includes(keyword))) {
      return rule.reply;
    }
  }
  return FALLBACK;
}
