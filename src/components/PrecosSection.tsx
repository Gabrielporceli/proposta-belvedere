import { useEffect, useRef, useState } from "react";
import { Check, Globe, Search, Instagram, Target, ArrowRight, Sparkles, MessageCircle } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function useBarAnimate() {
  const ref = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    const trigger = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        setAnimated(true);
        window.removeEventListener("scroll", trigger);
      }
    };
    setTimeout(trigger, 400);
    window.addEventListener("scroll", trigger, { passive: true });
    return () => window.removeEventListener("scroll", trigger);
  }, []);
  return { ref, animated };
}

const servicos = [
  { icon: Globe, title: "Landing Page", price: "R$ 1.000", tipo: "pagamento unico", desc: "Pagina de alta conversao focada em levar o visitante direto ao WhatsApp. Entrega em ate 7 dias uteis. Inclui mapa de calor, copy estrategica e estrutura otimizada para trafego pago.", items: ["Design responsivo e profissional","Copy focada em conversao WhatsApp","Mapa de calor integrado","Estrutura otimizada para Google Ads","Carregamento rapido (<2s)"] },
  { icon: Search, title: "Google Ads", price: "R$ 800", tipo: "/mes", desc: "Gestao completa das campanhas de busca. Apareca no topo do Google quando o cliente ja esta procurando materiais de construcao.", items: ["Campanhas de pesquisa no Google","Configuracao de conversoes e rastreamento","Otimizacao continua de lances e palavras-chave","Alteracoes estrategicas na landing page","Relatorio mensal de performance"], note: "Valor de midia nao incluso. Contrato minimo de 6 meses." },
  { icon: Target, title: "Meta Ads", price: "R$ 800", tipo: "/mes", desc: "Campanhas no Facebook e Instagram para captacao por interesse e remarketing para quem visitou o site mas nao entrou em contato.", items: ["Campanhas de captacao no Facebook/Instagram","Remarketing para visitantes do site","Configuracao de pixel e eventos","Relatorio mensal de performance"], note: "Criativos produzidos por empresa parceira. Valor de midia nao incluso. Contrato minimo de 6 meses." },
  { icon: Instagram, title: "Gestao do Instagram", price: null, tipo: "personalizado", desc: "Gerenciamos e publicamos os conteudos que voce disponibiliza, com analise de crescimento, direcionamento estrategico e analise de perfil.", items: ["Publicacao e gerenciamento dos conteudos","Analise de crescimento do perfil","Analise de perfil e concorrencia","Direcionamento estrategico do feed"] },
];

const barData = [
  { label: "Apenas\nRedes Sociais", val: 10 },
  { label: "Google Ads\n+ Site", val: 62 },
  { label: "Google + Meta\n+ Site", val: 85 },
  { label: "Ecossistema\nCompleto", val: 100 },
];

export const PrecosSection = () => {
  const header = useScrollReveal();
  const chart = useBarAnimate();
  const fullstack = useScrollReveal();
  const cards = useScrollReveal();

  return (
    <section className="bg-black px-8 sm:px-12 md:px-16 py-24 sm:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        <div ref={header.ref} className="mb-16 transition-all duration-700" style={{ opacity: header.visible ? 1 : 0, transform: header.visible ? "translateY(0)" : "translateY(40px)" }}>
          <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#6829C0] mb-6">06 · Investimento</p>
          <div className="grid md:grid-cols-2 gap-4 items-end">
            <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-[#F4F4F4]">Monte o seu<br /><em className="text-[#6829C0] not-italic">plano.</em></h2>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs md:ml-auto">Cada servico funciona de forma independente. Contratos de no minimo 6 meses.</p>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mb-16" />

        {/* Grafico */}
        <div ref={chart.ref} className="border border-white/[0.06] rounded-2xl p-8 mb-16 bg-white/[0.01]">
          <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/30 mb-1">Potencial de alcance por combinacao</p>
          <p className="text-xs text-white/20 italic mb-10">*Representacao relativa. Resultados variam conforme investimento em midia e mercado local.</p>
          <div className="flex items-end justify-around gap-3" style={{ height: "200px" }}>
            {barData.map((item, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3 h-full">
                <div className="flex-1 flex flex-col items-center justify-end w-full">
                  <span className="text-xs font-bold mb-1 tabular-nums" style={{ color: i === 0 ? "transparent" : "#6829C0", opacity: chart.animated ? 1 : 0, transition: `opacity 0.4s ease ${i*120+300}ms` }}>
                    {i === 0 ? "—" : `${item.val}%`}
                  </span>
                  <div className="w-full rounded-t-lg" style={{
                    height: chart.animated ? `${(item.val / 100) * 140}px` : "0px",
                    minHeight: i === 0 && chart.animated ? "6px" : undefined,
                    background: i === 3 ? "linear-gradient(to top,#3d1873,#7c3aed)" : i === 0 ? "rgba(255,255,255,0.06)" : "linear-gradient(to top,#2d1260,#6829C0)",
                    boxShadow: i === 3 ? "0 -6px 24px rgba(104,41,192,0.5)" : i > 0 ? "0 -3px 12px rgba(104,41,192,0.25)" : "none",
                    transition: `height 1s cubic-bezier(0.34,1.4,0.64,1) ${i*150}ms`,
                  }} />
                </div>
                <span className="text-[10px] text-center text-white/30 leading-tight whitespace-pre-line">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Full Stack */}
        <div ref={fullstack.ref} className="relative border border-[#6829C0]/30 rounded-2xl p-8 sm:p-10 mb-5 bg-[#6829C0]/[0.04] overflow-visible transition-all duration-700" style={{ opacity: fullstack.visible ? 1 : 0, transform: fullstack.visible ? "translateY(0)" : "translateY(50px)" }}>
          <div className="absolute -top-4 left-8 flex items-center gap-2 bg-[#6829C0] px-4 py-1.5 rounded-full shadow-lg z-10">
            <Sparkles className="w-3 h-3 text-white" />
            <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-white">Mais Popular</span>
          </div>
          <div className="grid md:grid-cols-2 gap-10 items-start pt-2">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#F4F4F4] mb-2">Full Stack</h3>
              <p className="text-sm text-white/40 mb-8 leading-relaxed">Todos os canais integrados. Maior alcance, maior conversao, ecossistema digital completo. Contrato minimo de 6 meses.</p>
              <div className="border border-white/[0.06] rounded-xl overflow-hidden mb-6">
                {[
                  { label: "Landing Page", val: "R$ 1.000", obs: "pagamento unico" },
                  { label: "Google Ads", val: "R$ 800/mes", obs: "gestao" },
                  { label: "Meta Ads", val: "R$ 800/mes", obs: "gestao" },
                  { label: "Instagram", val: "R$ 250/mes", obs: "gestao" },
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.04] last:border-0 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                    <div className="flex items-center gap-2">
                      <Check className="w-3 h-3 text-[#6829C0] flex-shrink-0" />
                      <span className="text-sm text-[#F4F4F4] font-medium">{row.label}</span>
                      <span className="text-[9px] text-white/25 uppercase tracking-wider hidden sm:inline">{row.obs}</span>
                    </div>
                    <span className="text-sm font-bold text-[#6829C0]">{row.val}</span>
                  </div>
                ))}
              </div>
              <div className="border border-green-500/15 bg-green-500/[0.04] rounded-xl px-4 py-3 mb-8">
                <p className="text-xs text-green-400/80 leading-relaxed">Ao fechar Google Ads + Meta Ads juntos, o servico de menor valor ganha <strong>50% de desconto</strong> — Meta Ads por apenas <strong>R$ 400/mes</strong>.</p>
              </div>
              <button onClick={() => document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" })} className="inline-flex items-center gap-3 bg-[#6829C0] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#7a35d8] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 group">
                Quero o Full Stack
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="flex flex-col items-center gap-6 justify-center">
              <div className="relative w-40 h-40">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#6829C0" strokeWidth="18" strokeDasharray="55 165" strokeDashoffset="0" />
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#4a1d8a" strokeWidth="18" strokeDasharray="55 165" strokeDashoffset="-55" />
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#7c3aed" strokeWidth="18" strokeDasharray="20 165" strokeDashoffset="-110" />
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#2d1260" strokeWidth="18" strokeDasharray="35 165" strokeDashoffset="-130" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xs text-white/30">canais</span>
                  <span className="text-2xl font-bold text-[#F4F4F4]">4</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                {[{ cor: "bg-[#6829C0]", label: "Google Ads" }, { cor: "bg-[#4a1d8a]", label: "Meta Ads" }, { cor: "bg-[#7c3aed]", label: "Instagram" }, { cor: "bg-[#2d1260]", label: "Landing Page" }].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${item.cor}`} />
                    <span className="text-xs text-white/40">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 my-10">
          <div className="h-px flex-1 bg-white/[0.06]" />
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/25">Ou contrate individualmente</span>
          <div className="h-px flex-1 bg-white/[0.06]" />
        </div>

        <div ref={cards.ref} className="grid sm:grid-cols-2 gap-px bg-white/[0.04]">
          {servicos.map((mod, i) => (
            <div key={i} className="bg-black p-8 hover:bg-white/[0.02] transition-all duration-500 flex flex-col" style={{ opacity: cards.visible ? 1 : 0, transform: cards.visible ? "translateY(0)" : "translateY(30px)", transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 100}ms` }}>
              <div className="flex items-start justify-between mb-6">
                <div className="w-9 h-9 rounded-lg bg-[#6829C0]/15 flex items-center justify-center">
                  <mod.icon className="w-4 h-4 text-[#6829C0]" />
                </div>
                <div className="text-right">
                  {mod.price ? (<><div className="text-lg font-bold text-[#F4F4F4]">{mod.price}</div><div className="text-[9px] text-white/30 uppercase tracking-widest">{mod.tipo}</div></>) : (<div className="text-xs font-bold text-[#6829C0] uppercase tracking-widest leading-tight text-right">Monte seu plano<br />personalizado</div>)}
                </div>
              </div>
              <h3 className="text-base font-bold text-[#F4F4F4] mb-2">{mod.title}</h3>
              <p className="text-xs text-white/40 leading-relaxed mb-5 flex-grow">{mod.desc}</p>
              <ul className="space-y-2 mb-4">
                {mod.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs text-white/35">
                    <div className="w-1 h-1 rounded-full bg-[#6829C0]/60 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              {mod.note && <p className="text-[10px] text-white/25 italic mt-3 pt-3 border-t border-white/[0.04]">{mod.note}</p>}
              {!mod.price && (
                <button onClick={() => document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" })} className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#6829C0] hover:text-white transition-colors group/btn">
                  <MessageCircle className="w-3.5 h-3.5" />
                  Falar sobre o plano
                  <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

