'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, Clock, ArrowRight, Search, Loader2 } from 'lucide-react'
import { Input } from '@/components/ui/input'

interface BlogPost {
  id: number
  title: string
  description: string
  category: string
  publishedDate: string
  readTime: string
  slug: string
}

const categories = ["Tous", "Méthodologie", "Analyse de données", "Rédaction académique"]

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("Tous")

  useEffect(() => {
    fetchPosts()
  }, [selectedCategory])

  const fetchPosts = async () => {
    setLoading(true)
    setError(null)
    try {
      const categoryParam = selectedCategory !== "Tous" ? `&category=${encodeURIComponent(selectedCategory)}` : ''
      const response = await fetch(`/api/blog-posts?published=true${categoryParam}`)
      
      if (!response.ok) {
        throw new Error('Erreur lors du chargement des articles')
      }
      
      const data = await response.json()
      setPosts(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('fr-FR', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    } catch {
      return dateString
    }
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="bg-secondary/40 border-b">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Blog académique</h1>
            <p className="text-lg text-muted-foreground">
              Découvrez nos articles, guides pratiques et conseils d'experts pour réussir vos travaux académiques. 
              De la méthodologie à l'analyse de données, en passant par la rédaction scientifique.
            </p>
          </div>
          
          {/* Filter Section */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Rechercher un article..." 
                className="pl-9"
                disabled
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Button 
                  key={cat} 
                  variant={cat === selectedCategory ? "default" : "outline"} 
                  size="sm"
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-destructive mb-4">{error}</p>
            <Button onClick={fetchPosts} variant="outline">Réessayer</Button>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Aucun article trouvé dans cette catégorie.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Card key={post.id} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                    <span className="inline-flex items-center rounded-full bg-secondary px-2 py-1 font-medium">
                      {post.category}
                    </span>
                  </div>
                  <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                  <CardDescription className="line-clamp-3">{post.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(post.publishedDate)}
                    </span>
                    {post.readTime && (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    )}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="ghost" className="w-full group">
                    <Link href={`/blog/${post.slug}`} className="inline-flex items-center justify-center gap-2">
                      Lire l'article
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-secondary/40 border-t">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Besoin d'accompagnement ?</h2>
            <p className="text-muted-foreground">
              Notre équipe d'experts est là pour vous aider à réussir vos travaux académiques.
              Demandez une consultation personnalisée dès maintenant.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/contact">Demander une consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/services">Découvrir nos services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}