import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Quanto tempo demora a desenvolver um website?",
    answer:
      "O tempo de desenvolvimento de um website é habitualmente de uma semana. No entanto, pode variar consoante a complexidade do projeto, sendo estabelecido com a empresa na conversa inicial.",
  },
  {
    question: "Qual é o investimento necessário para um website?",
    answer:
      "Cada projeto é único e o investimento depende das funcionalidades necessárias, complexidade do design e integrações requeridas. Após a nossa conversa inicial, preparo uma proposta detalhada com todos os custos e ofereço também opções de pagamento faseado para facilitar o processo.",
  },
  {
    question: "O website será otimizado para dispositivos móveis?",
    answer:
      "Sim, os websites serão otimizados para todos os dispositivos, incluindo telemóvel e tablet.",
  },
  {
    question: "Que tipo de suporte ofereço após o lançamento?",
    answer:
      "Ofereço suporte técnico contínuo após o lançamento do website, que inclui correção de bugs, atualizações de segurança, pequenas alterações de conteúdo e melhorias opcionais. Requer o pagamento de uma taxa mensal.",
  },
  {
    question: "Como é o processo de trabalho?",
    answer:
      "O processo começa com uma conversa gratuita para entender as suas necessidades. Depois, apresento uma proposta e, após aprovação, iniciamos o desenvolvimento do website. Haverá fases de revisão onde pode dar feedback, de modo a que o website fique de acordo com as suas preferências. Finalmente, lançamos o website e forneço todo o suporte necessário.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">Perguntas Frequentes</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-foreground mt-4 mb-6 text-balance">
            Respostas às suas dúvidas
          </h2>
          <p className="text-lg text-secondary-foreground/80">
            Encontre respostas às perguntas mais comuns sobre os meus serviços de desenvolvimento web.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl border border-border px-6 data-[state=open]:border-primary/50"
              >
                <AccordionTrigger className="text-left text-card-foreground hover:text-primary hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
