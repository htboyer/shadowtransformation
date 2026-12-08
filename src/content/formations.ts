import { CONTACT_EMAIL } from "@/lib/site";

export const FORMATIONS_PATH = "/formations/";

export type FormationTopic = {
  id: string;
  title: string;
  description: string;
  practice?: string;
  icon?: "diagnostic" | "team" | "ai";
};

export const PRIMARY_FORMATION_TOPICS: readonly FormationTopic[] = [
  {
    id: "diagnostic-organisationnel",
    title: "Piloter un diagnostic organisationnel",
    description:
      "Cadrer la démarche, recueillir et croiser les points de vue, analyser les rôles, les processus et les décisions. Apprendre à distinguer faits, perceptions et hypothèses pour formuler des priorités utiles.",
    practice: "Une trame de diagnostic et une première lecture des priorités de votre organisation.",
    icon: "diagnostic",
  },
  {
    id: "dynamiques-equipe",
    title: "Faire progresser les dynamiques d’équipe",
    description:
      "Comprendre ce qui soutient ou freine la coopération, mettre les tensions au travail et clarifier les règles du collectif. Relier les motivations, les relations et les façons de travailler.",
    practice: "Une cartographie des coopérations et des engagements d’équipe à expérimenter.",
    icon: "team",
  },
  {
    id: "strategie-ia",
    title: "Construire une stratégie d’intégration de l’IA",
    description:
      "Choisir des usages qui répondent à de vrais besoins, examiner leurs effets sur le travail et définir les conditions d’une adoption maîtrisée : données, responsabilités, vérification humaine et compétences.",
    practice: "Des cas d’usage priorisés et une feuille de route d’expérimentation.",
    icon: "ai",
  },
] as const;

export const COMPLEMENTARY_FORMATION_TOPICS: readonly FormationTopic[] = [
  {
    id: "transformation-duree",
    title: "Piloter une transformation dans la durée",
    description:
      "Relier les orientations stratégiques aux capacités réelles de l’organisation, choisir les priorités et ajuster la trajectoire à partir du terrain.",
  },
  {
    id: "gouvernance-roles-decisions",
    title: "Clarifier la gouvernance, les rôles et les décisions",
    description:
      "Identifier qui décide, qui contribue et comment les arbitrages se font ; améliorer les interfaces entre services.",
  },
  {
    id: "leadership-changement",
    title: "Exercer son leadership en période de changement",
    description:
      "Donner du sens, écouter les désaccords, adapter sa communication et soutenir l’engagement des équipes.",
  },
  {
    id: "metiers-competences",
    title: "Anticiper l’évolution des métiers et des compétences",
    description:
      "Repérer les compétences à développer, organiser la transmission des savoirs et construire un plan de développement adapté.",
  },
  {
    id: "evaluation-effets",
    title: "Évaluer les effets d’une transformation",
    description:
      "Définir des résultats attendus, choisir des indicateurs utiles et organiser le retour d’expérience pour ajuster l’action.",
  },
] as const;

export const PEDAGOGICAL_STEPS = [
  {
    title: "Cadrer votre besoin",
    description: "Préciser le contexte, les participants et les compétences à travailler.",
  },
  {
    title: "Travailler sur vos situations",
    description: "Mobiliser des cas concrets et confronter les points de vue dans un cadre de travail explicite.",
  },
  {
    title: "Préparer la mise en application",
    description: "Identifier ce qui pourra être essayé au retour dans l’organisation et comment en apprécier les effets.",
  },
] as const;

const FORMATION_BODY = [
  "Bonjour,",
  "",
  "Je souhaite échanger au sujet d’une formation.",
  "Organisation :",
  "Sujet ou besoin :",
  "Public concerné :",
  "Contexte et période envisagée :",
  "",
  "Cordialement,",
].join("\n");

/** Ouvre le logiciel de messagerie du visiteur ; le site n’envoie aucun courriel. */
export const formationMailto = (topic?: string) => {
  const subject = topic ? `Formation — ${topic}` : "Projet de formation — Shadow Transformation";
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(FORMATION_BODY)}`;
};
