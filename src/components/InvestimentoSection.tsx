import { X, Check } from "lucide-react";
import goatLogo from "@/assets/goat-logo.png";

const currentCosts = [
  "Sem presença no Google = invisível para quem busca.",
  "Landing pages genéricas que não convertem.",
  "Sem traqueamento, sem dados, sem otimização.",
  "Investimento em mídia sem estratégia = dinheiro perdido.",
];

const savingsBenefits = [
  "Apareça no topo do Google para quem busca seu serviço.",
  "Landing page otimizada com copy de conversão.",
  "Mapa de calor para entender o comportamento do visitante.",
  "Traqueamento completo de cada lead gerado.",
  "Otimização mensal baseada em dados reais.",
];

export const InvestimentoSection = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12 sm:mb-16">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4">
          ROI
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
          Não é Custo, é <span className="text-primary">Investimento</span>
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
          Substitua a ausência digital por uma máquina de geração de leads com Google Ads + Landing Page estratégica.
        </p>
      </div>

      <div id="investimento" className="grid md:grid-cols-2 gap-6 sm:gap-8 items-stretch pt-8">
        {/* Custo atual */}
        <div className="rounded-2xl border border-white/5 bg-card/50 p-6 sm:p-10 flex flex-col transition-all hover:border-white/10">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base sm:text-lg font-heading font-semibold text-foreground">Sem Estratégia Digital</h3>
            <span className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground bg-white/5 px-2 py-1 rounded">Custo Atual</span>
          </div>
          <div className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-1">
            Invisível Online
          </div>
          <div className="text-xs text-muted-foreground mb-8">Sem tráfego, sem conversão, sem dados</div>

          <ul className="space-y-4 mb-8 flex-grow">
            {currentCosts.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                <X className="w-5 h-5 text-destructive/60 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Com gestão */}
        <div className="group relative rounded-3xl border border-primary/30 bg-card p-6 sm:p-10 flex flex-col shadow-2xl transition-all hover:border-primary/50 overflow-visible">
          {/* Badge Recomendado */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1.5 rounded-full z-10 shadow-lg">
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-white uppercase">Recomendado</span>
          </div>

          <div className="relative flex flex-col flex-grow">
            <h3 className="text-base sm:text-lg font-heading font-semibold text-foreground mb-2">Com a Goat</h3>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-4xl sm:text-5xl font-heading font-bold text-primary">R$ 800</span>
              <span className="text-sm text-muted-foreground">/mês</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground mb-8 leading-relaxed">
              Gestão de tráfego + LP estratégica, contrato de 6 meses. <br />
              <span className="text-primary font-semibold">Transformando investimento em faturamento.</span>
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
              onClick={() => document.getElementById('cta-final')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-10 w-full py-4 rounded-xl bg-primary text-white font-bold text-lg hover:scale-[1.02] transition-all shadow-lg shadow-primary/20"
            >
              Começar Agora
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
