import { Mail, MapPin, Target, Download, MessageCircle, Phone } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const ResumeHeader = () => {
  const whatsappNumber = "5519987234560";
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;
  const pdfUrl = "/curriculo-laura-mendes.pdf";
  const profilePhoto =
    "https://cdn.pixabay.com/photo/2021/08/17/16/00/woman-6553477_1280.jpg";

  return (
    <header className="hero-gradient text-primary-foreground py-16 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="animate-fade-in flex flex-col md:flex-row gap-8 items-center md:items-start">
          <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-primary-foreground/20 shadow-xl">
            <AvatarImage src={profilePhoto} alt="Laura Mendes Ribeiro" className="object-cover" />
            <AvatarFallback className="text-2xl bg-accent text-accent-foreground">LM</AvatarFallback>
          </Avatar>

          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
              Laura Mendes Ribeiro
            </h1>
            <div className="flex flex-wrap gap-4 mt-6 text-primary-foreground/80 justify-center md:justify-start">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Campinas/SP</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:laura.mendes.dev@example.com" className="hover:text-primary-foreground transition-colors">
                  laura.mendes.dev@example.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(19) 98723-4560</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-6 justify-center md:justify-start">
              <Button asChild className="bg-accent text-accent-foreground gap-2">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </Button>
              <Button
                asChild
                className="bg-primary-foreground text-primary gap-2 hover:text-primary transition-colors"
              >
                <a href={pdfUrl} download="Curriculo_Laura_Mendes.pdf">
                  <Download className="w-4 h-4" />
                  Download CV
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-10 animate-slide-up" style={{ animationDelay: "0.2s", opacity: 0 }}>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold mb-1">Objetivo Profissional</h2>
              <p className="text-primary-foreground/85 leading-relaxed max-w-2xl">
                Atuação como Analista de Qualidade de Software, com foco em automação de testes,
                melhoria contínua, documentação técnica e entrega de produtos digitais confiáveis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default ResumeHeader;
