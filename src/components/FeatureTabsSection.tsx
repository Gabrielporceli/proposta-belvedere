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
import { TrendingUp, Search, Smartphone, Target, MapPin } from "lucide-react";

const nichoStats = [
  { target: 1.2, suffix: "M+", label: "buscas mensais por \"distribuidora de bebidas\" e variações no Brasil", decimals: 1 },
  { target: 76, suffix: "%", label: "dos pedidos de bebida começam com uma busca no celular ou pelo Google Maps", decimals: 0 },
  { target: 88, suffix: "%", label: "dos clientes leem avaliações no Google antes de pedir bebida pela primeira vez", decimals: 0 },
  { target: 0.85, prefix: "R$ ", suffix: "", label: "CPC médio no nicho de bebidas — barato e com altíssima recorrência de pedido", decimals: 2 },
];

function StatCard({ stat }: { stat: typeof nichoStats[0] }) {
  const { ref, count } = useCountUp(stat.target, 1800, stat.decimals);
  const formattedNumber = stat.decimals > 0
    ? count.toFixed(stat.decimals).replace(".", ",")
    : count.toString();
  const display = `${stat.prefix ?? ""}${formattedNumber}${stat.suffix}`;
  return (
    <div ref={ref} className="bg-black p-8 hover:bg-white/[0.02] transition-colors">
      <div className="text-[clamp(1.8rem,4vw,3rem)] font-bold text-[#6829C0] leading-none mb-3 tabular-nums">{display}</div>
      <div className="text-xs text-white/40 leading-relaxed">{stat.label}</div>
    </div>
  );
}


const googleData = [
  { label: "distribuidora de bebidas perto de mim", volume: "27.100/mês", intenção: "Alta" },
  { label: "cerveja gelada delivery", volume: "9.900/mês", intenção: "Alta" },
  { label: "distribuidora de bebidas 24 horas", volume: "5.400/mês", intenção: "Alta" },
  { label: "distribuidora belvedere", volume: "720/mês", intenção: "Direta" },
];

const features = [
  {
    icon: Search,
    num: "01",
    title: "Quem busca bebida quer agora",
    desc: "Quando alguém pesquisa \"distribuidora de bebidas perto de mim\" ou \"cerveja gelada delivery\", o churrasco já está marcado, a festa já começou ou a geladeira já tá vazia. É o momento de maior intenção de compra que existe.",
    highlight: "No nicho de bebidas, o cliente decide em minutos. Estar no topo do Google é a diferença entre vender e ver o pedido ir pro concorrente.",
    visual: [
      { kw: "distribuidora bebidas perto de mim", pos: "#1", cpc: "R$ 0,78" },
      { kw: "cerveja gelada delivery", pos: "#2", cpc: "R$ 0,92" },
      { kw: "fardo de cerveja barato", pos: "#1", cpc: "R$ 0,65" },
    ],
  },
  {
    icon: MapPin,
    num: "02",
    title: "Google Meu Negócio é onde a venda acontece",
    desc: "No bebidas, mais de 70% dos pedidos novos chegam pelo Google Maps. Cliente abre o mapa, filtra por avaliação, vê foto da loja e já clica no WhatsApp. Sem ficha otimizada e patrocinada, você simplesmente não existe.",
    highlight: "Patrocinar o Google Meu Negócio coloca a Belvedere acima dos concorrentes do bairro no exato momento da busca.",
    visual: null,
  },
  {
    icon: Smartphone,
    num: "03",
    title: "Landing Page que joga direto no WhatsApp",
    desc: "Página objetiva, rápida e mobile-first. Um clique e o cliente já tá no WhatsApp com a mensagem pronta — combo, fardo, gelo, hora da entrega. Sem cardápio confuso, sem menu, sem distração.",
    highlight: "No bebidas, quem demora pra responder perde o pedido. A landing existe pra encurtar o caminho até o atendimento.",
    visual: null,
  },
  {
    icon: Target,
    num: "04",
    title: "Meta Ads para o seu raio de entrega",
    desc: "Enquanto o Google captura quem já está buscando, o Meta impacta o vizinho que ainda não conhece a Belvedere. Panfletagem digital nos bairros que você atende e remarketing pra reimpactar quem entrou em contato e sumiu.",
    highlight: "É a panfletagem moderna: o anúncio cai direto no celular de quem mora dentro da sua área de entrega.",
    visual: [
      { kw: "Raio de entrega", pos: "Definido", cpc: "" },
      { kw: "Panfletagem digital", pos: "Ativa", cpc: "" },
      { kw: "Remarketing mensagem", pos: "Mensal", cpc: "" },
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
              O cliente já<br />
              está <em className="text-[#6829C0] not-italic">com sede.</em>
            </h2>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs md:ml-auto">
              Bebida vende por impulso, urgência e proximidade. O tráfego pago é o que coloca a Belvedere na frente do cliente certo, na hora certa.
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
                  <span className={`text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded-full border ${row.intenção === "Alta" ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"}`}>
                    {row.intenção}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="px-6 py-3 border-t border-white/[0.04] bg-white/[0.01]">
            <span className="text-[10px] text-white/25 italic">*Estimativas baseadas em dados do Google Keyword Planner para o nicho de bebidas no Brasil</span>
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
                    <span className="text-[9px] text-green-400 font-bold">+{[24, 18, 31, 15][i]}% vs mês anterior</span>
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



