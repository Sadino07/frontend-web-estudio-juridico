import Link from "next/link"
import { ArrowRight, FileText, Scale, Building2, Users, Briefcase } from "lucide-react"

const practiceAreas = [
  {
    icon: FileText,
    title: "Sucesiones",
    description: "Tramitación de declaratorias de herederos, testamentos, partición de bienes y todo lo relacionado con la transmisión patrimonial.",
    href: "/areas/sucesiones",
  },
  {
    icon: Scale,
    title: "Daños y Perjuicios",
    description: "Reclamos por accidentes de tránsito, mala praxis médica y todo tipo de daños ocasionados por terceros.",
    href: "/areas/danos-perjuicios",
  },
  {
    icon: Building2,
    title: "Derecho Societario",
    description: "Constitución de sociedades, fusiones, escisiones, reorganizaciones empresariales y asesoramiento corporativo integral.",
    href: "/areas/derecho-societario",
  },
  {
    icon: Users,
    title: "Derecho de Familia",
    description: "Divorcios, régimen de visitas, alimentos, adopciones, violencia familiar y todo lo relacionado con el derecho de las familias.",
    href: "/areas/derecho-familia",
  },
  {
    icon: Briefcase,
    title: "Derecho Laboral",
    description: "Despidos, accidentes de trabajo, reclamos salariales, acoso laboral y defensa de los derechos del trabajador.",
    href: "/areas/derecho-laboral",
  },
]

export function PracticeAreasSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Nuestras especialidades</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Áreas de Práctica
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Contamos con un equipo de profesionales especializados en diversas ramas del derecho para brindarle la mejor asistencia legal.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {practiceAreas.map((area) => (
            <Link
              key={area.title}
              href={area.href}
              className="group relative bg-card border border-border rounded-lg p-8 hover:border-accent/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-5">
                <div className="shrink-0 w-14 h-14 rounded-lg bg-primary/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                  <area.icon className="h-7 w-7 text-primary group-hover:text-accent transition-colors" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {area.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {area.description}
                  </p>
                  <span className="inline-flex items-center text-sm font-medium text-primary group-hover:text-accent transition-colors">
                    Ver más
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
