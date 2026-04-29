import { Check, Globe, Search, Instagram, Target, ArrowRight, Sparkles, MessageCircle } from "lucide-react";

const servicos = [
  {
    icon: Globe,
    title: "Landing Page",
    price: "R$ 1.000",
    tipo: "pagamento unico",
    cor: "hsl(265 89% 65%)",
    corBg: "bg-primary/10",
    corBorder: "border-primary/20",
    desc: "Pagina de alta conversao focada em levar o visitante direto ao WhatsApp. Entrega em ate 7 dias uteis. Inclui mapa de calor, copy estrategica e estrutura otimizada para trafego pago.",
    items: ["Design responsivo e profissional", "Copy focada em conversao WhatsApp", "Mapa de calor integrado", "Estrutura otimizada para Google Ads", "Carregamento rapido (<2s)"],
  },
  {
    icon: Search,
    title: "Google Ads",
    price: "R$ 800",
    tipo: "/mes",
    cor: "hsl(142 76% 45%)",
    corBg: "bg-green-500/10",
    corBorder: "border-green-500/20",
    desc: "Gestao completa das campanhas de busca. Apareca no topo do Google quando o cliente ja esta procurando materiais de construcao. Canal de maior intencao de compra no nicho.",
    items: ["Campanhas de pesquisa no Google", "Configuracao de conversoes e rastreamento", "Otimizacao continua de lances e palavras-chave", "Alteracoes estrategicas na landing page", "Relatorio mensal de performance"],
    note: "Valor de midia nao incluso. Contrato minimo de 6 meses.",
  },
  {
    icon: Target,
    title: "Meta Ads",
    price: "R$ 800",
    tipo: "/mes",
    cor: "hsl(220 89% 65%)",
    corBg: "bg-blue-500/10",
    corBorder: "border-blue-500/20",
    desc: "Campanhas no Facebook e Instagram para captacao por interesse e remarketing para quem visitou o site mas nao entrou em contato. Criativos produzidos por empresa parceira especializada.",
    items: ["Campanhas de captacao no Facebook/Instagram", "Remarketing para visitantes do site", "Configuracao de pixel e eventos", "Relatorio mensal de performance"],
    note: "Criativos produzidos por empresa parceira. Valor de midia nao incluso. Contrato minimo de 6 meses.",
  },
  {
    icon: Instagram,
    title: "Gestao do Instagram",
    price: null,
    tipo: "personalizado",
    cor: "hsl(340 82% 60%)",
    corBg: "bg-pink-500/10",
    corBorder: "border-pink-500/20",
    desc: "Gerenciamos e publicamos os conteudos que voce disponibiliza, com analise de crescimento, direcionamento estrategico e analise de perfil. A frequencia de postagem e definida pelos conteudos que voce produz.",
    items: ["Publicacao e gerenciamento dos conteudos", "Analise de crescimento do perfil", "Analise de perfil e concorrencia", "Direcionamento estrategico do feed"],
  },
];

const barData = [
  { label: "Apenas\nRedes Sociais", val: 10 },
  { label: "Google Ads\n+ Site", val: 62 },
  { label: "Google + Meta\n+ Site", val: 85 },
  { label: "Ecossistema\nCompleto", val: 100 },
];

export const PrecosSection = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4">Investimento</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
          Monte o seu plano
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
          Cada servico funciona de forma independente. Quanto mais canais combinados, maior o alcance e a conversao. Contratos de no minimo 6 meses.
        </p>
      </div>

      {/* Grafico de barras */}
      <div className="mb-20 rounded-2xl border border-white/5 bg-card/40 p-8 overflow-hidden">
        <div className="mb-8">
          <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground/50 mb-1">Visualizacao</p>
          <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground">Potencial de alcance por combinacao de canais</h3>
        </div>
        <div className="flex items-end justify-around gap-3 h-48">
          {barData.map((item, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-3">
              <div className="w-full flex flex-col items-center justify-end h-40">
                <span className="text-xs font-bold mb-1" style={{ color: i === 0 ? "rgba(255,255,255,0.3)" : "hsl(265 89% 75%)" }}>
                  {i === 0 ? "" : `${item.val}%`}
                </span>
                <div
                  className="w-full rounded-t-lg"
                  style={{
                    height: `${item.val}%`,
                    background: i === 3
                      ? "linear-gradient(to top, hsl(265 89% 40%), hsl(265 89% 70%))"
                      : i === 0
                      ? "rgba(255,255,255,0.05)"
                      : "linear-gradient(to top, hsl(265 89% 30%), hsl(265 89% 55%))",
                    boxShadow: i > 0 ? "0 -4px 20px hsl(265 89% 50% / 0.25)" : "none",
                  }}
                />
              </div>
              <span className="text-[10px] text-center text-muted-foreground/60 leading-tight whitespace-pre-line font-medium">{item.label}</span>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-muted-foreground/40 italic mt-6 pt-4 border-t border-white/5">
          *Representacao relativa do potencial de alcance e conversao por combinacao de canais. Resultados variam conforme investimento em midia e mercado local.
        </p>
      </div>

      {/* Full Stack - destaque */}
      <div className="relative rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/5 via-card to-card p-8 sm:p-10 mb-12 overflow-visible shadow-2xl shadow-primary/5">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-primary px-5 py-1.5 rounded-full shadow-lg shadow-primary/30 z-10 whitespace-nowrap">
          <Sparkles className="w-3 h-3 text-white" />
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-white">Mais Popular</span>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

        <div className="relative grid md:grid-cols-2 gap-10 items-start pt-4">
          <div>
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2">Full Stack</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Todos os canais integrados. Maior alcance, maior conversao, ecossistema digital completo. Contrato minimo de 6 meses.
            </p>
            <div className="space-y-0 mb-6 rounded-xl border border-white/5 overflow-hidden">
              {[
                { label: "Landing Page", val: "R$ 1.000", obs: "pagamento unico" },
                { label: "Google Ads", val: "R$ 800/mes", obs: "gestao" },
                { label: "Meta Ads", val: "R$ 800/mes", obs: "gestao" },
                { label: "Instagram", val: "R$ 250/mes", obs: "gestao" },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between text-sm px-4 py-3 border-b border-white/5 last:border-0 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium">{row.label}</span>
                    <span className="text-[10px] text-muted-foreground/40 uppercase tracking-wider hidden sm:inline">{row.obs}</span>
                  </div>
                  <span className="text-primary font-bold font-heading text-sm">{row.val}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-green-500/5 border border-green-500/15 px-4 py-3 mb-6">
              <p className="text-[12px] text-green-400/90 leading-relaxed">
                Ao fechar Google Ads + Meta Ads juntos, o servico de menor valor ganha <span className="font-bold">50% de desconto</span> — Meta Ads por apenas <span className="font-bold">R$ 400/mes</span> a partir do 2o mes.
              </p>
            </div>

            <button
              onClick={() => document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-primary text-white font-bold text-base hover:scale-[1.02] transition-all shadow-lg shadow-primary/20"
            >
              Quero o Full Stack
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Grafico donut */}
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="relative w-44 h-44">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="35" fill="none" stroke="hsl(265 89% 60%)" strokeWidth="18" strokeDasharray="55 165" strokeDashoffset="0" />
                <circle cx="50" cy="50" r="35" fill="none" stroke="hsl(220 89% 60%)" strokeWidth="18" strokeDasharray="55 165" strokeDashoffset="-55" />
                <circle cx="50" cy="50" r="35" fill="none" stroke="hsl(340 82% 60%)" strokeWidth="18" strokeDasharray="20 165" strokeDashoffset="-110" />
                <circle cx="50" cy="50" r="35" fill="none" stroke="hsl(265 89% 30%)" strokeWidth="18" strokeDasharray="35 165" strokeDashoffset="-130" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs text-muted-foreground/60 font-medium">canais</span>
                <span className="text-2xl font-heading font-bold text-foreground">4</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {[
                { cor: "bg-primary", label: "Google Ads" },
                { cor: "bg-blue-500", label: "Meta Ads" },
                { cor: "bg-pink-500", label: "Instagram" },
                { cor: "bg-primary/30", label: "Landing Page" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${item.cor}`} />
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Servicos individuais */}
      <div className="flex items-center gap-3 mb-8">
        <div className="h-px flex-1 bg-white/5" />
        <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground/40">Ou contrate individualmente</span>
        <div className="h-px flex-1 bg-white/5" />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {servicos.map((mod, i) => (
          <div key={i} className={`group relative rounded-2xl border ${mod.corBorder} bg-card/30 p-7 hover:bg-card/50 transition-all duration-400 flex flex-col`}>
            <div className="flex items-start justify-between mb-5">
              <div className={`w-10 h-10 rounded-xl ${mod.corBg} flex items-center justify-center flex-shrink-0`} style={{ color: mod.cor }}>
                <mod.icon className="w-5 h-5" />
              </div>
              <div className="text-right">
                {mod.price ? (
                  <>
                    <div className="text-xl font-heading font-bold text-foreground">{mod.price}</div>
                    <div className="text-[10px] text-muted-foreground/60 uppercase tracking-widest">{mod.tipo}</div>
                  </>
                ) : (
                  <div className="text-right">
                    <div className="text-xs font-bold text-primary uppercase tracking-widest leading-tight">Monte seu plano<br/>personalizado</div>
                  </div>
                )}
              </div>
            </div>
            <h3 className="text-lg font-heading font-bold text-foreground mb-2">{mod.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">{mod.desc}</p>
            <ul className="space-y-2 flex-grow">
              {mod.items.map((item, j) => (
                <li key={j} className="flex items-center gap-2.5 text-xs text-muted-foreground">
                  <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: mod.cor }} />
                  {item}
                </li>
              ))}
            </ul>
            {mod.note && (
              <p className="text-[11px] text-muted-foreground/40 italic mt-5 pt-4 border-t border-white/5">{mod.note}</p>
            )}
            {!mod.price && (
              <button
                onClick={() => document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" })}
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-primary hover:text-white transition-colors group/btn"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Falar sobre o plano
                <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <button
          onClick={() => document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" })}
          className="inline-flex items-center gap-3 text-sm font-bold text-primary hover:text-white transition-colors group"
        >
          Montar meu plano
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  );
};
