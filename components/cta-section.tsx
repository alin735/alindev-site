"use client"

import type React from "react"

import { useState } from "react"
import { Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function CTASection() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    const form = e.currentTarget as HTMLFormElement
    const formData = new FormData(form)
    formData.append("access_key", "8b3afe82-b005-4a73-b431-718e442b39c0")

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        alert("Mensagem enviada com sucesso!")
        form.reset()
        setIsSubmitted(true)
      } else {
        alert("Erro ao enviar. Tenta novamente.")
      }
    } catch (error) {
      alert("Erro ao enviar. Verifica a tua internet.")
    } finally {
      setIsLoading(false)
    }
  }



  return (
    <section id="contacto" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <span className="text-primary font-semibold uppercase tracking-wider text-sm">Vamos Começar</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
              Pronto para transformar o seu negócio?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Preencha o formulário e entrarei em contacto consigo dentro de 24 horas para discutirmos como posso ajudar
              a sua empresa a crescer online.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-foreground">Consulta inicial gratuita</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-foreground">Proposta personalizada em 48h</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-foreground">Sem compromisso</span>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 lg:p-8 shadow-xl border border-border">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-card-foreground">Mensagem Enviada!</h3>
                <p className="text-muted-foreground">Obrigado pelo seu contacto. Responderei dentro de 24 horas.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-card-foreground">
                    Nome Completo
                  </Label>
                  <Input name="name" placeholder="O seu nome" required className="bg-background" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-card-foreground">
                    Email
                  </Label>
                  <Input name="email" type="email" placeholder="email@empresa.com" required className="bg-background" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company" className="text-card-foreground">
                    Empresa
                  </Label>
                  <Input name="company" placeholder="Nome da sua empresa" className="bg-background" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-card-foreground">
                    Mensagem
                  </Label>
                  <Textarea
                    name="message"
                    id="message"
                    placeholder="Descreva o projeto que tem em mente..."
                    rows={4}
                    required
                    className="bg-background resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    "A enviar..."
                  ) : (
                    <>
                      Enviar Mensagem
                      <Send className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
