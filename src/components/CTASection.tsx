import { ArrowRight } from "lucide-react";

export const CTASection = () => {
  return (
    <section id="cta-final" className="py-16 sm:py-32 px-4 sm:px-6 max-w-4xl mx-auto text-center">
      <div className="relative rounded-[2rem] border border-white/5 bg-card/60 p-8 sm:p-16 md:p-24 overflow-hidden shadow-2xl">
        {/* Subtle bloom */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative">
          <p className="text-xs font-bold tracking-[0.4em] uppercase text-primary mb-6">
            PONTO DE PARTIDA
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-foreground mb-6 leading-tight">
            Pronto para virar o <span className="text-primary italic">jogo</span>?
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-md mx-auto mb-10 leading-relaxed">
            Vamos juntos transformar sua clínica em uma referência digital. O próximo passo é seu.
          </p>

          <div className="flex flex-col items-center gap-6">
            <a
              href="https://wa.me/5565981099630?text=Olá%20Gabriel,%20analisamos%20a%20proposta%20da%20CBD%20CONSULTAS%20e%20daremos%20continuidade%20no%20projeto"
              target="_blank"
              rel="noopener noreferrer"
              className="group btn-premium inline-flex items-center gap-4 text-white font-bold text-lg sm:text-xl px-12 sm:px-16 py-5 sm:py-6 rounded-xl transition-all duration-300 hover:scale-105"
            >
              Iniciar Projeto
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
            </a>

            <p className="text-[10px] sm:text-xs text-muted-foreground/40 uppercase tracking-[0.3em] font-medium">
              Validade desta proposta: 7 dias úteis
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
