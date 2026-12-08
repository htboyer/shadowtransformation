import { ArrowRight, ExternalLink, Network, ScanSearch, Users, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Breadcrumb, SiteShell } from "@/components/site/ContentLayout";
import { Button } from "@/components/ui/button";
import {
  COMPLEMENTARY_FORMATION_TOPICS,
  COROLLES_ANCHOR,
  COROLLES_APPROACH_URL,
  COROLLES_JOINT_TRAINING,
  PEDAGOGICAL_STEPS,
  PRIMARY_FORMATION_TOPICS,
  formationMailto,
} from "@/content/formations";
import { CONTACT_EMAIL } from "@/lib/site";

const topicIcons: Record<string, LucideIcon> = {
  diagnostic: ScanSearch,
  team: Users,
  ai: Network,
};

const textLinkClass =
  "rounded-sm text-sm text-ice-blue underline underline-offset-4 transition-colors hover:text-glacier focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const FormationsPage = () => (
  <SiteShell>
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
      <Breadcrumb items={[{ label: "Formations" }]} />

      <header className="mt-10 max-w-[74ch]">
        <p className="eyebrow">Formations · Transformation organisationnelle</p>
        <h1 className="mt-6 font-display text-3xl font-light leading-tight text-glacier sm:text-4xl lg:text-[44px]">
          Se former pour faire évoluer les organisations.
        </h1>
        <p className="mt-6 text-base leading-[1.75] text-muted-foreground lg:text-lg">
          Diagnostic organisationnel, dynamiques d’équipe, gouvernance et intelligence artificielle : des formations construites à partir de vos enjeux, pour renforcer votre capacité à décider et à agir.
        </p>
        <p className="mt-5 max-w-[70ch] text-sm leading-[1.75] text-muted-foreground">
          Pour les dirigeants, cadres, managers et responsables RH des entreprises, administrations, établissements publics et organisations de développement.
        </p>
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <Button asChild className="h-auto min-h-11 whitespace-normal px-6 py-3 text-left">
            <a href={formationMailto()}>
              Parlons de votre besoin de formation <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <a href="#thematiques" className={textLinkClass}>Explorer les thématiques</a>
        </div>
        <p className="mt-12 border-l border-ice-blue/40 pl-6 font-display text-lg font-light leading-relaxed text-glacier/90 lg:text-xl">
          Partir de votre réalité. Croiser les regards. Construire des façons d’agir.
        </p>
      </header>

      <section id="thematiques" aria-labelledby="thematiques-title" className="mt-20 scroll-mt-28 border-t border-hairline/60 pt-16">
        <div className="max-w-[70ch]">
          <p className="eyebrow">Trois points d’entrée</p>
          <h2 id="thematiques-title" className="mt-6 font-display text-2xl font-light leading-tight text-glacier lg:text-[34px]">
            Des compétences pour vos enjeux de transformation
          </h2>
          <p className="mt-6 text-base leading-[1.75] text-muted-foreground">
            Chaque thème peut faire l’objet d’une formation dédiée ou s’intégrer à un parcours construit avec vous.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRIMARY_FORMATION_TOPICS.map((topic) => {
            const Icon = topic.icon ? topicIcons[topic.icon] : ScanSearch;
            return (
              <article key={topic.id} className="flex min-w-0 flex-col rounded-md border border-border/60 bg-card/40 p-6 lg:p-7">
                <Icon className="h-6 w-6 shrink-0 text-ice-blue" aria-hidden="true" strokeWidth={1.5} />
                <h3 className="mt-6 font-display text-xl font-light leading-snug text-glacier">{topic.title}</h3>
                <p className="mt-5 text-sm leading-[1.75] text-muted-foreground">{topic.description}</p>
                <div className="mt-6 border-l border-ice-blue/35 pl-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ice-blue">Mise en pratique possible</p>
                  <p className="mt-2 text-sm leading-[1.7] text-muted-foreground">{topic.practice}</p>
                </div>
                <div className="mt-auto flex flex-col items-start gap-3 pt-7">
                  <a
                    href={formationMailto(topic.title)}
                    aria-label={`Échanger sur le sujet « ${topic.title} »`}
                    className={`${textLinkClass} inline-flex items-center gap-2`}
                  >
                    Échanger sur ce sujet <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  {topic.internalLink && (
                    <a href={topic.internalLink.href} className={`${textLinkClass} inline-flex items-center gap-2`}>
                      {topic.internalLink.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <section
          id={COROLLES_ANCHOR}
          aria-labelledby="dynamiques-equipe-corolles-title"
          className="mt-14 scroll-mt-28 rounded-lg border border-ice-blue/25 bg-petrol/10 p-7 sm:p-10 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">{COROLLES_JOINT_TRAINING.eyebrow}</p>
              <h2 id="dynamiques-equipe-corolles-title" className="mt-6 font-display text-2xl font-light leading-tight text-glacier lg:text-[34px]">
                {COROLLES_JOINT_TRAINING.title}
              </h2>
              <p className="mt-6 text-base leading-[1.75] text-muted-foreground">
                {COROLLES_JOINT_TRAINING.description}
              </p>
            </div>
            <p className="border-l border-ice-blue/35 pl-5 text-sm leading-[1.8] text-glacier/90 lg:col-span-5 lg:self-center">
              {COROLLES_JOINT_TRAINING.dimensions}
            </p>
          </div>

          <div className="mt-10 border-t border-ice-blue/20 pt-8">
            <h3 className="font-display text-lg font-light text-glacier">{COROLLES_JOINT_TRAINING.examplesLabel}</h3>
            <ol className="mt-7 grid gap-7 md:grid-cols-3 md:gap-8">
              {COROLLES_JOINT_TRAINING.examples.map((example, index) => (
                <li key={example.title} className="border-t border-hairline/70 pt-5">
                  <span className="step-number text-xs" aria-hidden="true">0{index + 1}</span>
                  <h4 className="mt-3 font-display text-base font-light leading-snug text-glacier">{example.title}</h4>
                  <p className="mt-3 text-sm leading-[1.75] text-muted-foreground">{example.description}</p>
                </li>
              ))}
            </ol>
            <p className="mt-7 text-sm leading-[1.75] text-glacier/85">{COROLLES_JOINT_TRAINING.format}</p>
          </div>

          <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center">
            <Button asChild className="h-auto min-h-11 whitespace-normal px-6 py-3 text-left">
              <a href={formationMailto(COROLLES_JOINT_TRAINING.mailTopic)}>
                {COROLLES_JOINT_TRAINING.ctaLabel} <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <a
              href={COROLLES_APPROACH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${textLinkClass} inline-flex items-center gap-2`}
            >
              {COROLLES_JOINT_TRAINING.externalLinkLabel}
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          </div>
        </section>

        <div className="mt-20 max-w-[76ch]">
          <h2 className="font-display text-2xl font-light leading-tight text-glacier lg:text-[30px]">
            Élargir le champ, selon vos besoins
          </h2>
          <ul className="mt-8 divide-y divide-hairline/70 border-y border-hairline/70">
            {COMPLEMENTARY_FORMATION_TOPICS.map((topic, index) => (
              <li key={topic.id} className="grid gap-3 py-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-8">
                <h3 className="font-display text-base font-light leading-relaxed text-glacier">
                  <span className="mr-3 text-xs text-ice-blue/70" aria-hidden="true">0{index + 4}</span>
                  {topic.title}
                </h3>
                <p className="text-sm leading-[1.75] text-muted-foreground">{topic.description}</p>
              </li>
            ))}
          </ul>
          <a href={formationMailto()} className={`${textLinkClass} mt-7 inline-block`}>
            Construire un parcours autour de ces sujets
          </a>
        </div>
      </section>

      <section aria-labelledby="demarche-formation-title" className="mt-20 border-t border-hairline/60 pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow">Démarche pédagogique</p>
            <h2 id="demarche-formation-title" className="mt-6 font-display text-2xl font-light leading-tight text-glacier lg:text-[34px]">
              Apprendre à partir de situations réelles
            </h2>
            <p className="mt-6 text-base leading-[1.75] text-muted-foreground">
              Les apports méthodologiques prennent sens lorsqu’ils éclairent une difficulté rencontrée, une décision à prendre ou une pratique à faire évoluer. La formation articule des repères, l’analyse de cas, des échanges entre pairs et des mises en pratique.
            </p>
          </div>
          <ol className="space-y-7 lg:col-span-6 lg:col-start-7">
            {PEDAGOGICAL_STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-5">
                <span className="step-number mt-1 w-7 shrink-0 text-sm" aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3 className="font-display text-lg font-light text-glacier">{step.title}</h3>
                  <p className="mt-2 text-sm leading-[1.75] text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="modalites-formation-title" className="mt-20 border-y border-hairline/60 py-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow">Modalités</p>
            <h2 id="modalites-formation-title" className="mt-6 font-display text-2xl font-light leading-tight text-glacier lg:text-[34px]">
              Un format construit avec vous
            </h2>
            <p className="mt-6 text-base leading-[1.75] text-muted-foreground">
              Une formation pour une équipe, un séminaire de cadres ou un parcours progressif : le contenu, la durée et les modalités se définissent selon votre contexte. Présentiel, distanciel ou format hybride peuvent être envisagés, en France et à l’international.
            </p>
          </div>
          <div className="space-y-5 border-l border-ice-blue/30 pl-6 text-sm leading-[1.75] text-muted-foreground lg:col-span-5 lg:self-center">
            <p>Formations professionnelles non certifiantes. Programme, modalités pédagogiques et proposition financière établis après échange sur votre besoin.</p>
            <p>Vous avez un besoin d’adaptation ou d’accessibilité ? Parlons-en dès le premier échange.</p>
          </div>
        </div>
      </section>

      <section id="contact-formation" aria-labelledby="contact-formation-title" className="mt-20 scroll-mt-28 rounded-lg border border-ice-blue/30 bg-petrol/10 p-7 sm:p-10 lg:p-12">
        <div className="max-w-[70ch]">
          <p className="eyebrow">Votre besoin</p>
          <h2 id="contact-formation-title" className="mt-6 font-display text-2xl font-light leading-tight text-glacier lg:text-[34px]">
            Quel sujet souhaitez-vous faire avancer ?
          </h2>
          <p className="mt-6 text-base leading-[1.75] text-muted-foreground">
            Indiquez-nous votre organisation, le sujet qui vous intéresse, le public concerné et votre contexte. Nous pourrons préciser ensemble le format pertinent.
          </p>
          <Button asChild className="mt-8 h-auto min-h-11 whitespace-normal px-6 py-3 text-left">
            <a href={formationMailto()}>
              Échanger sur une formation <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <p className="mt-6 text-sm text-muted-foreground">
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${textLinkClass} inline-block max-w-full break-words`}>
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
        <nav aria-label="Pour aller plus loin" className="mt-10 border-t border-hairline/60 pt-6">
          <ul className="flex flex-col items-start gap-3 text-sm">
            <li><Link to="/diagnostic-organisationnel/" className={textLinkClass}>Notre approche du diagnostic organisationnel</Link></li>
            <li><Link to="/accompagnement-transformation-ia/" className={textLinkClass}>Accompagner une transformation avec l’IA</Link></li>
          </ul>
        </nav>
      </section>
    </div>
  </SiteShell>
);

export default FormationsPage;
