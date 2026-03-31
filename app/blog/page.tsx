import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react"

export const metadata: Metadata = {
  title: "Blog Jurídico | García & Asociados",
  description: "Artículos, novedades legislativas y consejos legales de nuestro equipo de abogados especialistas en sucesiones, daños, derecho societario y familia.",
  keywords: "blog jurídico, artículos legales, novedades legislativas, consejos legales",
}

const categories = [
  { name: "Todos", slug: "todos" },
  { name: "Sucesiones", slug: "sucesiones" },
  { name: "Daños y Perjuicios", slug: "danos" },
  { name: "Derecho Societario", slug: "societario" },
  { name: "Derecho de Familia", slug: "familia" },
  { name: "Novedades Legislativas", slug: "novedades" },
]

const blogPosts = [
  {
    id: 1,
    title: "Nueva ley de sucesiones digitales: ¿Qué pasa con tus activos digitales?",
    excerpt: "La reciente modificación al Código Civil incorpora disposiciones sobre la herencia de activos digitales como criptomonedas, redes sociales y archivos en la nube.",
    category: "Sucesiones",
    categorySlug: "sucesiones",
    date: "2024-03-15",
    readTime: "5 min",
    featured: true,
  },
  {
    id: 2,
    title: "Indemnizaciones por accidentes de tránsito: Actualización de valores 2024",
    excerpt: "La Cámara Civil actualizó los valores de referencia para indemnizaciones. Conozca los nuevos parámetros para calcular el daño moral y lucro cesante.",
    category: "Daños y Perjuicios",
    categorySlug: "danos",
    date: "2024-03-10",
    readTime: "4 min",
    featured: true,
  },
  {
    id: 3,
    title: "Sociedad por Acciones Simplificada (SAS): Todo lo que necesita saber",
    excerpt: "Guía completa sobre las ventajas de constituir una SAS, requisitos, costos y plazos. La mejor opción para emprendedores.",
    category: "Derecho Societario",
    categorySlug: "societario",
    date: "2024-03-05",
    readTime: "7 min",
    featured: false,
  },
  {
    id: 4,
    title: "Cuota alimentaria 2024: Cómo se calcula y qué gastos incluye",
    excerpt: "Explicamos detalladamente cómo se determina la cuota alimentaria, qué rubros contempla y cómo solicitar un aumento.",
    category: "Derecho de Familia",
    categorySlug: "familia",
    date: "2024-02-28",
    readTime: "6 min",
    featured: false,
  },
  {
    id: 5,
    title: "Modificaciones al régimen de visitas: Nueva jurisprudencia",
    excerpt: "Recientes fallos de la Cámara de Familia establecen nuevos criterios para la fijación del régimen de comunicación con los hijos.",
    category: "Derecho de Familia",
    categorySlug: "familia",
    date: "2024-02-20",
    readTime: "5 min",
    featured: false,
  },
  {
    id: 6,
    title: "Declaratoria de herederos: Documentación necesaria paso a paso",
    excerpt: "Lista completa de documentos que debe reunir antes de iniciar el trámite sucesorio. Evite demoras y gastos innecesarios.",
    category: "Sucesiones",
    categorySlug: "sucesiones",
    date: "2024-02-15",
    readTime: "4 min",
    featured: false,
  },
  {
    id: 7,
    title: "Mala praxis médica: ¿Cuándo es viable un reclamo?",
    excerpt: "Analizamos los requisitos legales para que un reclamo por mala praxis prospere: relación causal, daño y negligencia médica.",
    category: "Daños y Perjuicios",
    categorySlug: "danos",
    date: "2024-02-10",
    readTime: "6 min",
    featured: false,
  },
  {
    id: 8,
    title: "Ley de Alquileres 2024: Cambios importantes para locadores e inquilinos",
    excerpt: "Novedades legislativas que impactan en los contratos de locación. Conozca sus derechos y obligaciones.",
    category: "Novedades Legislativas",
    categorySlug: "novedades",
    date: "2024-02-05",
    readTime: "5 min",
    featured: false,
  },
]

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export default function BlogPage() {
  const featuredPosts = blogPosts.filter((post) => post.featured)
  const recentPosts = blogPosts.filter((post) => !post.featured)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="h-8 w-8 text-accent" />
                <span className="text-sm uppercase tracking-widest text-primary-foreground/70">Recursos</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Blog Jurídico</h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed">
                Artículos, análisis y novedades legislativas redactados por nuestro equipo de 
                profesionales. Manténgase informado sobre los temas legales que pueden afectarlo.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="border-b border-border bg-background sticky top-20 z-40">
          <div className="container mx-auto px-4">
            <div className="flex gap-2 py-4 overflow-x-auto">
              {categories.map((category) => (
                <Button
                  key={category.slug}
                  variant={category.slug === "todos" ? "default" : "outline"}
                  size="sm"
                  className="shrink-0"
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8">Artículos destacados</h2>
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {featuredPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.id}`}
                  className="group bg-card border border-border rounded-lg overflow-hidden hover:border-accent/50 hover:shadow-lg transition-all"
                >
                  <div className="aspect-[16/9] bg-muted relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                      <BookOpen className="h-12 w-12 text-primary/30" />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="secondary">{post.category}</Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(post.date)}
                      </span>
                      <span className="text-sm font-medium text-primary group-hover:text-accent transition-colors flex items-center gap-1">
                        Leer más
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Posts */}
        <section className="py-16 md:py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8">Artículos recientes</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.id}`}
                  className="group bg-card border border-border rounded-lg p-6 hover:border-accent/50 hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Badge variant="outline" className="text-xs">{post.category}</Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(post.date)}
                    </span>
                    <ArrowRight className="h-4 w-4 text-primary group-hover:text-accent group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
                Reciba novedades legales en su correo
              </h2>
              <p className="text-muted-foreground mb-6">
                Suscríbase a nuestro newsletter mensual y manténgase actualizado sobre 
                cambios legislativos y consejos legales útiles.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Su correo electrónico"
                  className="flex-1 px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <Button type="submit">
                  Suscribirse
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
