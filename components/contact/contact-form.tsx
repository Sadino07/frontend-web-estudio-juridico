"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle, Loader2 } from "lucide-react"

const practiceAreas = [
  { value: "sucesiones", label: "Sucesiones" },
  { value: "danos", label: "Daños y Perjuicios" },
  { value: "societario", label: "Derecho Societario" },
  { value: "familia", label: "Derecho de Familia" },
  { value: "laboral", label: "Derecho Laboral" },
  { value: "otro", label: "Otro" },
]

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="bg-secondary rounded-lg p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-8 w-8 text-accent" />
        </div>
        <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
          ¡Mensaje enviado!
        </h3>
        <p className="text-muted-foreground mb-4">
          Hemos recibido su consulta. Nos comunicaremos con usted a la brevedad.
        </p>
        <Button variant="outline" onClick={() => setIsSubmitted(false)}>
          Enviar otra consulta
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="nombre">Nombre completo *</Label>
          <Input
            id="nombre"
            name="nombre"
            placeholder="Juan Pérez"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="telefono">Teléfono *</Label>
          <Input
            id="telefono"
            name="telefono"
            type="tel"
            placeholder="+54 9 11 1234-5678"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Correo electrónico *</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="juan@ejemplo.com"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="area">Área de consulta *</Label>
        <Select name="area" required>
          <SelectTrigger id="area">
            <SelectValue placeholder="Seleccione un área" />
          </SelectTrigger>
          <SelectContent>
            {practiceAreas.map((area) => (
              <SelectItem key={area.value} value={area.value}>
                {area.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="asunto">Asunto *</Label>
        <Input
          id="asunto"
          name="asunto"
          placeholder="Breve descripción de su consulta"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="mensaje">Mensaje *</Label>
        <Textarea
          id="mensaje"
          name="mensaje"
          placeholder="Describa su situación con el mayor detalle posible..."
          rows={5}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="como">¿Cómo nos conoció?</Label>
        <Select name="como">
          <SelectTrigger id="como">
            <SelectValue placeholder="Seleccione una opción" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="google">Búsqueda en Google</SelectItem>
            <SelectItem value="recomendacion">Recomendación</SelectItem>
            <SelectItem value="redes">Redes sociales</SelectItem>
            <SelectItem value="otro">Otro</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <p className="text-xs text-muted-foreground">
        * Campos obligatorios. Su información será tratada con absoluta confidencialidad.
      </p>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Enviando...
          </>
        ) : (
          "Enviar consulta"
        )}
      </Button>
    </form>
  )
}
