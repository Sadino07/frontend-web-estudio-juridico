import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Scale } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-primary text-primary-foreground overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Scale className="h-8 w-8 text-accent" />
            <span className="text-sm uppercase tracking-widest text-primary-foreground/70">Estudio Jurídico</span>
          </div>
          
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
            ¿Necesita asesoramiento legal?
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed mb-12 max-w-2xl mx-auto text-pretty">
            Defendemos sus derechos con compromiso y experiencia. Más de 20 años brindando 
            asesoramiento legal integral a personas y empresas.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto">
            <div>
              <p className="font-serif text-3xl md:text-4xl font-bold text-accent">+20</p>
              <p className="text-sm text-primary-foreground/70 mt-1">Años de experiencia</p>
            </div>
            <div>
              <p className="font-serif text-3xl md:text-4xl font-bold text-accent">+1500</p>
              <p className="text-sm text-primary-foreground/70 mt-1">Casos resueltos</p>
            </div>
            <div>
              <p className="font-serif text-3xl md:text-4xl font-bold text-accent">98%</p>
              <p className="text-sm text-primary-foreground/70 mt-1">Clientes satisfechos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
