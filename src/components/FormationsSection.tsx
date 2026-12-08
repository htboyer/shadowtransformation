import { ArrowRight, Network, ScanSearch, Users, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  COROLLES_ANCHOR,
  FORMATIONS_PATH,
  HOME_FORMATION_HIGHLIGHTS,
  formationMailto,
} from "@/content/formations";

const highlightIcons: Record<string, LucideIcon> = {
  diagnostic: ScanSearch,
  team: Users,
  ai: Network,
};

const textLinkClass =
  "rounded-sm text-sm text-ice-blue underline underline-offset-4 transition-colors hover:text-glacier focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const FormationsSection = () => (
  <section
    id="formations"
    aria-labelledby="formations-invitation-title"
    className="relative scroll-mt-24 border-t border-hairline/60"
  >
    <div className="mx-auto max-w-6xl px-6 py-24 lg:px-10 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow">Formations</p>
          <h2
            id="formations-invitation-title"
            className="mt-6 font-display text-3xl font-light leading-tight text-glacier lg:text-4xl"
          >
            Développer les compétences qui font avancer la transformation
          </h2>
          <p className="mt-6 text-base leading-[1.75] text-muted-foreground lg:text-lg">
            Diagnostic organisationnel, dynamiques d’équipe, intégration de l’IA : des formations sur mesure pour renforcer votre capacité à décider, à coopérer et à agir dans la durée.
          </p>

          <div className="mt-8 border-l border-ice-blue/35 pl-5">
            <p className="text-sm leading-[1.75] text-glacier/90">
              Pour les dynamiques d’équipe, Shadow Transformation et LeadToBloom proposent des modules de formation conjoints.
            </p>
            <a
              href={`${FORMATIONS_PATH}#${COROLLES_ANCHOR}`}
              className={`${textLinkClass} mt-3 inline-flex items-center gap-2`}
            >
              Explorer les modules avec LeadToBloom <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap">
            <Button asChild className="h-auto min-h-11 whitespace-normal px-6 py-3 text-left">
              <Link to={FORMATIONS_PATH}>
                Découvrir les formations <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-auto min-h-11 whitespace-normal border-ice-blue/35 px-6 py-3 text-left text-glacier hover:border-ice-blue/70"
            >
              <a href={formationMailto()}>Parlons de votre besoin</a>
            </Button>
          </div>
        </div>

        <ul className="divide-y divide-hairline/70 self-center border-y border-hairline/70 lg:col-span-6 lg:col-start-7">
          {HOME_FORMATION_HIGHLIGHTS.map((highlight) => {
            const Icon = highlightIcons[highlight.icon];
            return (
              <li key={highlight.title} className="flex gap-5 py-7 first:pt-0 last:pb-0 lg:py-8 lg:first:pt-0 lg:last:pb-0">
                <Icon className="mt-1 h-6 w-6 shrink-0 text-ice-blue" strokeWidth={1.4} aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-light leading-snug text-glacier">{highlight.title}</h3>
                  <p className="mt-2 text-sm leading-[1.75] text-muted-foreground">{highlight.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </section>
);

export default FormationsSection;
