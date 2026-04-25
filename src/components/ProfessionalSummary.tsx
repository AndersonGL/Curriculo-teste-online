import { Briefcase } from "lucide-react";

const ProfessionalSummary = () => {
  return (
    <section className="py-12 px-6 md:px-12 bg-card card-shadow">
      <div className="max-w-4xl mx-auto animate-slide-up" style={{ animationDelay: "0.3s", opacity: 0 }}>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Briefcase className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Resumo Profissional</h2>
        </div>

        <p className="text-muted-foreground leading-relaxed text-lg">
          Profissional fictícia com mais de <span className="text-foreground font-medium">6 anos de experiência</span> em
          qualidade de software, testes funcionais e automação. Vivência em squads ágeis, validação de APIs,
          criação de cenários BDD, análise de bugs e apoio a times de produto. Perfil organizado, colaborativo
          e orientado a métricas de qualidade, usabilidade e confiabilidade.
        </p>
      </div>
    </section>
  );
};

export default ProfessionalSummary;
