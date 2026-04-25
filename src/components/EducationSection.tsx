import { GraduationCap, Award } from "lucide-react";

const courses = [
  "Automação de Testes com Cypress",
  "Testes de API com Postman",
  "Scrum Foundation",
  "Introdução a SQL para QA",
];

const EducationSection = () => {
  return (
    <section className="py-12 px-6 md:px-12 bg-card">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="animate-slide-up" style={{ animationDelay: "0.8s", opacity: 0 }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-lg">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Formação Acadêmica</h2>
            </div>

            <div className="bg-background rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold text-foreground">
                Análise e Desenvolvimento de Sistemas
              </h3>
              <p className="text-primary font-medium mt-1">Graduação Tecnológica</p>
              <p className="text-muted-foreground mt-2">
                Faculdade Metropolitana de Tecnologia
              </p>
            </div>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: "0.9s", opacity: 0 }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Award className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Cursos Complementares</h2>
            </div>

            <div className="bg-background rounded-xl p-6 border border-border">
              <p className="text-sm text-muted-foreground mb-3">Cursos livres e certificações</p>
              <div className="flex flex-wrap gap-2">
                {courses.map((course, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
