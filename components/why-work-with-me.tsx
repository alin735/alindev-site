import { CheckCircle2, TrendingUp, Users, Award, Clock, Shield } from "lucide-react"

const benefits = [
  {
    icon: TrendingUp,
    title: "Aumento de Conversões",
    description: "Websites desenhados estrategicamente para converter visitantes em clientes pagantes.",
  },
  {
    icon: Users,
    title: "Mais Clientes",
    description: "Presença online profissional que atrai e retém mais clientes para o seu negócio.",
  },
  {
    icon: Award,
    title: "Valor Percebido",
    description: "Um website premium aumenta a credibilidade e o valor da sua marca no mercado.",
  },
  {
    icon: Clock,
    title: "Entrega Rápida",
    description: "Projetos entregues dentro do prazo, sem comprometer a qualidade ou atenção ao detalhe.",
  },
  {
    icon: Shield,
    title: "Suporte Contínuo",
    description: "Acompanhamento pós-lançamento para garantir que o seu website funciona perfeitamente.",
  },
  {
    icon: CheckCircle2,
    title: "Resultados Garantidos",
    description: "Compromisso total com a sua satisfação e o sucesso do seu projeto digital.",
  },
]

export function WhyWorkWithMe() {
  return (
    <section id="porquê" className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">Porquê Trabalhar Comigo</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-foreground mt-4 mb-6 text-balance">
            O parceiro certo para o sucesso digital da sua empresa
          </h2>
          <p className="text-lg text-secondary-foreground/80">
            Não desenvolvo apenas websites. Crio ferramentas de crescimento que transformam visitantes em clientes e
            aumentam os rendimentos do seu negócio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="p-6 bg-card rounded-xl border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
