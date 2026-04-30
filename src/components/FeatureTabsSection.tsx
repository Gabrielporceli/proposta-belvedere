import { useEffect, useRef, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function useCountUp(target: number, duration = 1800, decimals = 0) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setStarted(true); observer.unobserve(el); }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((ease * target).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(tick);
      else setCount(target);
    };
    requestAnimationFrame(tick);
  }, [started, target, duration, decimals]);

  return { ref, count };
}
import { Check, TrendingUp, Users, Search, Smartphone, BarChart3, Zap, Target, Instagram } from "lucide-react";

const nichoStats = [
  { target: 1.2, suffix: "M+", label: "buscas/mes por material de construcao no Brasil", decimals: 1 },
  { target: 76, suffix: "%", label: "das buscas locais resultam em visita ou contato", decimals: 0 },
  { target: 88, suffix: "%", label: "dos consumidores pesquisam online antes de comprar", decimals: 0 },
  { target: 0.90, prefix: "R$ ", suffix: "", label: "CPC medio no setor — um dos mais baixos do mercado", decimals: 2 },
];

function StatCard({ stat }: { stat: typeof nichoStats[0] }) {
  const { ref, count } = useCountUp(stat.target, 1800, stat.decimals);
  const display = `${stat.prefix ?? ""}${stat.decimals === 2 ? count.toFixed(2).replace(".", ",") : count}${stat.suffix}`;
  return (
    <div ref={ref} className="bg-black p-8 hover:bg-white/[0.02] transition-colors">
      <div className="text-[clamp(1.8rem,4vw,3rem)] font-bold text-[#6829C0] leading-none mb-3 tabular-nums">{display}</div>
      <div className="text-xs text-white/40 leading-relaxed">{stat.label}</div>
    </div>
  );
}


const googleData = [
  { label: "material de construcao Mato Grosso", volume: "12.100/mes", intencao: "Alta" },
  { label: "loja de construcao perto de mim", volume: "9.900/mes", intencao: "Alta" },
  { label: "telha metalica preco MT", volume: "4.400/mes", intencao: "Alta" },
  { label: "acabamento para casa construcao", volume: "8.100/mes", intencao: "Media" },
];

const features = [
  {
    icon: Search,
    num: "01",
    title: "Alta intencao de compra no Google",
    desc: "Quando alguem digita 'material de construcao em [cidade]' no Google, essa pessoa ja decidiu comprar. Diferente das redes sociais, o Google captura demanda ativa — o cliente esta pronto.",
    highlight: "O nicho de construcao tem CPC baixo e alta taxa de conversao comparado a outros segmentos.",
    visual: [
      { kw: "material construcao Cuiaba", pos: "#1", cpc: "R$ 0,87" },
      { kw: "loja acabamento MT", pos: "#2", cpc: "R$ 0,72" },
      { kw: "construcao e reforma perto", pos: "#1", cpc: "R$ 1,10" },
    ],
  },
  {
    icon: Smartphone,
    num: "02",
    title: "Landing Page focada em WhatsApp",
    desc: "Uma pagina simples, rapida e direta. O unico objetivo e levar o visitante a clicar no botao do WhatsApp. Sem distracao, sem menu, sem links — so conversao.",
    highlight: "Clientes de construcao preferem contato rapido. O WhatsApp e o canal de maior conversao nesse nicho.",
    visual: null,
  },
  {
    icon: Target,
    num: "03",
    title: "Meta Ads para remarketing e captacao",
    desc: "Enquanto o Google captura quem ja busca, o Meta impacta por interesse e comportamento. Ideal para remarketing: reimpactar quem visitou o site mas nao entrou em contato.",
    highlight: "Criativos produzidos por empresa parceira especializada em campanhas multi-plataforma.",
    visual: null,
  },
  {
    icon: Instagram,
    num: "04",
    title: "Gestao e crescimento do Instagram",
    desc: "Presenca ativa no Instagram gera autoridade e confianca. Publicamos e gerenciamos os conteudos que voce disponibiliza, com analise de crescimento e direcionamento estrategico.",
    highlight: "Um Instagram ativo funciona como prova social e complementa as campanhas de trafego pago.",
    visual: [
      { kw: "Seguidores atuais", pos: "2.642", cpc: "" },
      { kw: "Publicacao dos conteudos", pos: "Gerenciada", cpc: "" },
      { kw: "Analise de crescimento", pos: "Mensal", cpc: "" },
    ],
  },
];

export const FeatureTabsSection = () => {
  return (
    <section className="bg-black px-8 sm:px-12 md:px-16 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="section-label mb-6">04 · Por que anunciar agora</p>
          <div className="grid md:grid-cols-2 gap-4 items-end">
            <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-[#F4F4F4]">
              O mercado ja<br />
              esta <em className="text-[#6829C0] not-italic">buscando.</em>
            </h2>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs md:ml-auto">
              O setor de construcao e acabamento tem um dos melhores custos por clique do mercado. Quem anunciar primeiro domina a regiao.
            </p>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mb-16" />

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04] mb-16">
          {nichoStats.map((stat, i) => (
            <StatCard key={i} stat={stat} />
          ))}
        </div>

        {/* Tabela de buscas */}
        <div className="border border-white/[0.06] rounded-2xl overflow-hidden mb-24">
          <div className="border-b border-white/[0.06] px-6 py-4 flex items-center gap-3 bg-white/[0.02]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#6829C0] animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-white/40">Volume de Busca no Google — Palavras-chave do Nicho</span>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {googleData.map((row, i) => (
              <div key={i} className="flex items-center justify-between px-6 py-4 hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center gap-3">
                  <Search className="w-3.5 h-3.5 text-white/20 flex-shrink-0" />
                  <span className="text-sm text-white/60 font-mono">"{row.label}"</span>
                </div>
                <div className="flex items-center gap-5">
                  <span className="text-sm font-bold text-[#6829C0]">{row.volume}</span>
                  <span className={`text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded-full border ${row.intencao === "Alta" ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"}`}>
                    {row.intencao}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="px-6 py-3 border-t border-white/[0.04] bg-white/[0.01]">
            <span className="text-[10px] text-white/25 italic">*Estimativas baseadas em dados do Google Keyword Planner para a regiao Centro-Oeste</span>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-0 divide-y divide-white/[0.06]">
          {features.map((feat, i) => (
            <div key={i} className="py-12 grid md:grid-cols-2 gap-10 items-start">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-[10px] font-bold tracking-widest text-white/20">{feat.num}</span>
                  <div className="w-7 h-7 rounded-lg bg-[#6829C0]/15 flex items-center justify-center">
                    <feat.icon className="w-3.5 h-3.5 text-[#6829C0]" />
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F4F4F4] mb-4 leading-tight">{feat.title}</h3>
                <p className="text-sm text-white/45 leading-relaxed mb-5">{feat.desc}</p>
                <div className="flex items-start gap-2 border-l-2 border-[#6829C0]/40 pl-4">
                  <p className="text-xs text-[#6829C0]/70 leading-relaxed">{feat.highlight}</p>
                </div>
              </div>

              <div className="border border-white/[0.06] rounded-xl p-6 bg-white/[0.02]">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[9px] font-mono text-white/30 tracking-widest uppercase">ao vivo</span>
                </div>
                {feat.visual ? (
                  <div className="space-y-3">
                    {feat.visual.map((row, j) => (
                      <div key={j} className="flex items-center justify-between text-xs py-2 border-b border-white/[0.04] last:border-0">
                        <span className="text-white/45 font-mono">{row.kw}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-[#6829C0] font-bold">{row.pos}</span>
                          {row.cpc && <span className="text-white/25">{row.cpc}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="h-2 w-2/3 rounded bg-[#6829C0]/20" />
                    <div className="h-2 w-full rounded bg-white/[0.04]" />
                    <div className="h-2 w-5/6 rounded bg-white/[0.04]" />
                    {i === 1 && (
                      <div className="mt-5 inline-flex items-center gap-2 bg-green-500 text-black text-[11px] font-bold px-4 py-2 rounded-lg">
                        Falar no WhatsApp
                      </div>
                    )}
                  </div>
                )}
                <div className="mt-6 pt-4 border-t border-white/[0.04] flex items-center justify-between">
                  <span className="text-[9px] text-white/20 uppercase tracking-widest">Performance</span>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-green-400" />
                    <span className="text-[9px] text-green-400 font-bold">+{[24, 18, 31, 15][i]}% vs mes anterior</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};



