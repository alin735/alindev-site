import { Code2, Database, Figma, Globe, Layers, Smartphone } from "lucide-react"

const skills = [
  {
    icon: Code2,
    title: "Frontend Development",
    description: "React, Next.js, TypeScript, Tailwind CSS",
  },
  {
    icon: Database,
    title: "Backend Development",
    description: "Node.js, APIs REST, Bases de dados",
  },
  {
    icon: Figma,
    title: "Web Design",
    description: "UI/UX Design, Figma, Prototipagem",
  },
  {
    icon: Smartphone,
    title: "Responsivo",
    description: "Mobile-first, Cross-browser",
  },
  {
    icon: Globe,
    title: "SEO & Performance",
    description: "Otimização, Core Web Vitals",
  },
  {
    icon: Layers,
    title: "Full-Stack",
    description: "Soluções completas end-to-end",
  },
]

export function AboutSection() {
  return (
    <section id="sobre" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <span className="text-primary font-semibold uppercase tracking-wider text-sm">Sobre Mim</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
              Desenvolvedor web com paixão por resultados
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                O meu nome é Alin e sou um desenvolvedor web com vasto conhecimento em programação, desenvolvimento de
                sites, webdesign e construção de backend e frontend. A minha missão é transformar a presença digital de
                empresas através de websites que realmente funcionam.
              </p>
              <p>
                Procuro ajudar empresas a aumentarem sua visibilidade online, a terem mais clientes e a aumentar os seus
                rendimentos através de websites profissionais já otimizados.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.title}
                className="p-5 bg-card rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 group"
              >
                <skill.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-card-foreground mb-1">{skill.title}</h3>
                <p className="text-sm text-muted-foreground">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
