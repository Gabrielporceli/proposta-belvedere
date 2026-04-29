import { Check, Search, FileText, Flame, BarChart3, MousePointerClick, TrendingUp } from "lucide-react";

const tabs = [
  {
    label: "Google Ads",
    icon: Search,
    title: "Campanhas que Geram Leads",
    desc: "Gestão estratégica de Google Ads focada em atrair clientes qualificados no momento exato da busca. Otimização contínua de palavras-chave, lances e segmentação para maximizar seu ROI.",
    items: [
      "Campanhas de pesquisa e display",
      "Segmentação por palavras-chave estratégicas",
      "Otimização contínua de lances e orçamento",
      "Relatórios mensais de performance",
    ],
    mockup: (
      <div className="bg-card rounded-2xl border border-white/5 shadow-2xl overflow-hidden relative group">
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 border-b border-primary/20 bg-[#1f1f1f]/80 backdrop-blur-sm relative z-10">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500 shadow-sm"></div>
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500 shadow-sm"></div>
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500 shadow-sm"></div>
          </div>
          <div className="flex-1 text-center">
            <span className="text-[10px] sm:text-xs text-[#F4F4F4] font-mono font-semibold">google_ads_dashboard</span>
          </div>
          <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center bg-primary/20 rounded">
            <Search className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-primary" />
          </div>
        </div>

        <div className="p-3 sm:p-5 space-y-3 sm:space-y-4 bg-gradient-to-b from-[#161616] to-[#141414] relative z-10">
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1 mb-3">
              <span className="text-xs text-[#F4F4F4]/70 font-semibold uppercase tracking-wide">Campanhas Ativas</span>
              <div className="flex items-center gap-1.5 bg-green-500/20 px-2.5 py-1 rounded-full border border-green-500/30">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs text-green-400 font-bold">Ativo</span>
              </div>
            </div>

            {[
              { name: "Pesquisa - Serviços", clicks: "342", cpc: "R$ 1,20", conv: "28" },
              { name: "Display - Remarketing", clicks: "189", cpc: "R$ 0,85", conv: "12" },
              { name: "Pesquisa - Marca", clicks: "156", cpc: "R$ 0,45", conv: "31" },
            ].map((campaign, i) => (
              <div key={i} className="bg-[#2a2a2a]/60 rounded-xl p-3 border border-primary/10 flex items-center justify-between">
                <div>
                  <div className="text-sm text-[#F4F4F4] font-medium">{campaign.name}</div>
                  <div className="text-xs text-[#F4F4F4]/50">CPC: {campaign.cpc}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-primary">{campaign.conv} leads</div>
                  <div className="text-xs text-[#F4F4F4]/50">{campaign.clicks} cliques</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-primary/20">
            <div className="text-center bg-primary/10 rounded-lg p-2 sm:p-3 border border-primary/20">
              <div className="text-lg sm:text-2xl font-bold text-primary mb-1">687</div>
              <div className="text-[10px] sm:text-xs text-[#F4F4F4]/70 font-medium">Cliques</div>
            </div>
            <div className="text-center bg-primary/10 rounded-lg p-2 sm:p-3 border border-primary/20">
              <div className="text-lg sm:text-2xl font-bold text-primary mb-1">71</div>
              <div className="text-[10px] sm:text-xs text-[#F4F4F4]/70 font-medium">Leads</div>
            </div>
            <div className="text-center bg-primary/10 rounded-lg p-2 sm:p-3 border border-primary/20">
              <div className="text-lg sm:text-2xl font-bold text-primary mb-1">10.3%</div>
              <div className="text-[10px] sm:text-xs text-[#F4F4F4]/70 font-medium">Conversão</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    label: "Landing Page",
    icon: FileText,
    title: "LP que Converte Visitantes em Leads",
    desc: "Landing page profissional com copy estratégica focada em conversão, design responsivo e estrutura otimizada para receber tráfego pago do Google Ads.",
    items: [
      "Design profissional e responsivo",
      "Copy persuasiva focada em conversão",
      "Formulários otimizados para captura de leads",
      "Carregamento rápido e SEO técnico",
    ],
    mockup: (
      <div className="bg-card rounded-2xl border border-white/5 shadow-2xl overflow-hidden relative group">
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 border-b border-primary/20 bg-[#1f1f1f]/80 backdrop-blur-sm relative z-10">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500 shadow-sm"></div>
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500 shadow-sm"></div>
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500 shadow-sm"></div>
          </div>
          <div className="flex-1 text-center">
            <span className="text-[10px] sm:text-xs text-[#F4F4F4] font-mono font-semibold">landing_page</span>
          </div>
          <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center bg-primary/20 rounded">
            <FileText className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-primary" />
          </div>
        </div>

        <div className="p-3 sm:p-5 space-y-3 sm:space-y-4 bg-gradient-to-b from-[#161616] to-[#141414] relative z-10">
          {/* LP Preview */}
          <div className="space-y-3">
            <div className="bg-[#2a2a2a]/60 rounded-xl p-4 border border-primary/10">
              <div className="h-3 w-3/4 bg-primary/30 rounded mb-2"></div>
              <div className="h-2 w-full bg-[#F4F4F4]/10 rounded mb-1"></div>
              <div className="h-2 w-5/6 bg-[#F4F4F4]/10 rounded mb-3"></div>
              <div className="h-8 w-1/3 bg-primary/40 rounded-lg"></div>
            </div>
            <div className="bg-[#2a2a2a]/60 rounded-xl p-4 border border-primary/10">
              <div className="flex gap-2 mb-2">
                <div className="h-2 w-2 rounded-full bg-primary/40"></div>
                <div className="h-2 w-20 bg-[#F4F4F4]/10 rounded"></div>
              </div>
              <div className="flex gap-2 mb-2">
                <div className="h-2 w-2 rounded-full bg-primary/40"></div>
                <div className="h-2 w-24 bg-[#F4F4F4]/10 rounded"></div>
              </div>
              <div className="flex gap-2">
                <div className="h-2 w-2 rounded-full bg-primary/40"></div>
                <div className="h-2 w-16 bg-[#F4F4F4]/10 rounded"></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-primary/20">
            <div className="bg-primary/15 rounded-xl p-3 sm:p-4 border border-primary/30 shadow-lg">
              <div className="text-lg sm:text-2xl font-bold text-primary mb-1">&lt;2s</div>
              <div className="text-[10px] sm:text-xs text-[#F4F4F4]/70 font-medium">Load Time</div>
            </div>
            <div className="bg-primary/15 rounded-xl p-3 sm:p-4 border border-primary/30 shadow-lg">
              <div className="text-lg sm:text-2xl font-bold text-primary mb-1">100%</div>
              <div className="text-[10px] sm:text-xs text-[#F4F4F4]/70 font-medium">Responsiva</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    label: "Mapa de Calor",
    icon: Flame,
    title: "Dados Visuais de Comportamento",
    desc: "Mapa de calor integrado à landing page para entender exatamente como os visitantes interagem: onde clicam, até onde rolam e quais elementos ignoram. Dados reais para decisões estratégicas.",
    items: [
      "Heatmap de cliques e scroll",
      "Gravação de sessões de visitantes",
      "Análise de pontos de abandono",
      "Insights para otimização contínua da LP",
    ],
    mockup: (
      <div className="bg-card rounded-2xl border border-white/5 shadow-2xl overflow-hidden relative group">
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 border-b border-primary/20 bg-[#1f1f1f]/80 backdrop-blur-sm relative z-10">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500 shadow-sm"></div>
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500 shadow-sm"></div>
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500 shadow-sm"></div>
          </div>
          <div className="flex-1 text-center">
            <span className="text-[10px] sm:text-xs text-[#F4F4F4] font-mono font-semibold">mapa_de_calor</span>
          </div>
          <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center bg-primary/20 rounded">
            <Flame className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-primary" />
          </div>
        </div>

        <div className="p-3 sm:p-5 space-y-3 sm:space-y-4 bg-gradient-to-b from-[#161616] to-[#141414] relative z-10">
          {/* Heatmap visualization */}
          <div className="relative bg-[#2a2a2a]/60 rounded-xl p-4 border border-primary/10 h-40">
            <div className="absolute top-4 left-6 w-12 h-12 rounded-full bg-red-500/40 blur-md"></div>
            <div className="absolute top-3 left-5 w-8 h-8 rounded-full bg-red-500/60 blur-sm"></div>
            <div className="absolute top-8 right-8 w-10 h-10 rounded-full bg-yellow-500/30 blur-md"></div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-16 h-10 rounded-full bg-red-500/50 blur-md"></div>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-10 h-6 rounded-full bg-red-500/70 blur-sm"></div>
            <div className="absolute top-1/2 right-12 w-6 h-6 rounded-full bg-green-500/20 blur-sm"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs text-[#F4F4F4]/40 font-mono">Heatmap Preview</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-primary/20">
            <div className="text-center bg-primary/10 rounded-lg p-2 sm:p-3 border border-primary/20">
              <div className="text-lg sm:text-2xl font-bold text-primary mb-1">847</div>
              <div className="text-[10px] sm:text-xs text-[#F4F4F4]/70 font-medium">Cliques</div>
            </div>
            <div className="text-center bg-primary/10 rounded-lg p-2 sm:p-3 border border-primary/20">
              <div className="text-lg sm:text-2xl font-bold text-primary mb-1">62%</div>
              <div className="text-[10px] sm:text-xs text-[#F4F4F4]/70 font-medium">Scroll Depth</div>
            </div>
            <div className="text-center bg-primary/10 rounded-lg p-2 sm:p-3 border border-primary/20">
              <div className="text-lg sm:text-2xl font-bold text-primary mb-1">23</div>
              <div className="text-[10px] sm:text-xs text-[#F4F4F4]/70 font-medium">Sessões</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
];

export const FeatureTabsSection = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-12 sm:space-y-16">
      {tabs.map((tab, i) => (
        <div
          key={i}
          className={`grid md:grid-cols-2 gap-8 sm:gap-12 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
        >
          <div className={i % 2 === 1 ? "md:order-2" : ""}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 bg-primary rounded flex items-center justify-center">
                <tab.icon className="w-2.5 h-2.5 text-white" />
              </div>
              <p className="text-xs font-bold tracking-[0.3em] uppercase text-primary">
                {tab.label}
              </p>
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              {tab.title}
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
              {tab.desc}
            </p>
            <ul className="space-y-2">
              {tab.items.map((item, j) => (
                <li key={j} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={i % 2 === 1 ? "md:order-1" : ""}>
            <div className="relative">
              <div
                className="absolute inset-0 rounded-2xl opacity-60"
                style={{ background: "var(--gradient-glow)", filter: "blur(50px)" }}
              />
              <div className="relative rounded-2xl overflow-hidden">
                {tab.mockup}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};
