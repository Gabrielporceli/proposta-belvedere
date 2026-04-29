import { X, Check, Info } from "lucide-react";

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
          Substitua a ausencia digital por uma maquina de geracao de contatos com trafego pago e landing page estrategica.
        </p>
      </div>

      <div id="investimento" className="grid md:grid-cols-2 gap-6 sm:gap-8 items-stretch pt-8">
        {/* Sem estrategia */}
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

        {/* Com a Goat */}
        <div className="group relative rounded-3xl border border-primary/30 bg-card p-6 sm:p-10 flex flex-col shadow-2xl transition-all hover:border-primary/50">
          <div className="relative flex flex-col flex-grow">
            <h3 className="text-base sm:text-lg font-heading font-semibold text-foreground mb-4">Com a Goat</h3>

            {/* Aviso de composicao do investimento */}
            <div className="rounded-xl border border-primary/15 bg-primary/5 px-4 py-3 mb-6 flex items-start gap-3">
              <Info className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                Os valores de gestao cobrem exclusivamente o trabalho estrategico e operacional da Goat.
                O investimento nas plataformas de anuncio (Google, Meta) e definido separadamente conforme seu orcamento.
              </p>
            </div>

            {/* Composicao visual */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center justify-between text-sm rounded-lg bg-white/[0.03] border border-white/5 px-4 py-3">
                <span className="text-muted-foreground">Gestao de campanhas</span>
                <span className="text-foreground font-bold font-heading">a partir de R$ 800/mes</span>
              </div>
              <div className="flex items-center justify-between text-sm rounded-lg bg-white/[0.03] border border-white/5 px-4 py-3">
                <span className="text-muted-foreground">Investimento na plataforma</span>
                <span className="text-primary font-bold font-heading">definido por voce</span>
              </div>
              <div className="flex items-center justify-between text-sm rounded-lg bg-primary/5 border border-primary/15 px-4 py-3">
                <span className="text-foreground font-semibold">Total mensal</span>
                <span className="text-primary font-bold font-heading">gestao + midia</span>
              </div>
            </div>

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
