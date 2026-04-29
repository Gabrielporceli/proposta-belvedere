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
    <section className="bg-black px-8 sm:px-12 md:px-16 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="section-label mb-6">05 · ROI</p>
          <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-[#F4F4F4]">
            Nao e custo,<br />
            e <em className="text-[#6829C0] not-italic">investimento.</em>
          </h2>
        </div>

        <div className="border-t border-white/[0.06] mb-16" />

        <div id="investimento" className="grid md:grid-cols-2 gap-5">
          {/* Sem estrategia */}
          <div className="border border-white/[0.06] rounded-2xl p-8 sm:p-10 bg-white/[0.02]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-white/40">Sem Estrategia Digital</h3>
              <span className="text-[9px] font-bold tracking-widest uppercase text-white/25 border border-white/[0.08] px-2 py-1 rounded">Situacao Atual</span>
            </div>
            <div className="text-3xl font-bold text-white/20 mb-1">Invisivel Online</div>
            <div className="text-xs text-white/25 mb-10">Sem trafego · Sem conversao · Sem dados</div>
            <ul className="space-y-4">
              {currentCosts.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <X className="w-4 h-4 text-red-500/50 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white/40">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Com a Goat */}
          <div className="border border-[#6829C0]/25 rounded-2xl p-8 sm:p-10 bg-[#6829C0]/[0.04]">
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#6829C0] mb-6">Com a Goat</h3>

            <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 mb-6 flex items-start gap-3">
              <Info className="w-4 h-4 text-[#6829C0]/70 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-white/40 leading-relaxed">
                Os valores cobrem exclusivamente o trabalho estrategico e operacional da Goat. O investimento nas plataformas de anuncio e definido separadamente conforme seu orcamento.
              </p>
            </div>

            <div className="space-y-1 mb-8">
              {[
                { label: "Gestao de campanhas", val: "a partir de R$ 800/mes" },
                { label: "Investimento na plataforma", val: "definido por voce" },
              ].map((row, i) => (
                <div key={i} className={`flex items-center justify-between text-sm px-4 py-3 rounded-lg ${i === 1 ? "bg-[#6829C0]/10 border border-[#6829C0]/15" : "bg-white/[0.03] border border-white/[0.04]"}`}>
                  <span className="text-white/50">{row.label}</span>
                  <span className={`font-bold text-sm ${i === 1 ? "text-[#6829C0]" : "text-[#F4F4F4]"}`}>{row.val}</span>
                </div>
              ))}
            </div>

            <ul className="space-y-3 mb-10">
              {savingsBenefits.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-[#6829C0]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 text-[#6829C0]" />
                  </div>
                  <span className="text-sm text-white/55">{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full py-4 rounded-xl bg-[#6829C0] text-white font-bold text-base hover:bg-[#7a35d8] transition-all"
            >
              Comecar Agora
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
