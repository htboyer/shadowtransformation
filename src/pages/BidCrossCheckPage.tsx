import { FileCheck2, Server } from "lucide-react";
import { Breadcrumb, SiteShell } from "@/components/site/ContentLayout";
import { TOOLS_PATH } from "@/content/tools";

const reviews = [
  { title: "TDR", text: "Relire les termes de référence, les pièces applicables, les attentes et les critères à respecter." },
  { title: "Méthodologie", text: "Rapprocher la méthode proposée des objectifs, des résultats attendus et des livrables annoncés." },
  { title: "Planning et mobilisation", text: "Examiner le calendrier, les dépendances et les charges des experts, puis leur cohérence avec les moyens prévus." },
  { title: "CV", text: "Rapprocher les profils des exigences et identifier les qualifications, expériences ou justificatifs qui restent à vérifier." },
  { title: "Offre financière", text: "Relire les calculs et rapprocher le chiffrage des engagements techniques et de la mobilisation." },
  { title: "Devis interne · facultatif", text: "Si vous l’ajoutez à la revue, rapprocher le prix soumis du devis interne et relire les coûts, commissions et marges." },
];

const BidCrossCheckPage = () => (
  <SiteShell>
    <article className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
      <Breadcrumb items={[{ label: "Nos outils", href: TOOLS_PATH }, { label: "BidCrossCheck" }]} />
      <header className="mt-10">
        <p className="eyebrow">En préparation</p>
        <h1 className="mt-6 break-words font-display text-3xl font-light leading-tight text-glacier lg:text-[44px]">BidCrossCheck</h1>
        <p className="mt-3 font-display text-base text-ice-blue">by Shadow Transformation</p>
        <p className="mt-6 max-w-[70ch] text-base leading-[1.75] text-muted-foreground lg:text-lg">
          Un outil de relecture des dossiers d’appel d’offres. Les essais et commandes ne sont pas ouverts.
        </p>
        <p className="mt-6 border-l-2 border-ice-blue/60 pl-5 font-display text-xl font-light leading-snug text-glacier lg:text-2xl">
          Vos dossiers sont analysés sur votre serveur interne.
        </p>
      </header>

      <section aria-labelledby="revue-title" className="mt-16 border-t border-hairline pt-10">
        <p className="eyebrow">Le périmètre de la revue</p>
        <h2 id="revue-title" className="mt-6 font-display text-2xl font-light text-glacier lg:text-[34px]">Des pièces rapprochées, des décisions éclairées</h2>
        <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
          {reviews.map((review) => (
            <li key={review.title} className="border-l border-ice-blue/40 pl-5">
              <h3 className="font-display text-lg font-medium text-glacier">{review.title}</h3>
              <p className="mt-3 text-base leading-[1.75] text-muted-foreground">{review.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="maitrise-title" className="mt-16 border-t border-hairline pt-10">
        <h2 id="maitrise-title" className="font-display text-2xl font-light text-glacier lg:text-[34px]">L’analyse chez vous. La décision vous appartient.</h2>
        <div className="mt-8 max-w-[70ch]">
          <p className="text-base leading-[1.75] text-muted-foreground">
            Votre DSI installe BidCrossCheck sur le serveur du bureau d’études. Depuis leur navigateur, les collaborateurs habilités accèdent à l’application sur l’intranet. Les pièces sont transférées au serveur interne pour l’analyse ; le rapport revient au poste de l’utilisateur. Les DAO, CV, budgets et rapports restent dans votre environnement.
          </p>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <Server className="h-6 w-6 text-ice-blue" aria-hidden="true" strokeWidth={1.5} />
            <h3 className="mt-4 font-display text-lg font-medium text-glacier">Aucune pièce d’offre à transmettre</h3>
            <p className="mt-3 text-base leading-[1.75] text-muted-foreground">L’analyse est prévue dans votre environnement interne. Aucune pièce d’offre n’est à transmettre par courriel à Shadow Transformation.</p>
          </div>
          <div>
            <FileCheck2 className="h-6 w-6 text-ice-blue" aria-hidden="true" strokeWidth={1.5} />
            <h3 className="mt-4 font-display text-lg font-medium text-glacier">Une validation finale humaine</h3>
            <p className="mt-3 text-base leading-[1.75] text-muted-foreground">Les constats servent à la relecture et aux arbitrages de votre équipe. La recevabilité, les choix de profils, les engagements et le prix restent à vérifier et à valider par les personnes responsables de l’offre.</p>
          </div>
        </div>
      </section>
    </article>
  </SiteShell>
);

export default BidCrossCheckPage;
