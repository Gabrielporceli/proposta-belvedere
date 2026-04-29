import { Target, MessageSquare, BarChart3, PhoneCall } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Briefing & Estratégia",
    icon: Target,
    description: "Análise profunda do seu negócio para desenhar a rota ideal até o paciente.",
  },
  {
    step: "02",
    title: "Criação & Copy",
    icon: MessageSquare,
    description: "Desenvolvimento da landing page com foco total em conversão e persuasão.",
  },
  {
    step: "03",
    title: "Setup & Tráfego",
    icon: BarChart3,
    description: "Configuração do Google Ads e traqueamento para escala acelerada.",
  },
  {
    step: "04",
    title: "Go Live & Escala",
    icon: PhoneCall,
    description: "Campanhas ativas trazendo leads qualificados direto para seu WhatsApp.",
  },
];

export const JornadaSection = () => {
  return (
    <section id="jornada" className="py-24 sm:py-32 px-4 sm:px-6 max-w-6xl mx-auto overflow-hidden">
      <div className="text-center mb-16 sm:mb-24">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-foreground mb-6 tracking-tight">
          Do zero à venda em <span className="text-primary">4 etapas</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16 lg:gap-8">
        {steps.map(({ step, title, icon: Icon, description }, index) => (
          <div key={index} className="flex flex-col items-center text-center group relative">
            {/* Step Icon Container */}
            <div className="relative mb-8">
              <div className="size-24 sm:size-28 rounded-full border border-white/5 bg-card flex items-center justify-center transition-all duration-500 group-hover:border-primary/40 group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.2)] relative z-10 overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Icon className="size-8 sm:size-10 text-primary-foreground/80 group-hover:text-primary transition-colors duration-500" />
              </div>

              {/* Optional: Connecting line for larger screens */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 left-[120%] w-[60%] h-px bg-gradient-to-r from-white/10 to-transparent pointer-events-none" />
              )}
            </div>

            {/* Step Number */}
            <span className="text-xs font-bold tracking-[0.4em] text-primary uppercase mb-4">
              {step}
            </span>

            {/* Text Content */}
            <div className="space-y-3 px-2">
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground">
                {title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[240px] mx-auto font-normal">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
