import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { FileText, CheckCircle, ArrowRight, Clock, Users, Shield } from "lucide-react"

export const metadata: Metadata = {
  title: "Sucesiones | García & Asociados - Abogados especialistas",
  description: "Abogados especialistas en sucesiones, declaratoria de herederos, testamentos y partición de bienes. Tramitamos su herencia con profesionalismo y acompañamiento.",
  keywords: "sucesiones, herencia, declaratoria de herederos, testamento, partición de bienes, abogado sucesiones",
}

const services = [
  "Declaratoria de herederos",
  "Sucesiones testamentarias",
  "Partición de bienes",
  "Inventario y avalúo de bienes",
  "Inscripción de bienes inmuebles",
  "Transferencia de vehículos",
  "Sucesiones internacionales",
  "Testamentos y legados",
]

const faqs = [
  {
    question: "¿Cuánto tiempo demora una sucesión?",
    answer: "El tiempo varía según la complejidad del caso. Una sucesión simple puede resolverse en 6-12 meses, mientras que casos complejos pueden demorar más tiempo.",
  },
  {
    question: "¿Es necesario tener testamento para iniciar una sucesión?",
    answer: "No. Si no hay testamento, se tramita una sucesión ab intestato donde heredan según el orden establecido por ley (cónyuge, hijos, padres, etc.).",
  },
  {
    question: "¿Cuáles son los costos de una sucesión?",
    answer: "Los costos incluyen honorarios profesionales, tasas judiciales y gastos de inscripción. Ofrecemos presupuestos personalizados sin compromiso.",
  },
]

export default function SucesionesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <FileText className="h-8 w-8 text-accent" />
                  <span className="text-sm uppercase tracking-widest text-primary-foreground/70">Área de Práctica</span>
                </div>
                <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Sucesiones</h1>
                <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
                  Acompañamos a las familias en el proceso de transmisión patrimonial, brindando 
                  asesoramiento integral en la tramitación de herencias, testamentos y partición de bienes.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Link href="/contacto">
                      Consultar ahora
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                    <Link href="/contacto">
                      Solicitar presupuesto
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="hidden lg:grid grid-cols-2 gap-4">
                <div className="bg-primary-foreground/10 rounded-lg p-6">
                  <Clock className="h-8 w-8 text-accent mb-4" />
                  <h3 className="font-medium mb-2">Trámites Ágiles</h3>
                  <p className="text-sm text-primary-foreground/70">Gestionamos su sucesión de manera eficiente.</p>
                </div>
                <div className="bg-primary-foreground/10 rounded-lg p-6">
                  <Users className="h-8 w-8 text-accent mb-4" />
                  <h3 className="font-medium mb-2">Acompañamiento</h3>
                  <p className="text-sm text-primary-foreground/70">Lo guiamos en cada etapa del proceso.</p>
                </div>
                <div className="bg-primary-foreground/10 rounded-lg p-6">
                  <Shield className="h-8 w-8 text-accent mb-4" />
                  <h3 className="font-medium mb-2">Seguridad Jurídica</h3>
                  <p className="text-sm text-primary-foreground/70">Protegemos sus derechos hereditarios.</p>
                </div>
                <div className="bg-primary-foreground/10 rounded-lg p-6">
                  <FileText className="h-8 w-8 text-accent mb-4" />
                  <h3 className="font-medium mb-2">Documentación</h3>
                  <p className="text-sm text-primary-foreground/70">Gestionamos toda la documentación necesaria.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Servicios */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              <div>
                <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Nuestros servicios</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                  ¿Qué tramitamos?
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Brindamos asesoramiento completo en materia sucesoria, desde la apertura del 
                  proceso hasta la inscripción final de los bienes a nombre de los herederos.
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

              <div className="bg-secondary rounded-lg p-8">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Proceso de una sucesión
                </h3>
                <div className="space-y-6">
                  {[
                    { step: "1", title: "Consulta inicial", desc: "Analizamos su caso y le explicamos el proceso." },
                    { step: "2", title: "Recopilación de documentos", desc: "Reunimos la documentación necesaria." },
                    { step: "3", title: "Inicio del trámite", desc: "Presentamos la demanda ante el juzgado." },
                    { step: "4", title: "Declaratoria de herederos", desc: "Obtenemos el reconocimiento judicial." },
                    { step: "5", title: "Partición e inscripción", desc: "Distribuimos e inscribimos los bienes." },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="shrink-0 w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 md:py-28 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Preguntas frecuentes</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                  Dudas sobre sucesiones
                </h2>
              </div>

              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-card border border-border rounded-lg p-6">
                    <h3 className="font-medium text-foreground mb-2">{faq.question}</h3>
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              ¿Necesita iniciar una sucesión?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Contáctenos para que podamos asesorarlo. Le explicaremos el proceso y 
              le daremos un presupuesto sin compromiso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
                <Link href="/contacto">
                  Contactar ahora
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2">
                <Link href="/contacto">
                  <ArrowRight className="h-5 w-5" />
                  Ir al formulario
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
