"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Star, Loader2 } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  institution: string;
  content: string;
  rating: number;
}

export default function AboutPage() {
  const [projectCount, setProjectCount] = useState(1000);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);

  useEffect(() => {
    // Calculer le nombre de jours écoulés depuis une date de référence
    const baseDate = new Date("2025-01-01").getTime();
    const baseCount = 1000;
    const incrementPerDay = 11;
    
    const today = new Date().getTime();
    const daysElapsed = Math.floor((today - baseDate) / (1000 * 60 * 60 * 24));
    const currentCount = baseCount + (daysElapsed * incrementPerDay);
    
    let start = 0;
    const end = currentCount;
    const duration = 2000;
    const increment = Math.ceil(end / (duration / 16));
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setProjectCount(end);
        clearInterval(timer);
      } else {
        setProjectCount(start);
      }
    }, 16);

    // Charger les témoignages
    fetchTestimonials();

    return () => clearInterval(timer);
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await fetch('/api/testimonials?published=true&limit=6');
      if (response.ok) {
        const data = await response.json();
        setTestimonials(data);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des témoignages:', error);
    } finally {
      setTestimonialsLoading(false);
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <main className="container mx-auto px-4 py-12">
      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight">À propos de Data Académique</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Plateforme spécialisée dans l'accompagnement des étudiants et chercheurs de la conception méthodologique à l'analyse, la visualisation et la rédaction académique.
        </p>
      </section>

      {/* Mission & Values */}
      <section className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Notre mission</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Valoriser vos données pour réussir académiquement, avec rigueur scientifique, clarté et impact.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Notre approche</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Accompagnement personnalisé, méthodologies adaptées, analyses reproductibles et visualisations pédagogiques.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Domaines couverts</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Sciences sociales, gestion, santé, ingénierie, économie et toutes disciplines orientées données.
          </CardContent>
        </Card>
      </section>

      {/* Expertise */}
      <section className="mx-auto mt-12 max-w-5xl">
        <h2 className="text-2xl font-semibold">Expertise outillée</h2>
        <p className="mt-2 text-muted-foreground">
          Maîtrise d'outils et langages: SPSS, SmartPLS, NVivo, R, Power BI, Excel, EViews, GraphPad et autres logiciels scientifiques.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            "SPSS",
            "SmartPLS",
            "NVivo",
            "R",
            "Power BI",
            "Excel",
            "EViews",
            "GraphPad",
          ].map((tool) => (
            <Badge key={tool} variant="secondary">{tool}</Badge>
          ))}
        </div>
      </section>

      {/* Team Profile */}
      <section className="mx-auto mt-12 max-w-5xl">
        <h2 className="text-2xl font-semibold mb-4">Notre équipe</h2>
        <p className="text-muted-foreground mb-6">
          Notre équipe est composée de professionnels spécialisés en méthodologie de la recherche, en analyse de données (quantitative et qualitative) et en rédaction scientifique.
        </p>
        <Card className="max-w-md mx-auto">
          <div
            className="h-48 w-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/image-1760887863750.png)",
            }}
          />
          <CardHeader>
            <CardTitle>Saad</CardTitle>
            <p className="text-sm text-muted-foreground">Manager, Équipe Data Académique</p>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            PhD en Marketing, spécialiste en Data Science et Statistiques
          </CardContent>
        </Card>
      </section>

      {/* Success Stories */}
      <section className="mx-auto mt-12 max-w-5xl">
        <h2 className="text-2xl font-semibold">Histoires de réussite</h2>
        
        <Card className="mt-6 bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-center">Travaux réalisés avec succès</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">
              {projectCount.toLocaleString()}+
            </div>
            <p className="text-muted-foreground">
              Plus de 1000 projets accompagnés avec succès
            </p>
          </CardContent>
        </Card>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Mémoire en marketing",
              body:
                "De l'opérationnalisation des variables à l'analyse factorielle et régression sous SPSS—mention très bien.",
            },
            {
              title: "Thèse en santé publique",
              body:
                "Nettoyage, NVivo pour le qualitatif, modèles GLM sous R, visualisations claires pour la soutenance.",
            },
            {
              title: "Projet data en finance",
              body:
                "Modélisation sous EViews, tableaux de bord Power BI, rédaction structurée et normes bibliographiques.",
            },
          ].map((s) => (
            <Card key={s.title}>
              <CardHeader>
                <CardTitle className="text-base">{s.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{s.body}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto mt-12 max-w-5xl">
        <h2 className="text-2xl font-semibold mb-6">Témoignages de nos clients</h2>
        
        {testimonialsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : testimonials.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1">
                      <CardTitle className="text-base">{testimonial.name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {testimonial.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.institution}
                      </p>
                    </div>
                    {renderStars(testimonial.rating)}
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground line-clamp-6">
                    {testimonial.content}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">
            Aucun témoignage disponible pour le moment.
          </p>
        )}
      </section>

      <section className="mx-auto mt-12 text-center">
        <Button asChild size="lg">
          <Link href="/contact">Commencer une consultation</Link>
        </Button>
      </section>
    </main>
  );
}