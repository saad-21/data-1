'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const tools = [
  { name: 'SPSS', desc: 'Statistiques descriptives, tests, régressions' },
  { name: 'SmartPLS', desc: 'Modèles d’équations structurelles (PLS-SEM)' },
  { name: 'NVivo', desc: 'Analyse qualitative, codage thématique' },
  { name: 'R', desc: 'Analyse avancée, visualisation, reproductibilité' },
  { name: 'Power BI', desc: 'Tableaux de bord & reporting interactif' },
  { name: 'Excel', desc: 'Nettoyage, analyses et automatisation' },
  { name: 'Eviews', desc: 'Séries temporelles et économétrie' },
  { name: 'GraphPad', desc: 'Graphiques publication-ready et analyses' },
]

export default function ToolsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">Outils & Expertise</h1>
        <p className="text-muted-foreground max-w-3xl">
          Nous maîtrisons une suite d’outils scientifiques pour vous accompagner du nettoyage des données jusqu’à la visualisation et l’interprétation des résultats.
        </p>
      </section>
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <Card key={t.name}>
            <CardHeader>
              <CardTitle>{t.name}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{t.desc}</CardContent>
          </Card>
        ))}
      </section>
    </main>
  )
}