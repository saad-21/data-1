'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Instagram, Facebook, Mail, Phone } from 'lucide-react'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url('https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/On-voit-un-ordinateur-portable-ouvert-pose-sur-une-table-place-a-cote-dune-pile-de-livres.-Autour-de-la-scene-apparaissent-des-icones-et-graphiques-numeriques-en-surimpression-_-courbes-statistiques-diagrammes-circulai-1759072663376.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.7)',
          }}
        />
        <div className="relative">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
            <div className="max-w-2xl space-y-6 text-background">
              <span className="inline-flex items-center rounded-full bg-background/20 px-3 py-1 text-xs font-medium backdrop-blur">
                Plateforme d'accompagnement académique
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
                Data Académique<br />
                Valorisez vos données pour réussir académiquement
              </h1>
              <p className="text-lg opacity-90">
                De la méthodologie à l'analyse et à la visualisation, jusqu'à la rédaction et l'interprétation des résultats. Pour Licence, Master et Doctorat.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/contact">Demander une consultation</Link>
                </Button>
                <Button asChild variant="outline" className="bg-background/20 text-background border-background/40 hover:bg-background/30">
                  <Link href="/services">Découvrir nos services</Link>
                </Button>
              </div>
              {/* Contact & Social */}
              <div className="mt-4 flex flex-wrap items-center gap-4 text-background/90">
                <a
                  href="https://wa.me/message/SYJEH4E4Y5Y2G1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:opacity-90"
                  aria-label="WhatsApp"
                >
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">06 04 76 25 71</span>
                </a>
                <a
                  href="mailto:data-academique@hotmail.com"
                  className="inline-flex items-center gap-2 hover:opacity-90"
                  aria-label="Email"
                >
                  <Mail className="h-4 w-4" />
                  <span className="text-sm">data-academique@hotmail.com</span>
                </a>
                <span className="mx-2 hidden h-4 w-px bg-background/50 sm:inline-block" />
                <a
                  href="https://www.instagram.com/data_academique/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:opacity-90"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                  <span className="sr-only">Instagram</span>
                </a>
                <a
                  href="https://www.facebook.com/share/1CXpn2LSvF/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:opacity-90"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                  <span className="sr-only">Facebook</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        <div className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Un accompagnement complet</h2>
          <p className="text-muted-foreground max-w-3xl">
            Nous vous guidons à chaque étape de votre travail académique avec rigueur et professionnalisme.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Méthodologie</CardTitle>
              <CardDescription>Du sujet au plan d'étude</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-1">
              <p>• Problématique, hypothèses, variables</p>
              <p>• Échantillonnage et instruments</p>
              <p>• Protocoles et collecte</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Analyse de données</CardTitle>
              <CardDescription>Quantitative & qualitative</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-1">
              <p>• SPSS, R, Eviews</p>
              <p>• NVivo (codage thématique)</p>
              <p>• SmartPLS (PLS-SEM)</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Rédaction & mise en forme</CardTitle>
              <CardDescription>Normes académiques</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-1">
              <p>• Structuration et argumentation</p>
              <p>• Référencement (APA/Chicago)</p>
              <p>• Graphiques & tableaux</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-secondary/40 border-t border-b">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 grid gap-8 md:grid-cols-2 items-center">
          <video
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/Design-sans-titre-1760888946682.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full rounded-md border"
          />
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold tracking-tight">Notre mission</h3>
            <p className="text-muted-foreground">
              Valoriser vos données pour réussir académiquement. Nous mettons à votre service une expertise
              maîtrisée des outils scientifiques (SPSS, SmartPLS, NVivo, R, Power BI, Excel, Eviews, GraphPad)
              pour transformer vos informations en résultats clairs, rigoureux et présentables.
            </p>
            <div className="flex gap-3">
              <Button asChild variant="secondary">
                <Link href="/tools">Voir nos outils</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Commencer</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        <div className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Blog & Ressources</h2>
          <p className="text-muted-foreground max-w-3xl">
            Découvrez nos articles, conseils et guides pour réussir vos travaux académiques.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Guide méthodologique</CardTitle>
              <CardDescription>Conseils pratiques</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>Découvrez les meilleures pratiques pour structurer votre recherche académique.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Analyse de données</CardTitle>
              <CardDescription>Tutoriels & astuces</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>Apprenez à maîtriser les outils d'analyse statistique pour vos projets.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Rédaction académique</CardTitle>
              <CardDescription>Normes & standards</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>Maîtrisez les normes de rédaction et de citation académiques.</p>
            </CardContent>
          </Card>
        </div>
        <div className="flex justify-center pt-4">
          <Button asChild variant="outline">
            <Link href="/blog">Voir tous les articles</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}