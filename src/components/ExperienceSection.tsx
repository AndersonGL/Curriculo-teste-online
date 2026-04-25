import { Building2 } from "lucide-react";

interface Experience {
  company: string;
  role: string;
  period: string;
  responsibilities: string[];
}

const experiences: Experience[] = [
  {
    company: "Nexa Digital Labs",
    role: "Analista de Qualidade de Software Pleno",
    period: "Mar/2022 - Atual",
    responsibilities: [
      "Planejamento e execução de testes funcionais, regressivos e exploratórios",
      "Automação de testes end-to-end com Cypress e integração em pipelines de CI",
      "Mapeamento de defeitos, documentação de evidências e apoio ao refinamento de histórias",
    ],
  },
  {
    company: "Orbit Sistemas",
    role: "QA Tester",
    period: "Jan/2019 - Fev/2022",
    responsibilities: [
      "Validação de plataformas web e mobile para clientes de varejo",
      "Criação de roteiros de teste, massa de dados e relatórios de homologação",
      "Testes de API com Postman e acompanhamento de indicadores de qualidade",
    ],
  },
  {
    company: "PixelWave Studio",
    role: "Assistente de Suporte Técnico",
    period: "Ago/2017 - Dez/2018",
    responsibilities: [
      "Triagem de chamados, reprodução de falhas e comunicação com equipes de desenvolvimento",
      "Atualização de base de conhecimento e orientação de usuários finais",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section className="py-12 px-6 md:px-12 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8 animate-slide-up" style={{ animationDelay: "0.4s", opacity: 0 }}>
          <div className="p-2 bg-primary/10 rounded-lg">
            <Building2 className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Experiência Profissional</h2>
        </div>

        <div className="relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-border md:left-[11px]" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="relative pl-8 md:pl-10 animate-slide-left"
                style={{ animationDelay: `${0.5 + index * 0.15}s`, opacity: 0 }}
              >
                <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-background md:w-6 md:h-6 md:top-0.5" />

                <div className="bg-card rounded-xl p-6 card-shadow border border-border hover:border-primary/30 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{exp.company}</h3>
                      <p className="text-primary font-medium">{exp.role}</p>
                    </div>
                    <span className="text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full w-fit">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2 mt-4">
                    {exp.responsibilities.map((resp, respIndex) => (
                      <li key={respIndex} className="flex items-start gap-2 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
