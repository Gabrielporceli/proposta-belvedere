import { X, Check } from "lucide-react";

const currentCosts = [
  "Sem presenca no Google = invisivel para quem busca materiais de construcao.",
  "Concorrentes aparecem no topo e captam seus clientes todo dia.",
  "Sem rastreamento, sem dados, sem otimizacao.",
  "Investimento em midia sem estrategia = dinheiro desperdicado.",
];

const savingsBenefits = [
  "Apareca no topo do Google para quem busca seu produto agora.",
  "Landing page otimizada com botao de WhatsApp estrategico.",
  "Mapa de calor para entender o comportamento do visitante.",
  "Rastreamento completo de cada contato gerado.",
  "Otimizacao mensal baseada em dados reais.",
];

export const InvestimentoSection = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12 sm:mb-16">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4">ROI</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
          Nao e Custo, e <span className="text-primary">Investimento</span>
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
          Substitua a ausencia digital por uma maquina de geracao de contatos com Google Ads e Landing Page estrategica.
        </p>
      </div>

      <div id="investimento" className="grid md:grid-cols-2 gap-6 sm:gap-8 items-stretch pt-8">
        <div className="rounded-2xl border border-white/5 bg-card/50 p-6 sm:p-10 flex flex-col transition-all hover:border-white/10">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base sm:text-lg font-heading font-semibold text-foreground">Sem Estrategia Digital</h3>
            <span className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground bg-white/5 px-2 py-1 rounded">Situacao Atual</span>
          </div>
          <div className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-1">Invisivel Online</div>
          <div className="text-xs text-muted-foreground mb-8">Sem trafego, sem conversao, sem dados</div>
          <ul className="space-y-4 mb-8 flex-grow">
            {currentCosts.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                <X className="w-5 h-5 text-destructive/60 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="group relative rounded-3xl border border-primary/30 bg-card p-6 sm:p-10 flex flex-col shadow-2xl transition-all hover:border-primary/50 overflow-visible">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1.5 rounded-full z-10 shadow-lg">
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-white uppercase">Recomendado</span>
          </div>
          <div className="relative flex flex-col flex-grow">
            <h3 className="text-base sm:text-lg font-heading font-semibold text-foreground mb-2">Com a Goat</h3>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-4xl sm:text-5xl font-heading font-bold text-primary">R$ 800</span>
              <span className="text-sm text-muted-foreground">/mes</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground mb-8 leading-relaxed">
              Gestao de Google Ads + LP estrategica focada em WhatsApp.<br />
              <span className="text-primary font-semibold">Transformando trafego em clientes reais.</span>
            </p>
            <ul className="space-y-4 flex-grow">
              {savingsBenefits.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-10 w-full py-4 rounded-xl bg-primary text-white font-bold text-lg hover:scale-[1.02] transition-all shadow-lg shadow-primary/20"
            >
              Comecar Agora
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
