import { CONTACT_EMAIL } from "@/lib/site";

export const FORMATIONS_PATH = "/formations/";
export const COROLLES_ANCHOR = "dynamiques-equipe-corolles";
export const COROLLES_APPROACH_URL = "https://leadtobloom.com/nos-services/";

export type FormationTopic = {
  id: string;
  title: string;
  description: string;
  practice?: string;
  icon?: "diagnostic" | "team" | "ai";
  internalLink?: {
    label: string;
    href: string;
  };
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
    title: "Faire progresser les dynamiques d’équipe avec COROLLES®",
    description:
      "Des modules de formation conjoints avec LeadToBloom pour comprendre les modes de fonctionnement de votre collectif, mettre les écarts de perception en discussion et faire évoluer vos pratiques de coopération. L’approche COROLLES® apporte une lecture de l’équipe reliée aux enjeux de transformation de votre organisation.",
    practice:
      "Une lecture partagée des dynamiques de l’équipe et des engagements concrets à expérimenter ensemble.",
    icon: "team",
    internalLink: {
      label: "Découvrir les modules conjoints",
      href: `#${COROLLES_ANCHOR}`,
    },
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

export const COROLLES_JOINT_TRAINING = {
  eyebrow: "Shadow Transformation × LeadToBloom",
  title: "Des formations conjointes pour mieux coopérer et agir ensemble",
  description:
    "Nous associons la lecture organisationnelle de Shadow Transformation à l’approche COROLLES® de LeadToBloom pour travailler sur les situations que vivent vos équipes : priorités difficiles à partager, rôles à clarifier, tensions récurrentes ou coopération entre services. Les modules se construisent avec vous, à partir de votre contexte et des apprentissages recherchés.",
  dimensions:
    "L’approche COROLLES® relie quatre dimensions — Cap, Collectif, Clients et Cadre — pour éclairer le fonctionnement de l’équipe et ses relations avec son environnement.",
  examplesLabel: "Exemples de modules à construire ensemble",
  examples: [
    {
      title: "Lire les dynamiques de son équipe",
      description:
        "Croiser les perceptions, identifier les appuis et les tensions, construire une compréhension partagée du fonctionnement collectif.",
    },
    {
      title: "Clarifier le cap et les règles de coopération",
      description:
        "Mettre en discussion les priorités, les rôles, les décisions et les interfaces entre services à partir de situations concrètes.",
    },
    {
      title: "Faire évoluer les pratiques collectives dans la durée",
      description:
        "Choisir des expérimentations, poser des engagements réalistes, organiser le retour d’expérience et ajuster ensemble les modes de travail.",
    },
  ],
  format: "Un module ciblé ou un parcours progressif, selon les besoins de votre collectif.",
  ctaLabel: "Construire une formation d’équipe",
  mailTopic: "Dynamiques d’équipe — COROLLES® avec LeadToBloom",
  externalLinkLabel: "Découvrir l’approche COROLLES® chez LeadToBloom",
} as const;

export const HOME_FORMATION_HIGHLIGHTS = [
  {
    title: "Piloter un diagnostic",
    description: "Cadrer la démarche et croiser les points de vue.",
    icon: "diagnostic",
  },
  {
    title: "Faire progresser le collectif",
    description: "Travailler les dynamiques d’équipe avec l’approche COROLLES® de LeadToBloom.",
    icon: "team",
  },
  {
    title: "Intégrer l’IA avec méthode",
    description: "Choisir les usages et préparer leur adoption.",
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
