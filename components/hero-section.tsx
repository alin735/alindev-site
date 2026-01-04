import Link from "next/link"
import { ArrowRight, Code, Palette, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="pt-24 lg:pt-32 pb-16 lg:pb-24 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-12">
          <div className="space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground leading-tight text-balance">
              Transformo o seu negócio num <span className="text-primary">website de sucesso</span>
            </h1>

            <p className="text-lg lg:text-xl text-secondary-foreground/80 leading-relaxed max-w-xl">
              Ajudo empresas a criarem websites profissionais que atraem mais clientes, aumentam o valor percebido e
              maximizam os rendimentos.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="#contacto">
                  Quero um Website
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10 bg-transparent"
              >
                <Link href="#sobre">Conhecer Mais</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-card rounded-2xl p-8 shadow-2xl border border-border">
              <div className="flex gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-destructive" />
                <div className="w-3 h-3 rounded-full bg-primary" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                  <Code className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-semibold text-card-foreground">Código Limpo</p>
                    <p className="text-sm text-muted-foreground">Melhor desempenho</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                  <Palette className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-semibold text-card-foreground">Design Moderno</p>
                    <p className="text-sm text-muted-foreground">Experiência de utilizador premium</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                  <Zap className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-semibold text-card-foreground">Alta Conversão</p>
                    <p className="text-sm text-muted-foreground">Otimizado para atrair clientes</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/30 rounded-full blur-3xl" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-secondary/50 rounded-full blur-2xl" />
          </div>
        </div>

        <div className="flex justify-center">
          <div className="max-w-3xl border-l-4 border-primary pl-6 bg-card/50 rounded-r-lg p-4">
            <p className="text-lg italic text-secondary-foreground/90 leading-relaxed">
              "84% dos consumidores dizem que o negócio é mais credível se tiver um website"
            </p>
            <p className="text-sm text-secondary-foreground/60 mt-2">-Verisign, num estudo online de 2015</p>
          </div>
        </div>
      </div>
    </section>
  )
}
