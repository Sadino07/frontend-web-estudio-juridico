import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Users, CheckCircle, ArrowRight, Heart, Home, Baby, HandHeart, Shield } from "lucide-react"

export const metadata: Metadata = {
  title: "Derecho de Familia | García & Asociados - Abogados especialistas",
  description: "Abogados especialistas en derecho de familia. Divorcios, régimen de visitas, alimentos, adopciones, violencia familiar. Acompañamiento humano y profesional.",
  keywords: "derecho de familia, divorcio, alimentos, régimen de visitas, adopción, custodia, abogado familia",
}

const services = [
  {
    icon: Heart,
    title: "Divorcios",
    description: "Divorcios de mutuo acuerdo y contenciosos, con o sin división de bienes.",
  },
  {
    icon: Baby,
    title: "Cuidado de Hijos",
    description: "Régimen de comunicación, responsabilidad parental y cuidado personal.",
  },
  {
    icon: Home,
    title: "Alimentos",
    description: "Fijación, aumento, reducción y ejecución de cuotas alimentarias.",
  },
  {
    icon: HandHeart,
    title: "Adopciones",
    description: "Asesoramiento y tramitación de procesos de adopción.",
  },
]

const fullServices = [
  "Divorcios express y de mutuo acuerdo",
  "Divorcios contenciosos",
  "División de bienes gananciales",
  "Convenios reguladores",
  "Fijación de cuota alimentaria",
  "Aumento y reducción de alimentos",
  "Ejecución de alimentos adeudados",
  "Cuidado personal de los hijos",
  "Régimen de comunicación (visitas)",
  "Autorización para viajar",
  "Adopciones",
  "Violencia familiar",
  "Reconocimiento de filiación",
  "Uniones convivenciales",
]

export default function DerechoFamiliaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <Users className="h-8 w-8 text-accent" />
                <span className="text-sm uppercase tracking-widest text-primary-foreground/70">Área de Práctica</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Derecho de Familia</h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
                Entendemos que los conflictos familiares son situaciones difíciles. Por eso, 
                brindamos un acompañamiento cercano y empático, buscando siempre las mejores 
                soluciones para usted y su familia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/contacto">
                    Consultar ahora
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link href="/contacto">
                    Agendar consulta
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
                Protegemos a su familia
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Ofrecemos asesoramiento integral en todas las cuestiones relacionadas con el derecho de las familias.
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
                  Todo lo que necesita saber
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  El derecho de familia abarca una amplia gama de situaciones. Nuestro equipo 
                  está capacitado para asistirlo en cada una de ellas, siempre priorizando 
                  el bienestar de todos los miembros de la familia.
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

              <div className="space-y-6">
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="h-6 w-6 text-accent" />
                    <h3 className="font-serif text-lg font-semibold text-foreground">Violencia Familiar</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    Si usted o alguien de su familia está sufriendo violencia, actúe de inmediato. 
                    Podemos ayudarle a obtener medidas de protección urgentes.
                  </p>
                  <Button asChild size="sm" variant="outline" className="gap-2">
                    <a href="tel:+5491112345678">
                      Llamar ahora
                    </a>
                  </Button>
                </div>

                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-4">Nuestro enfoque</h3>
                  <div className="space-y-3">
                    {[
                      { title: "Mediación", desc: "Buscamos acuerdos que beneficien a todas las partes." },
                      { title: "Discreción", desc: "Tratamos cada caso con absoluta confidencialidad." },
                      { title: "Empatía", desc: "Entendemos la carga emocional de estos procesos." },
                      { title: "Agilidad", desc: "Trabajamos para resolver su situación lo antes posible." },
                    ].map((item) => (
                      <div key={item.title} className="border-b border-border pb-3 last:border-0 last:pb-0">
                        <h4 className="font-medium text-foreground text-sm">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Proceso de divorcio */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Información útil</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                  ¿Cómo es el proceso de divorcio?
                </h2>
              </div>

              <div className="space-y-6">
                {[
                  { step: "1", title: "Consulta inicial", desc: "Evaluamos su situación y le explicamos las opciones disponibles." },
                  { step: "2", title: "Propuesta de convenio", desc: "Si es de mutuo acuerdo, elaboramos un convenio regulador." },
                  { step: "3", title: "Presentación judicial", desc: "Iniciamos el trámite ante el juzgado de familia correspondiente." },
                  { step: "4", title: "Audiencias", desc: "Lo acompañamos en todas las audiencias necesarias." },
                  { step: "5", title: "Sentencia", desc: "Obtenemos la sentencia de divorcio e inscripción en el registro civil." },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4 bg-card border border-border rounded-lg p-6">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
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
              ¿Necesita asesoramiento familiar?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Estamos para escucharlo y ayudarlo. Agende una consulta confidencial con 
              nuestros especialistas en derecho de familia.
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
