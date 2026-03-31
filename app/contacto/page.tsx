import { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ContactForm } from "@/components/contact/contact-form"
import { Phone, Mail, MapPin, Clock, MessageCircle, Facebook, Instagram, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Contacto | Díaz, Aguero & Asociados - Estudio Jurídico",
  description: "Contáctenos para una consulta legal. Estamos ubicados en Av. Corrientes 1234, CABA. Atendemos de lunes a viernes de 9 a 18hs.",
  keywords: "contacto abogados, consulta legal, estudio jurídico CABA",
}

const contactInfo = [
  {
    icon: Phone,
    title: "Teléfono",
    content: "+54 9 11 1234-5678",
    href: "tel:+5491112345678",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@garciaasociados.com",
    href: "mailto:info@garciaasociados.com",
  },
  {
    icon: MapPin,
    title: "Dirección",
    content: "Av. Corrientes 1234, Piso 8\nCABA, Argentina",
    href: "https://maps.google.com/?q=Av.+Corrientes+1234,+Buenos+Aires",
  },
  {
    icon: Clock,
    title: "Horario",
    content: "Lunes a Viernes\n9:00 - 18:00 hs",
    href: null,
  },
]

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
]

export default function ContactoPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-widest text-primary-foreground/70 mb-3">Contáctenos</p>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Estamos para ayudarlo</h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed">
                Complete el formulario de contacto o comuníquese directamente con nosotros. 
                Responderemos a su consulta a la brevedad.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Form */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                  Envíenos su consulta
                </h2>
                <ContactForm />
              </div>

              {/* Contact Info */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                  Información de contacto
                </h2>
                
                <div className="space-y-6 mb-8">
                  {contactInfo.map((info) => (
                    <div key={info.title} className="flex gap-4">
                      <div className="shrink-0 w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center">
                        <info.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground mb-1">{info.title}</p>
                        {info.href ? (
                          <a
                            href={info.href}
                            target={info.href.startsWith("http") ? "_blank" : undefined}
                            rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-muted-foreground hover:text-accent transition-colors whitespace-pre-line"
                          >
                            {info.content}
                          </a>
                        ) : (
                          <p className="text-muted-foreground whitespace-pre-line">{info.content}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <div className="bg-secondary rounded-lg p-6 mb-8">
                  <h3 className="font-medium text-foreground mb-2">¿Prefiere WhatsApp?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Escríbanos directamente y le responderemos a la brevedad.
                  </p>
                  <Button asChild className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-white gap-2">
                    <a href="https://wa.me/5491112345678" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-5 w-5" />
                      Escribir por WhatsApp
                    </a>
                  </Button>
                </div>

                {/* Social Links */}
                <div>
                  <h3 className="font-medium text-foreground mb-4">Síguenos en redes</h3>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                        aria-label={social.label}
                      >
                        <social.icon className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="bg-secondary">
          <div className="container mx-auto px-4 py-12">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-6 text-center">
              Nuestra ubicación
            </h2>
          </div>
          <div className="h-[400px] bg-muted relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.016887889513!2d-58.38375908477034!3d-34.60373888045943!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccacb5f8e3a9d%3A0x8e3a9d5f8e3a9d5f!2sAv.%20Corrientes%201234%2C%20C1043%20CABA!5e0!3m2!1ses!2sar!4v1710000000000!5m2!1ses!2sar"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de García & Asociados"
              className="absolute inset-0"
            />
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-8 text-center">
                Preguntas frecuentes
              </h2>
              <div className="space-y-4">
                {[
                  {
                    q: "¿Cuánto tiempo tardan en responder?",
                    a: "Respondemos todas las consultas dentro de las 24-48 horas hábiles.",
                  },
                  {
                    q: "¿Pueden atenderme fuera del horario de oficina?",
                    a: "Sí, podemos coordinar citas fuera del horario habitual según disponibilidad. Contáctenos para coordinar.",
                  },
                  {
                    q: "¿Realizan consultas virtuales?",
                    a: "Sí, ofrecemos consultas por videollamada para su comodidad.",
                  },
                  {
                    q: "¿Cuáles son las formas de pago?",
                    a: "Aceptamos efectivo, transferencia bancaria y tarjetas de crédito. Los honorarios se coordinan según el tipo de caso.",
                  },
                ].map((faq, index) => (
                  <div key={index} className="bg-card border border-border rounded-lg p-6">
                    <h3 className="font-medium text-foreground mb-2">{faq.q}</h3>
                    <p className="text-muted-foreground text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
