import Link from "next/link"
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react"

const practiceAreas = [
  { title: "Sucesiones", href: "/areas/sucesiones" },
  { title: "Daños y Perjuicios", href: "/areas/danos-perjuicios" },
  { title: "Derecho Societario", href: "/areas/derecho-societario" },
  { title: "Derecho de Familia", href: "/areas/derecho-familia" },
  { title: "Derecho Laboral", href: "/areas/derecho-laboral" },
]

const navigation = [
  { title: "Inicio", href: "/" },
  { title: "El Estudio", href: "/el-estudio" },
  { title: "Blog", href: "/blog" },
  { title: "Contacto", href: "/contacto" },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <h3 className="font-serif text-xl font-bold">García & Asociados</h3>
              <p className="text-xs tracking-widest uppercase text-primary-foreground/70">Estudio Jurídico</p>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Más de 20 años brindando asesoramiento legal integral a personas y empresas con compromiso, ética y excelencia profesional.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-medium mb-4 text-sm uppercase tracking-wider">Navegación</h4>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="font-medium mb-4 text-sm uppercase tracking-wider">Áreas de Práctica</h4>
            <ul className="space-y-3">
              {practiceAreas.map((area) => (
                <li key={area.title}>
                  <Link href={area.href} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium mb-4 text-sm uppercase tracking-wider">Contacto</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:+5491112345678" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  <Phone className="h-4 w-4" />
                  +54 9 11 1234-5678
                </a>
              </li>
              <li>
                <a href="mailto:info@garciaasociados.com" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  <Mail className="h-4 w-4" />
                  info@garciaasociados.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-sm text-primary-foreground/70">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>Av. Corrientes 1234, Piso 8<br />CABA, Argentina</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/60">
            © {new Date().getFullYear()} García & Asociados. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-xs text-primary-foreground/60 hover:text-primary-foreground transition-colors">
              Política de Privacidad
            </Link>
            <Link href="#" className="text-xs text-primary-foreground/60 hover:text-primary-foreground transition-colors">
              Términos y Condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
