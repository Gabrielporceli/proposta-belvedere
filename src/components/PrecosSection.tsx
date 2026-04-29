import { Check } from "lucide-react";

const fase1Items = [
  "Landing page profissional e responsiva",
  "Copy estratégica focada em conversão",
  "Mapa de calor para análise de comportamento",
  "Design otimizado para performance",
  "Estrutura pensada para Google Ads",
];

const fase2Items = [
  "Gestão completa de tráfego pago (Google Ads)",
  "Traqueamento e configuração de conversões",
  "Alterações estratégicas na landing page",
  "Otimização contínua de campanhas",
  "Relatórios de performance mensais",
];

export const PrecosSection = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12 sm:mb-16">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4">
          Investimento
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
          Estrutura de Preços
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 sm:gap-10">
        {/* Fase 1 */}
        <div className="group rounded-[2rem] border border-white/5 bg-card/40 p-8 sm:p-10 relative transition-all duration-500 hover:border-white/10 shadow-2xl">
          <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground/60 mb-4">
            FASE 1 : ESTRUTURA
          </div>
          <h3 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2">
            Landing Page
          </h3>
          <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
            Criação da landing page com copy estratégica, design de alta conversão e mapa de calor integrado.
          </p>

          <div className="mb-10">
            <div className="text-4xl sm:text-5xl font-heading font-bold text-foreground">
              R$ 1.000
            </div>
            <div className="text-xs text-muted-foreground mt-2 font-medium tracking-wide uppercase">Pagamento Único</div>
          </div>

          <div className="space-y-6">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              O QUE ESTÁ INCLUSO
            </div>
            <ul className="space-y-4">
              {fase1Items.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="text-[11px] leading-relaxed text-primary bg-primary/5 rounded-xl p-4 border border-primary/10">
              Entrega em até 7 dias úteis, pronta para receber tráfego e converter pacientes.
            </div>
          </div>
        </div>

        {/* Fase 2 */}
        <div className="group rounded-[2rem] border border-white/10 bg-card p-8 sm:p-10 relative shadow-2xl transition-all duration-500 hover:border-primary/30 overflow-visible">
          <div className="relative">
            <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary mb-4">
              FASE 2 : ESCALA
            </div>
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2">
              Gestão de Tráfego
            </h3>
            <p className="text-sm text-muted-foreground mb-8 leading-relaxed font-normal">
              Gestão completa de Google Ads, traqueamento de cada lead e otimização contínua da performance.
            </p>

            <div className="mb-10">
              <div className="bg-white/5 rounded-2xl border border-white/5 p-6 shadow-inner">
                <div className="text-4xl sm:text-5xl font-heading font-bold text-primary">
                  R$ 800
                  <span className="text-sm font-normal text-muted-foreground ml-1">/mês</span>
                </div>
                <div className="text-[10px] text-muted-foreground mt-2 font-bold tracking-widest uppercase">Mensalidade Fixa (6 meses)</div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                O QUE ESTÁ INCLUSO
              </div>
              <ul className="space-y-4">
                {fase2Items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="text-[11px] leading-relaxed text-muted-foreground/60 italic mt-6 border-t border-white/5 pt-6">
                *Valor do investimento em mídia (Google Ads) não incluso. Definido conforme estratégia e orçamento do cliente.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
