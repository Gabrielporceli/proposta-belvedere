import { useEffect, useRef, useState } from "react";
import { Check, Globe, Search, Target, ArrowRight, Sparkles, MessageCircle, FileText, RefreshCw, Activity } from "lucide-react";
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
  { icon: Search, title: "Search Google", price: "R$ 800", tipo: "/mês", desc: "Apareça no topo do Google quando alguém busca bebida agora.", items: ["Palavras-chave de alta intenção","Negativação de termos irrelevantes","Relatório de pedidos por campanha"], plataforma: "google" },
  { icon: Target, title: "Vendas Meta", price: "R$ 800", tipo: "/mês", desc: "Campanhas de catálogo no Instagram e Facebook focadas em fechar pedido.", items: ["Catálogo de combos e fardos","Públicos por interesse e comportamento","Otimização por compra/conversa"], plataforma: "meta" },
  { icon: MessageCircle, title: "Leads Meta", price: "R$ 800", tipo: "/mês", desc: "Geração de pedidos via formulário ou conversa direta no WhatsApp.", items: ["Formulários nativos ou WhatsApp","Segmentação por bairro","Qualificação de pedidos de evento"], plataforma: "meta" },
  { icon: Sparkles, title: "Panfletagem Digital (Meta)", price: "R$ 500", tipo: "/mês", desc: "Distribuição massiva nos bairros do seu raio de entrega.", items: ["Alcance regional do raio de entrega","Visita ao perfil e reconhecimento","Frequência estratégica"], plataforma: "meta" },
  { icon: Globe, title: "Google Meu Negócio", price: "R$ 500", tipo: "/mês", desc: "Gestão e patrocínio da ficha pra dominar o Google Maps do bairro.", items: ["Otimização de fotos e horários","Gestão e resposta de avaliações","Google Maps Ads"], plataforma: "google" },
  { icon: RefreshCw, title: "Remarketing Mensagem (Meta)", price: "R$ 800", tipo: "/mês", desc: "Reimpacta no Instagram e Facebook quem clicou no anúncio mas não pediu.", items: ["Anúncio que abre no Direct/Messenger","Públicos de remarketing inteligentes","Resgate de pedido perdido"], plataforma: "meta" },
  { icon: FileText, title: "Landing Page", price: "R$ 1.000", tipo: "único", desc: "Página objetiva que joga o cliente direto no WhatsApp da Belvedere.", items: ["Mobile-first, super rápida","Combos, formas de pagamento e área de entrega","Botão de WhatsApp em destaque"], plataforma: "site" },
  { icon: Activity, title: "Traqueamento de Página", price: "Incluso", tipo: "advantage", desc: "Pixel, eventos e relatórios pra medir cada clique no WhatsApp.", items: ["Configuração de pixel Google e Meta","Eventos de WhatsApp e formulário","Relatórios de pedido por origem"], plataforma: "site" },
];

const barData = [
  { label: "Apenas\nIndicação", val: 10 },
  { label: "Google Meu\nNegócio + Meta", val: 55 },
  { label: "Google + Meta\n+ WhatsApp", val: 82 },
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
            <p className="text-sm text-white/40 leading-relaxed max-w-xs md:ml-auto">Cada serviço funciona de forma independente. Contratos de no mínimo 6 meses.</p>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mb-16" />

        {/* Gráfico */}
        <div ref={chart.ref} className="border border-white/[0.06] rounded-2xl p-8 mb-16 bg-white/[0.01]">
          <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/30 mb-1">Potencial de pedido por combinação</p>
          <p className="text-xs text-white/20 italic mb-10">*Representação relativa. Resultado varia conforme verba de mídia, raio de entrega e concorrência local.</p>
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

        {/* Packages */}
        <div ref={fullstack.ref} className="grid lg:grid-cols-3 gap-6 mb-10">
          {/* Starter */}
          <div className="border border-white/[0.06] rounded-2xl p-8 bg-white/[0.01] flex flex-col">
            <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
            <div className="text-3xl font-bold text-[#6829C0] mb-1">R$ 750<span className="text-xs text-white/30 font-normal"> /mês</span></div>
            <div className="text-[10px] text-white/40 mb-6">Pra colocar a Belvedere no mapa do bairro</div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-2 text-sm text-white/50"><Check className="w-4 h-4 text-[#6829C0]" /> Google Meu Negócio</li>
              <li className="flex items-center gap-2 text-sm text-white/50"><Check className="w-4 h-4 text-[#6829C0]" /> Meta Panfletagem Digital</li>
            </ul>
            <button onClick={() => document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" })} className="w-full py-3 rounded-xl border border-[#6829C0]/30 text-white font-bold hover:bg-[#6829C0] transition-all">Selecionar</button>
          </div>

          {/* Basic */}
          <div className="border border-[#6829C0]/30 rounded-2xl p-8 bg-[#6829C0]/[0.02] flex flex-col relative scale-105 z-10">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#6829C0] text-[9px] font-bold px-3 py-1 rounded-full text-white uppercase tracking-widest">Mais Equilibrado</div>
            <h3 className="text-xl font-bold text-white mb-2">Basic</h3>
            <div className="text-3xl font-bold text-[#6829C0] mb-1">R$ 1.300<span className="text-xs text-white/30 font-normal"> /mês</span></div>
            <div className="text-[10px] text-white/40 mb-6">Presença local + resgate de pedido perdido</div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-2 text-sm text-white/50"><Check className="w-4 h-4 text-[#6829C0]" /> Google Meu Negócio</li>
              <li className="flex items-center gap-2 text-sm text-white/50"><Check className="w-4 h-4 text-[#6829C0]" /> Meta Panfletagem Digital</li>
              <li className="flex items-center gap-2 text-sm text-white/50"><Check className="w-4 h-4 text-[#6829C0]" /> Remarketing Mensagem (Meta)</li>
            </ul>
            <button onClick={() => document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" })} className="w-full py-3 rounded-xl bg-[#6829C0] text-white font-bold hover:bg-[#7a35d8] transition-all">Selecionar</button>
          </div>

          {/* Advantage */}
          <div className="border border-white/[0.06] rounded-2xl p-8 bg-white/[0.01] flex flex-col">
            <h3 className="text-xl font-bold text-white mb-2">Advantage</h3>
            <div className="text-3xl font-bold text-[#6829C0] mb-1">R$ 1.600<span className="text-xs text-white/30 font-normal"> /mês</span></div>
            <div className="text-[10px] text-white/40 mb-6">+ R$ 800 Landing Page (pagamento único)</div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-2 text-sm text-white/50"><Check className="w-4 h-4 text-[#6829C0]" /> Landing Page (de R$ 1.000 por R$ 800)</li>
              <li className="flex items-center gap-2 text-sm text-white/50"><Check className="w-4 h-4 text-[#6829C0]" /> Traqueamento de Página</li>
              <li className="flex items-center gap-2 text-sm text-white/50"><Check className="w-4 h-4 text-[#6829C0]" /> Search Google</li>
              <li className="flex items-center gap-2 text-sm text-white/50"><Check className="w-4 h-4 text-[#6829C0]" /> Google Meu Negócio</li>
              <li className="flex items-center gap-2 text-sm text-white/50"><Check className="w-4 h-4 text-[#6829C0]" /> Meta Panfletagem Digital</li>
              <li className="flex items-center gap-2 text-sm text-white/50"><Check className="w-4 h-4 text-[#6829C0]" /> Remarketing Mensagem (Meta)</li>
            </ul>
            <button onClick={() => document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" })} className="w-full py-3 rounded-xl border border-[#6829C0]/30 text-white font-bold hover:bg-[#6829C0] transition-all">Selecionar</button>
          </div>
        </div>

        {/* Política de desconto */}
        <div className="border border-[#6829C0]/20 rounded-xl p-5 bg-[#6829C0]/[0.04] mb-16 flex items-start gap-3">
          <Sparkles className="w-4 h-4 text-[#6829C0] flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-[#F4F4F4] mb-1">Política de combo de serviços</p>
            <p className="text-xs text-white/45 leading-relaxed">Se você contratar mais de um serviço da mesma plataforma (Google ou Meta), o serviço de menor valor entra com <span className="text-[#6829C0] font-bold">50% de desconto</span>. Os pacotes acima já consideram esse benefício.</p>
          </div>
        </div>

        <div className="flex items-center gap-4 my-16">
          <div className="h-px flex-1 bg-white/[0.06]" />
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/25">Todos os Serviços da Agência</span>
          <div className="h-px flex-1 bg-white/[0.06]" />
        </div>

        <div ref={cards.ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.04]">
          {servicos.map((mod, i) => (
            <div key={i} className="bg-black p-8 hover:bg-white/[0.02] transition-all duration-500 flex flex-col" style={{ opacity: cards.visible ? 1 : 0, transform: cards.visible ? "translateY(0)" : "translateY(30px)", transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 100}ms` }}>
              <div className="flex items-start justify-between mb-6">
                <div className="w-9 h-9 rounded-lg bg-[#6829C0]/15 flex items-center justify-center">
                  <mod.icon className="w-4 h-4 text-[#6829C0]" />
                </div>
                <div className="text-right">
                  {mod.price ? (<><div className="text-lg font-bold text-[#F4F4F4]">{mod.price}</div><div className="text-[9px] text-white/30 uppercase tracking-widest">{mod.tipo}</div></>) : (<div className="text-xs text-white/30 uppercase tracking-widest">Sob consulta</div>)}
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
