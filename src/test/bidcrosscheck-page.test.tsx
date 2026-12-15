import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import BidCrossCheckPage from "@/pages/BidCrossCheckPage";
import ToolsPage from "@/pages/ToolsPage";
import { BIDCROSSCHECK_PATH } from "@/content/tools";

const renderPage = (page: ReactNode) => render(<MemoryRouter>{page}</MemoryRouter>);

describe("fiche publique BidCrossCheck", () => {
  it("annonce la préparation de l’outil et la fermeture des essais et commandes", () => {
    renderPage(<BidCrossCheckPage />);
    expect(screen.getByText("En préparation")).toBeInTheDocument();
    expect(screen.getByText("Un outil de relecture des dossiers d’appel d’offres. Les essais et commandes ne sont pas ouverts.")).toBeInTheDocument();
    expect(screen.queryByText("Offre ouverte")).not.toBeInTheDocument();
  });

  it("conserve l’analyse sur le serveur interne et la validation finale humaine", () => {
    renderPage(<BidCrossCheckPage />);
    expect(screen.getByText("Vos dossiers sont analysés sur votre serveur interne.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Une validation finale humaine" })).toBeInTheDocument();
  });

  it("ne présente ni téléchargement, ni lien commercial ou CGV, ni estimation chiffrée", () => {
    const { container } = renderPage(<BidCrossCheckPage />);
    const article = container.querySelector("article");
    expect(article).not.toBeNull();
    expect(article!.querySelector("a[download]")).toBeNull();
    expect(article!.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(article!.querySelector('a[href*="/cgv"]')).toBeNull();
    expect(article!.querySelector('a[href$=".pdf"]')).toBeNull();
    expect(screen.queryByText(/Performances attendues/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Essai gratuit/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Choisir une formule/)).not.toBeInTheDocument();
    expect(screen.queryByText(/250 €|99 %|90 %/)).not.toBeInTheDocument();
  });
});

describe("catalogue public Nos outils", () => {
  it("place Resonance en premier avec son accès, son prix et sa destination exacts", () => {
    renderPage(<ToolsPage />);
    const resonance = screen.getByRole("heading", { name: "Resonance" });
    const bidcrosscheck = screen.getByRole("heading", { name: "BidCrossCheck" });
    expect(resonance.compareDocumentPosition(bidcrosscheck) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByText("Dix-huit questions pour comprendre ce qui nourrit ton élan professionnel et choisir une première action concrète. Accès 30 jours · 39 € TTC en un paiement.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Découvrir Resonance" })).toHaveAttribute("href", "https://app-resonance.shadowtransformation.fr/achat");
  });

  it("présente BidCrossCheck en préparation avec son lien informatif", () => {
    renderPage(<ToolsPage />);
    expect(screen.getByText("En préparation")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Découvrir BidCrossCheck" })).toHaveAttribute("href", BIDCROSSCHECK_PATH);
    expect(screen.queryByText(/seule offre ouverte/i)).not.toBeInTheDocument();
  });

  it("conserve les trois autres cartes sans doublon Resonance", () => {
    renderPage(<ToolsPage />);
    expect(screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)).toEqual([
      "M1 Diagnostic",
      "M2 Lecture organisationnelle et élan vital",
      "Livrets IA et moi",
    ]);
    expect(screen.getAllByRole("heading", { name: "Resonance" })).toHaveLength(1);
  });
});
