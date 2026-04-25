import ResumeHeader from "@/components/ResumeHeader";
import ProfessionalSummary from "@/components/ProfessionalSummary";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import AdditionalInfo from "@/components/AdditionalInfo";
import ThemeToggle from "@/components/ThemeToggle";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <ThemeToggle />
      <ResumeHeader />
      <ProfessionalSummary />
      <ExperienceSection />
      <EducationSection />
      <AdditionalInfo />

      <footer className="py-6 text-center text-muted-foreground text-sm border-t border-border">
        <p>© {new Date().getFullYear()} Laura Mendes Ribeiro. Perfil fictício para demonstração.</p>
      </footer>
    </div>
  );
};

export default Index;
