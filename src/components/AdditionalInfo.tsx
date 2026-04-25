import { DollarSign, MapPinned } from "lucide-react";

const AdditionalInfo = () => {
  return (
    <section className="py-12 px-6 md:px-12 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6 animate-slide-up" style={{ animationDelay: "1s", opacity: 0 }}>
          <div className="flex items-center gap-4 bg-card rounded-xl p-5 border border-border card-shadow">
            <div className="p-3 bg-primary/10 rounded-lg">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Pretensão Salarial</h3>
              <p className="text-muted-foreground">A negociar</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-card rounded-xl p-5 border border-border card-shadow">
            <div className="p-3 bg-primary/10 rounded-lg">
              <MapPinned className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Disponibilidade</h3>
              <p className="text-muted-foreground">Campinas, remoto ou híbrido</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdditionalInfo;
