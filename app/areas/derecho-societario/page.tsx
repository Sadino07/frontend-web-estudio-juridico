import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Building2, CheckCircle, ArrowRight, FileCheck, Users, Briefcase, TrendingUp } from "lucide-react"

export const metadata: Metadata = {
  title: "Derecho Societario | García & Asociados - Abogados especialistas",
  description: "Abogados especialistas en derecho societario. Constitución de sociedades, fusiones, escisiones, asesoramiento empresarial. Soluciones legales para su empresa.",
  keywords: "derecho societario, constitución de sociedades, SAS, SRL, fusión, escisión, abogado empresas",
}

const services = [
  {
    icon: FileCheck,
    title: "Constitución de Sociedades",
    description: "SA, SRL, SAS y otras formas societarias adaptadas a sus necesidades comerciales.",
  },
  {
    icon: Users,
    title: "Acuerdos de Socios",
    description: "Pactos de sindicación, reglamentos internos y acuerdos entre accionistas.",
  },
  {
    icon: TrendingUp,
    title: "Fusiones y Adquisiciones",
    description: "Due diligence, negociación y cierre de operaciones de M&A.",
  },
  {
    icon: Briefcase,
    title: "Asesoramiento Continuo",
    description: "Acompañamiento legal permanente en la toma de decisiones empresariales.",
  },
]

const fullServices = [
  "Constitución de SAS, SRL, SA y otras formas societarias",
  "Modificación de estatutos y contratos sociales",
  "Aumento y reducción de capital",
  "Fusiones, escisiones y transformaciones",
  "Disolución y liquidación de sociedades",
  "Conflictos entre socios",
  "Responsabilidad de administradores",
  "Asambleas y reuniones de directorio",
  "Due diligence legal",
  "Contratos comerciales",
]

export default function DerechoSocietarioPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <Building2 className="h-8 w-8 text-accent" />
                <span className="text-sm uppercase tracking-widest text-primary-foreground/70">Área de Práctica</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Derecho Societario</h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
                Asesoramos a empresas de todos los tamaños en su constitución, operación y 
                crecimiento. Brindamos soluciones legales estratégicas para el éxito de su negocio.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/contacto">
                    Consultar ahora
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link href="/contacto">
                    Solicitar reunión
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Servicios principales */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Nuestros servicios</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Soluciones para su empresa
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Ofrecemos un servicio integral que abarca todas las necesidades legales de su empresa.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => (
                <div key={service.title} className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-colors">
                  <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lista completa de servicios */}
        <section className="py-20 md:py-28 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <div>
                <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Servicios completos</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Todo lo que necesita su empresa
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Desde la constitución de su empresa hasta la resolución de conflictos societarios, 
                  nuestro equipo lo acompaña en cada etapa del ciclo de vida de su negocio.
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {fullServices.map((service) => (
                    <li key={service} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                      <span className="text-sm text-foreground">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Tipos de sociedades
                </h3>
                <div className="space-y-6">
                  {[
                    { type: "SAS", name: "Sociedad por Acciones Simplificada", desc: "Ideal para emprendedores y startups. Constitución ágil y flexible." },
                    { type: "SRL", name: "Sociedad de Responsabilidad Limitada", desc: "Para pequeñas y medianas empresas con número limitado de socios." },
                    { type: "SA", name: "Sociedad Anónima", desc: "Para empresas más grandes con múltiples accionistas." },
                    { type: "SH", name: "Sociedad de Hecho", desc: "Regularización de sociedades no constituidas formalmente." },
                  ].map((item) => (
                    <div key={item.type} className="border-b border-border pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-sm font-bold text-accent">{item.type}</span>
                        <span className="text-sm text-muted-foreground">-</span>
                        <span className="font-medium text-foreground">{item.name}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Para quién */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Nuestros clientes</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8">
                ¿A quién asesoramos?
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-medium text-foreground mb-2">Emprendedores</h3>
                  <p className="text-sm text-muted-foreground">Que buscan formalizar su negocio con la estructura adecuada.</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-medium text-foreground mb-2">PyMEs</h3>
                  <p className="text-sm text-muted-foreground">Que requieren asesoramiento legal continuo para su operación.</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-medium text-foreground mb-2">Empresas</h3>
                  <p className="text-sm text-muted-foreground">Que necesitan soporte en operaciones complejas y M&A.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              ¿Necesita asesoramiento para su empresa?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Ya sea que esté por constituir una sociedad o necesite resolver un conflicto 
              societario, estamos para ayudarlo. Agende una reunión con nuestros especialistas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
                <Link href="/contacto">
                  <ArrowRight className="h-5 w-5" />
                  Contactar ahora
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
