"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

const practiceAreas = [
  { title: "Sucesiones", href: "/areas/sucesiones", description: "Tramitación de herencias y testamentos" },
  { title: "Daños y Perjuicios", href: "/areas/danos-perjuicios", description: "Reclamos por accidentes y negligencias" },
  { title: "Derecho Societario", href: "/areas/derecho-societario", description: "Constitución y asesoramiento de empresas" },
  { title: "Derecho de Familia", href: "/areas/derecho-familia", description: "Divorcios, custodia y alimentos" },
  { title: "Derecho Laboral", href: "/areas/derecho-laboral", description: "Despidos, accidentes laborales y conflictos" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-tight text-foreground">García & Asociados</span>
            <span className="text-xs tracking-widest text-muted-foreground uppercase">Estudio Jurídico</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Inicio
          </Link>
          <Link href="/el-estudio" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            El Estudio
          </Link>
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-medium text-foreground/80 hover:text-foreground bg-transparent">
                  Áreas de Práctica
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                    {practiceAreas.map((area) => (
                      <li key={area.title}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={area.href}
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none">{area.title}</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              {area.description}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <Link href="/blog" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Blog
          </Link>
          <Link href="/contacto" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Contacto
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Button asChild variant="outline" size="sm" className="gap-2">
            <a href="tel:+5491112345678">
              <Phone className="h-4 w-4" />
              <span>+54 9 11 1234-5678</span>
            </a>
          </Button>
          <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
            <Link href="/contacto">
              Contactar
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link href="/" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
              Inicio
            </Link>
            <Link href="/el-estudio" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
              El Estudio
            </Link>
            <div className="border-t border-border pt-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Áreas de Práctica</p>
              {practiceAreas.map((area) => (
                <Link
                  key={area.title}
                  href={area.href}
                  className="block text-sm font-medium py-2 pl-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {area.title}
                </Link>
              ))}
            </div>
            <Link href="/blog" className="text-sm font-medium py-2 border-t border-border pt-4" onClick={() => setMobileMenuOpen(false)}>
              Blog
            </Link>
            <Link href="/contacto" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
              Contacto
            </Link>
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Button asChild variant="outline" className="w-full gap-2">
                <a href="tel:+5491112345678">
                  <Phone className="h-4 w-4" />
                  <span>+54 9 11 1234-5678</span>
                </a>
              </Button>
              <Button asChild className="w-full bg-primary hover:bg-primary/90">
                <Link href="/contacto" onClick={() => setMobileMenuOpen(false)}>
                  Contactar
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
