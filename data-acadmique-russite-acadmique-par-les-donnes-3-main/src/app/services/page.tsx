"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight">Services</h1>
        <p className="mt-4 text-muted-foreground">
          De la méthodologie de recherche à l'analyse et la visualisation des données, en passant par la rédaction et l'interprétation des résultats.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/contact">Réserver une consultation</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/about">En savoir plus</Link>
          </Button>
        </div>
      </section>

      {/* Core pillars */}
      <section className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Méthodologie", desc: "Design, problématique, hypothèses, échantillonnage et protocole." },
          { title: "Analyse", desc: "Descriptif, inférentiel, PLS-SEM, séries temporelles, qualitatif." },
          { title: "Rédaction", desc: "Structure IMRAD, normes de citation, mise en forme et interprétation." },
          { title: "Visualisation", desc: "Dashboards et graphiques pédagogiques et percutants." },
        ].map((s) => (
          <Card key={s.title}>
            <CardHeader>
              <CardTitle className="text-base">{s.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{s.desc}</CardContent>
          </Card>
        ))}
      </section>

      {/* Software expertise */}
      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-2xl font-semibold">Expertise logicielle</h2>
        <Accordion type="single" collapsible className="mt-4">
          <AccordionItem value="spss">
            <AccordionTrigger>SPSS</AccordionTrigger>
            <AccordionContent>
              Nettoyage, analyses descriptives, tests d'hypothèses, ANOVA/ANCOVA, régression, fiabilité et validité.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="smartpls">
            <AccordionTrigger>SmartPLS (PLS-SEM)</AccordionTrigger>
            <AccordionContent>
              Modélisation structurelle, évaluation du modèle de mesure et du modèle structurel, bootstrapping.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="nvivo">
            <AccordionTrigger>NVivo</AccordionTrigger>
            <AccordionContent>
              Codage thématique, matrices, visualisations qualitatives, triangulation et synthèse.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="r">
            <AccordionTrigger>R</AccordionTrigger>
            <AccordionContent>
              Analyses avancées (GLM, mixed models), visualisation ggplot2, reproductibilité (Quarto/R Markdown).
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="powerbi">
            <AccordionTrigger>Power BI</AccordionTrigger>
            <AccordionContent>
              Modélisation de données, DAX, tableaux de bord interactifs pour mémoires et soutenances.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="excel">
            <AccordionTrigger>Excel</AccordionTrigger>
            <AccordionContent>
              Nettoyage, analyses rapides, graphiques publication-ready, automatisation par formules.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="eviews">
            <AccordionTrigger>EViews</AccordionTrigger>
            <AccordionContent>
              Séries temporelles, ARIMA/VAR, tests de racine unitaire, cointégration et prévisions.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="graphpad">
            <AccordionTrigger>GraphPad</AccordionTrigger>
            <AccordionContent>
              Analyses biomédicales, tests non paramétriques, visualisations prêtes à l'impression.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Deliverables */}
      <section className="mx-auto mt-12 max-w-5xl">
        <h2 className="text-2xl font-semibold">Livrables</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          {[
            { t: "Plan & protocole", d: "Plan IMRAD, guides d'entretien, questionnaires validés." },
            { t: "Jeux de données", d: "Datasets nettoyés, dictionnaires de variables et scripts." },
            { t: "Rapports", d: "Rapports d'analyse avec interprétation et visuels commentés." },
          ].map((x) => (
            <Card key={x.t}>
              <CardHeader>
                <CardTitle className="text-base">{x.t}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{x.d}</CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}