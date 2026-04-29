import { TrendingUp, AlertTriangle } from "lucide-react";

export const MomentoAtualSection = () => {
  return (
    <section id="momento-atual" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12 sm:mb-16">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4">
          Diagnostico
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
          O Momento Atual
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
          O mercado de materiais de construcao e acabamento e altamente buscado no Google. Quem nao aparece, perde para o concorrente.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="relative rounded-2xl border border-white/5 bg-card/50 p-8 sm:p-10 group hover:border-primary/40 transition-all duration-500 hover:scale-[1.02] shadow-2xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
              <TrendingUp className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-heading font-semibold text-foreground">Oportunidade</h3>
          </div>
          <ul className="space-y-4">
            {[
              "Aparecer no topo do Google quando alguem busca materiais de construcao em Mato Grosso.",
              "Landing page estrategica que converte visitantes em clientes pelo WhatsApp.",
              "Gestao do Instagram com conteudo profissional para fortalecer a marca e gerar autoridade.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 group/item">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 group-hover/item:scale-150 transition-transform" />
                <span className="text-muted-foreground text-sm sm:text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative rounded-2xl border border-white/5 bg-card/50 p-8 sm:p-10 group hover:border-destructive/40 transition-all duration-500 hover:scale-[1.02] shadow-2xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center group-hover:bg-destructive transition-colors">
              <AlertTriangle className="w-6 h-6 text-destructive group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-heading font-semibold text-foreground">O Desafio</h3>
          </div>
          <ul className="space-y-4">
            {[
              "Sem presenca no Google, clientes escolhem o concorrente que aparece primeiro.",
              "Sem uma landing page dedicada, o trafego pago e desperdicado em paginas que nao convertem.",
              "Sem gestao profissional do Instagram, a marca perde credibilidade e alcance organico.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 group/item">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive/60 flex-shrink-0 group-hover/item:scale-150 transition-transform" />
                <span className="text-muted-foreground text-sm sm:text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
