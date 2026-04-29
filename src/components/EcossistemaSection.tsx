import {
  Search,
  MousePointerClick,
  FileText,
  Target,
  Flame,
  Zap,
  BarChart3,
  Pencil,
  TrendingUp,
} from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Google Ads",
    desc: "Campanhas estratégicas no Google para atrair clientes qualificados no momento exato em que estão buscando seus serviços.",
  },
  {
    icon: FileText,
    title: "Landing Page Otimizada",
    desc: "Página de destino profissional com design focado em conversão, responsiva e estruturada para receber tráfego pago com máxima performance.",
  },
  {
    icon: Flame,
    title: "Mapa de Calor",
    desc: "Análise visual do comportamento dos visitantes na landing page. Descubra onde clicam, até onde rolam e o que ignoram.",
  },
  {
    icon: Pencil,
    title: "Copy Focada em Conversão",
    desc: "Textos persuasivos e estratégicos escritos para guiar o visitante até a ação desejada, aumentando sua taxa de conversão.",
  },
  {
    icon: Target,
    title: "Traqueamento Completo",
    desc: "Configuração de pixels, tags e conversões para rastrear cada resultado e garantir dados precisos para otimização.",
  },
  {
    icon: MousePointerClick,
    title: "Alterações Estratégicas na LP",
    desc: "Ajustes mensais baseados em dados reais: testes A/B, novas seções, CTAs otimizados e melhorias contínuas na página.",
  },
  {
    icon: BarChart3,
    title: "Relatórios de Performance",
    desc: "Acompanhe cliques, impressões, custo por lead, taxa de conversão e ROI com relatórios claros e objetivos.",
  },
  {
    icon: TrendingUp,
    title: "Otimização Contínua",
    desc: "Campanhas constantemente refinadas: ajuste de lances, palavras-chave negativas, segmentação e criativos para maximizar resultados.",
  },
  {
    icon: Zap,
    title: "Resultados Rápidos",
    desc: "Comece a receber leads qualificados em poucos dias. Google Ads gera tráfego imediato enquanto a LP converte visitantes em clientes.",
  },
];

export const EcossistemaSection = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12 sm:mb-16">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4">
          Soluções
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
          Tráfego + LP + Conversão
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
          Gestão de Google Ads, landing page estratégica e otimização contínua. Tudo integrado para maximizar seus resultados.
        </p>
      </div>

      <div className="relative">
        {/* Subtle section glow */}
        <div className="absolute -inset-20 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {services.map((service, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-white/5 bg-card/40 p-8 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 shadow-xl"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
