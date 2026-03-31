import { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Scale, Target, Eye, Award, BookOpen, Users, Briefcase } from "lucide-react"

export const metadata: Metadata = {
  title: "El Estudio | García & Asociados",
  description: "Conozca nuestra historia, filosofía de trabajo y al equipo de abogados de García & Asociados. Más de 20 años de experiencia en derecho.",
}

const team = [
  {
    name: "Dr. Roberto García",
    role: "Socio Fundador",
    specialization: "Derecho Societario y Comercial",
    description: "Con más de 25 años de experiencia, lidera el estudio con una visión moderna del ejercicio legal.",
    image: "/team/roberto-garcia.jpg",
  },
  {
    name: "Dra. María Fernández",
    role: "Socia",
    specialization: "Derecho de Familia",
    description: "Especialista en derecho de familia con enfoque en mediación y resolución alternativa de conflictos.",
    image: "/team/maria-fernandez.jpg",
  },
  {
    name: "Dr. Carlos Mendoza",
    role: "Asociado Senior",
    specialization: "Daños y Perjuicios",
    description: "Experto en litigios por responsabilidad civil con un alto índice de casos ganados.",
    image: "/team/carlos-mendoza.jpg",
  },
  {
    name: "Dra. Ana López",
    role: "Asociada",
    specialization: "Sucesiones y Derecho Hereditario",
    description: "Dedicada a la tramitación sucesoria, brindando acompañamiento humano a las familias.",
    image: "/team/ana-lopez.jpg",
  },
]

const milestones = [
  { year: "2003", event: "Fundación del estudio en la Ciudad de Buenos Aires" },
  { year: "2008", event: "Apertura del área de Derecho Societario" },
  { year: "2012", event: "Incorporación del departamento de Daños y Perjuicios" },
  { year: "2016", event: "Expansión del equipo con nuevos profesionales especializados" },
  { year: "2020", event: "Implementación de servicios legales digitales" },
  { year: "2024", event: "Más de 1500 casos resueltos exitosamente" },
]

export default function ElEstudioPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-widest text-primary-foreground/70 mb-3">Sobre nosotros</p>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">El Estudio</h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed">
                García & Asociados es un estudio jurídico fundado en 2003 con la misión de brindar 
                asesoramiento legal de excelencia, combinando el rigor profesional con un trato 
                cercano y personalizado.
              </p>
            </div>
          </div>
        </section>

        {/* Historia */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <div>
                <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Nuestra historia</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Más de dos décadas de compromiso
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    El estudio fue fundado por el Dr. Roberto García con la visión de crear una firma 
                    legal que combinara la excelencia profesional con un enfoque humano y cercano al cliente.
                  </p>
                  <p>
                    A lo largo de los años, hemos crecido incorporando profesionales especializados en 
                    diversas áreas del derecho, lo que nos permite ofrecer un servicio integral a 
                    personas físicas y jurídicas.
                  </p>
                  <p>
                    Hoy, con más de 1500 casos resueltos y un equipo consolidado, seguimos fieles a 
                    nuestros valores fundacionales: ética, compromiso y excelencia.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {milestones.map((milestone) => (
                  <div key={milestone.year} className="flex gap-4 items-start">
                    <span className="font-serif text-2xl font-bold text-accent shrink-0 w-16">
                      {milestone.year}
                    </span>
                    <div className="pt-1">
                      <p className="text-foreground">{milestone.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Misión, Visión, Valores */}
        <section className="py-20 md:py-28 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Filosofía</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                Nuestra forma de trabajar
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-6">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Misión</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Brindar asesoramiento legal de excelencia, protegiendo los derechos e intereses 
                  de nuestros clientes con profesionalismo, ética y compromiso.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-6">
                  <Eye className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Visión</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ser reconocidos como un estudio jurídico líder, referente por la calidad de 
                  nuestros servicios y el trato humano hacia nuestros clientes.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-6">
                  <Award className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Valores</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ética profesional, confidencialidad, excelencia, compromiso con el cliente, 
                  actualización permanente y responsabilidad social.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Equipo */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Profesionales</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Nuestro Equipo
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Un grupo de abogados comprometidos con la excelencia y la defensa de sus derechos.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <div key={member.name} className="bg-card border border-border rounded-lg overflow-hidden group">
                  <div className="aspect-[4/5] bg-muted relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                      <Users className="h-16 w-16 text-primary/30" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="text-sm text-accent font-medium mb-1">{member.role}</p>
                    <p className="text-xs text-muted-foreground mb-3">{member.specialization}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {member.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Por qué elegirnos */}
        <section className="py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                ¿Por qué elegirnos?
              </h2>
              <p className="text-primary-foreground/80 leading-relaxed">
                Nos diferenciamos por nuestra dedicación y compromiso con cada caso.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-primary-foreground/10 flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-7 w-7 text-accent" />
                </div>
                <h3 className="font-medium text-lg mb-2">Actualización Constante</h3>
                <p className="text-sm text-primary-foreground/70 leading-relaxed">
                  Nos mantenemos al día con las últimas novedades legislativas y jurisprudenciales.
                </p>
              </div>

              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-primary-foreground/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-7 w-7 text-accent" />
                </div>
                <h3 className="font-medium text-lg mb-2">Atención Personalizada</h3>
                <p className="text-sm text-primary-foreground/70 leading-relaxed">
                  Cada cliente recibe un trato único y adaptado a sus necesidades específicas.
                </p>
              </div>

              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-primary-foreground/10 flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-7 w-7 text-accent" />
                </div>
                <h3 className="font-medium text-lg mb-2">Experiencia Comprobada</h3>
                <p className="text-sm text-primary-foreground/70 leading-relaxed">
                  Más de 20 años resolviendo casos con éxito en diversas áreas del derecho.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
