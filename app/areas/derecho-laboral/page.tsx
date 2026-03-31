import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Briefcase, CheckCircle, ArrowRight, UserX, AlertTriangle, DollarSign, Shield, Scale } from "lucide-react"

export const metadata: Metadata = {
  title: "Derecho Laboral | García & Asociados - Abogados laboralistas",
  description: "Abogados especialistas en derecho laboral. Despidos, accidentes de trabajo, reclamos salariales, acoso laboral. Defendemos los derechos del trabajador.",
  keywords: "derecho laboral, despido, accidente laboral, abogado laboralista, indemnización laboral, mobbing",
}

const caseTypes = [
  {
    icon: UserX,
    title: "Despidos",
    description: "Despidos con y sin causa, despidos discriminatorios, durante embarazo o enfermedad.",
  },
  {
    icon: AlertTriangle,
    title: "Accidentes de Trabajo",
    description: "Reclamos ante ART, enfermedades profesionales, incapacidades laborales.",
  },
  {
    icon: DollarSign,
    title: "Reclamos Salariales",
    description: "Diferencias salariales, horas extras impagas, trabajo no registrado.",
  },
  {
    icon: Shield,
    title: "Acoso Laboral",
    description: "Mobbing, acoso sexual, discriminación y maltrato en el trabajo.",
  },
]

const services = [
  "Asesoramiento preventivo para empleados",
  "Cálculo de indemnizaciones y liquidaciones",
  "Reclamos ante SECLO y mediaciones",
  "Juicios laborales",
  "Defensa ante despidos injustificados",
  "Reclamos ante ART por accidentes",
  "Acciones por trabajo no registrado",
  "Asesoramiento a sindicatos",
]

const rights = [
  { title: "Indemnización por antigüedad", desc: "Un mes de sueldo por año trabajado o fracción mayor a 3 meses." },
  { title: "Preaviso", desc: "Compensación por falta de aviso previo según antigüedad." },
  { title: "SAC proporcional", desc: "Aguinaldo correspondiente al tiempo trabajado." },
  { title: "Vacaciones no gozadas", desc: "Días de vacaciones no tomados del último período." },
  { title: "Integración del mes", desc: "Días restantes del mes en caso de despido antes del fin de mes." },
  { title: "Multas por deficiente registración", desc: "Indemnizaciones adicionales por trabajo en negro o mal registrado." },
]

const stats = [
  { value: "+800", label: "Casos laborales ganados" },
  { value: "92%", label: "Tasa de éxito" },
  { value: "+15", label: "Años de experiencia laboral" },
]

export default function DerechoLaboralPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="h-8 w-8 text-accent" />
                <span className="text-sm uppercase tracking-widest text-primary-foreground/70">Área de Práctica</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Derecho Laboral</h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
                Defendemos sus derechos como trabajador. Ya sea que haya sido despedido injustamente, 
                sufra acoso laboral o necesite reclamar lo que le corresponde, estamos para ayudarlo.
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
                Tipos de conflictos laborales
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Brindamos asesoramiento integral en todos los aspectos del derecho del trabajo.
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

        {/* Derechos del trabajador */}
        <section className="py-20 md:py-28 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <div>
                <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Sus derechos</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                  ¿Qué le corresponde si lo despiden?
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Si fue despedido sin justa causa, la ley establece una serie de rubros indemnizatorios 
                  que su empleador debe abonarle. Conozca sus derechos y reclame lo que le corresponde.
                </p>
                
                <div className="space-y-4">
                  {rights.map((right) => (
                    <div key={right.title} className="flex gap-4 items-start">
                      <div className="shrink-0 w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center mt-0.5">
                        <Scale className="h-4 w-4 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground mb-1">{right.title}</h4>
                        <p className="text-sm text-muted-foreground">{right.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Nuestros servicios
                </h3>
                <ul className="space-y-3">
                  {services.map((service) => (
                    <li key={service} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                      <span className="text-foreground">{service}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-8 pt-6 border-t border-border">
                  <h4 className="font-medium text-foreground mb-2">¿Trabajo en negro?</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Si no está registrado o está mal registrado, tiene derecho a indemnizaciones 
                    adicionales. La ley protege al trabajador en situación irregular.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Proceso */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Cómo trabajamos</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Proceso de reclamo laboral
              </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Consulta inicial", desc: "Analizamos su situación y documentación laboral." },
                { step: "02", title: "Cálculo de rubros", desc: "Determinamos todos los conceptos a reclamar." },
                { step: "03", title: "Instancia de mediación", desc: "Intentamos resolver en SECLO antes del juicio." },
                { step: "04", title: "Juicio laboral", desc: "Si no hay acuerdo, iniciamos demanda judicial." },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4">
                    <span className="font-serif text-xl font-bold">{item.step}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              ¿Problemas en su trabajo?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              No permita que vulneren sus derechos. Contáctenos hoy y lo asesoramos sobre 
              cómo proceder. Defendemos a trabajadores en todas las instancias.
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
