'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Loader2 } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function ContactPage() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setSuccess(false)
    setError(null)

    const form = new FormData(e.currentTarget)
    const payload = {
      name: form.get('name') as string,
      email: form.get('email') as string,
      level: form.get('level') as string,
      subject: form.get('subject') as string,
      needs: form.get('needs') as string,
    }

    try {
      const response = await fetch('/api/contact-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Erreur lors de l\'envoi de la demande')
      }

      setSuccess(true)
      e.currentTarget.reset()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold tracking-tight mb-2">Demander une consultation</h1>
      <p className="text-muted-foreground mb-8">
        Dites-nous en plus sur votre sujet, votre niveau académique et vos besoins. Nous vous répondrons rapidement.
      </p>
      
      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 font-medium">✅ Merci ! Votre demande a été envoyée avec succès.</p>
          <p className="text-green-700 text-sm mt-1">Nous vous recontacterons prochainement.</p>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
          <p className="text-destructive font-medium">❌ {error}</p>
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Nom complet</Label>
            <Input id="name" name="name" required placeholder="Votre nom" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required placeholder="vous@exemple.com" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="level">Niveau académique</Label>
          <Select name="level" required>
            <SelectTrigger id="level">
              <SelectValue placeholder="Sélectionnez votre niveau" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bac2">Bac+2</SelectItem>
              <SelectItem value="bac3">Bac+3</SelectItem>
              <SelectItem value="bac4">Bac+4</SelectItem>
              <SelectItem value="bac5">Bac+5</SelectItem>
              <SelectItem value="doctorat">Doctorat</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="subject">Sujet / Domaine</Label>
          <Input id="subject" name="subject" required placeholder="Ex: Marketing digital, Biostatistiques..." />
        </div>
        <div className="space-y-2">
          <Label htmlFor="needs">Besoins</Label>
          <Textarea id="needs" name="needs" required placeholder="Décrivez votre besoin: méthodologie, collecte, analyse (SPSS/NVivo/R...), visualisation, rédaction..." rows={5} />
        </div>
        <div className="flex justify-end">
          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Envoi en cours...
              </>
            ) : (
              'Envoyer la demande'
            )}
          </Button>
        </div>
      </form>
      
      {/* Pricing */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Tarification indicative</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Les tarifs varient selon la complexité, le volume et le délai. Voici des repères pour planifier votre budget.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border p-4">
            <h3 className="font-medium">Pack Méthodologie</h3>
            <p className="mt-1 text-sm text-muted-foreground">Plan de recherche, outils, guides de collecte.</p>
            <div className="mt-3 text-xl font-semibold">Sur devis</div>
          </div>
          <div className="rounded-lg border p-4">
            <h3 className="font-medium">Pack Analyse</h3>
            <p className="mt-1 text-sm text-muted-foreground">Nettoyage, statistiques, interprétation.</p>
            <div className="mt-3 text-xl font-semibold">Sur devis</div>
          </div>
          <div className="rounded-lg border p-4">
            <h3 className="font-medium">Pack Complet</h3>
            <p className="mt-1 text-sm text-muted-foreground">De A à Z, y compris visualisation et mise en forme.</p>
            <div className="mt-3 text-xl font-semibold">Sur devis</div>
          </div>
          <div className="rounded-lg border p-4">
            <h3 className="font-medium">Pack Accompagnement</h3>
            <p className="mt-1 text-sm text-muted-foreground">Suivi global du projet de recherche, de l'idée à la soutenance.</p>
            <div className="mt-3 text-xl font-semibold">Sur devis</div>
          </div>
          <div className="rounded-lg border p-4">
            <h3 className="font-medium">Rapport de stage & rapport professionnel</h3>
            <p className="mt-1 text-sm text-muted-foreground">Rédaction, structuration, et mise en forme de rapports académiques ou professionnels.</p>
            <div className="mt-3 text-xl font-semibold">Sur devis</div>
          </div>
        </div>
      </section>
      
      {/* Contact details */}
      <section className="mt-10 text-sm text-muted-foreground">
        <p>
          Besoin d'aide rapide? Écrivez-nous et joignez vos consignes, données ou consignes de formatage. Nous intervenons pour Licence, Master et Doctorat.
        </p>
        <div className="mt-3 space-y-1">
          <div>Email: <a href="mailto:data.academique@hotmail.com" className="underline hover:text-foreground">data.academique@hotmail.com</a></div>
          <div>WhatsApp: <a href="https://wa.me/33604762571" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">06 04 76 25 71</a></div>
          <div>Horaires: Lundi à Vendredi : 9h à 18h | Samedi : 9h à 13h</div>
        </div>
      </section>
    </main>
  )
}