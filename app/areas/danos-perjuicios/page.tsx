import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Scale, CheckCircle, ArrowRight, Car, Stethoscope, Briefcase, AlertTriangle } from "lucide-react"

export const metadata: Metadata = {
  title: "Daños y Perjuicios | García & Asociados - Abogados especialistas",
  description: "Abogados especialistas en daños y perjuicios. Reclamos por accidentes de tránsito, mala praxis médica, accidentes laborales. Obtenga la indemnización que merece.",
  keywords: "daños y perjuicios, accidente de tránsito, mala praxis, indemnización, abogado daños",
}

const caseTypes = [
  {
    icon: Car,
    title: "Accidentes de Tránsito",
    description: "Reclamos contra aseguradoras y responsables por lesiones y daños materiales.",
  },
  {
    icon: Stethoscope,
    title: "Mala Praxis Médica",
    description: "Casos de negligencia médica, errores de diagnóstico y tratamientos inadecuados.",
  },
  {
    icon: Briefcase,
    title: "Accidentes Laborales",
    description: "Reclamos ante ART y empleadores por accidentes y enfermedades profesionales.",
  },
  {
    icon: AlertTriangle,
    title: "Responsabilidad Civil",
    description: "Daños por productos defectuosos, caídas en lugares públicos y otros supuestos.",
  },
]

const services = [
  "Asesoramiento integral desde el primer momento",
  "Recopilación de pruebas y documentación",
  "Negociación extrajudicial con aseguradoras",
  "Litigio judicial cuando es necesario",
  "Pericias médicas y técnicas",
  "Cobro de indemnizaciones",
]

const stats = [
  { value: "+500", label: "Casos de daños resueltos" },
  { value: "95%", label: "Tasa de éxito" },
  { value: "$0", label: "Pago inicial (cobramos al ganar)" },
]

export default function DanosPerjuiciosPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <Scale className="h-8 w-8 text-accent" />
                <span className="text-sm uppercase tracking-widest text-primary-foreground/70">Área de Práctica</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Daños y Perjuicios</h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
                Si sufrió un accidente o fue víctima de negligencia, tiene derecho a ser indemnizado. 
                Nuestro equipo lo asesora para obtener la reparación justa que merece.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/contacto">
                    Consultar ahora
                  </Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-primary-foreground/10">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-2xl md:text-3xl font-bold text-accent">{stat.value}</p>
                    <p className="text-sm text-primary-foreground/70 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tipos de casos */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Casos que atendemos</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Tipos de reclamos
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Contamos con amplia experiencia en diversos tipos de reclamos por daños y perjuicios.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {caseTypes.map((type) => (
                <div key={type.title} className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-colors">
                  <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center mb-4">
                    <type.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{type.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{type.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Servicios */}
        <section className="py-20 md:py-28 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Cómo trabajamos</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Nuestro compromiso con usted
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Trabajamos bajo la modalidad de honorarios al resultado: no cobramos honorarios 
                  iniciales, solo percibimos un porcentaje si ganamos su caso. Así, usted puede 
                  acceder a la justicia sin preocuparse por los costos.
                </p>
                <ul className="space-y-3">
                  {services.map((service) => (
                    <li key={service} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                      <span className="text-foreground">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  ¿Qué puede reclamar?
                </h3>
                <div className="space-y-4">
                  {[
                    { title: "Daño físico", desc: "Indemnización por lesiones corporales y secuelas." },
                    { title: "Daño moral", desc: "Compensación por el sufrimiento y afectación emocional." },
                    { title: "Lucro cesante", desc: "Ingresos dejados de percibir por el accidente." },
                    { title: "Gastos médicos", desc: "Reintegro de todos los gastos de atención médica." },
                    { title: "Daño material", desc: "Reparación de bienes dañados (vehículos, etc.)." },
                  ].map((item) => (
                    <div key={item.title} className="border-b border-border pb-4 last:border-0 last:pb-0">
                      <h4 className="font-medium text-foreground mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              ¿Sufrió un accidente o daño?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              No espere más para reclamar lo que le corresponde. Contáctenos hoy para una 
              evaluación de su caso. Recuerde: no cobramos si no ganamos.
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
