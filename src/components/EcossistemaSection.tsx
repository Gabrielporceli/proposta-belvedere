import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Search, FileText, Flame, Target, BarChart3, Pencil, Instagram, Zap } from "lucide-react";

const services = [
  { icon: FileText, title: "Landing Page de Conversao", desc: "Pagina profissional focada em levar o visitante direto ao WhatsApp. Copy estrategica, design de alta conversao e estrutura otimizada para Google Ads." },
  { icon: Search, title: "Google Ads", desc: "Campanhas de busca que aparecem no momento exato em que o cliente pesquisa por materiais de construcao e acabamento. Alto potencial de conversao no nicho." },
  { icon: Target, title: "Meta Ads", desc: "Campanhas de captacao e remarketing no Facebook e Instagram. Ideal para reimpactar quem ja visitou o site mas nao entrou em contato." },
  { icon: Flame, title: "Mapa de Calor", desc: "Analise visual do comportamento dos visitantes na landing page. Descubra onde clicam, ate onde rolam e o que ignoram para otimizar continuamente." },
  { icon: Pencil, title: "Copy de Alta Conversao", desc: "Textos persuasivos e estrategicos escritos para guiar o visitante ate o contato pelo WhatsApp, aumentando a taxa de conversao." },
  { icon: Target, title: "Rastreamento Completo", desc: "Configuracao de pixels, tags e conversoes para rastrear cada resultado e garantir dados precisos para otimizacao continua." },
  { icon: Instagram, title: "Gestao do Instagram", desc: "Publicacao e gerenciamento dos conteudos que voce disponibiliza, com analise de crescimento e direcionamento estrategico do perfil." },
  { icon: BarChart3, title: "Relatorios de Performance", desc: "Acompanhe cliques, impressoes e contatos gerados com relatorios claros e objetivos todo mes." },
  { icon: Zap, title: "Otimizacao Continua", desc: "Campanhas constantemente refinadas — ajuste de lances, palavras-chave negativas, segmentacao e melhorias para maximizar resultados." },
];

export const EcossistemaSection = () => {
  const header = useScrollReveal();
  const grid = useScrollReveal();
  return (
    <section className="bg-black px-8 sm:px-12 md:px-16 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <div ref={header.ref} className="mb-16 transition-all duration-700" style={{ opacity: header.visible ? 1 : 0, transform: header.visible ? "translateY(0)" : "translateY(40px)" }}>
          <p className="section-label mb-6">03 · Solucoes</p>
          <div className="grid md:grid-cols-2 gap-4 items-end">
            <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-[#F4F4F4]">
              Ecossistema<br />
              <em className="text-[#6829C0] not-italic">digital completo.</em>
            </h2>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs md:ml-auto">
              Trafego pago, landing page e gestao de Instagram. Tudo integrado para maximizar seus resultados.
            </p>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mb-16" />

        <div ref={grid.ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.05]">
          {services.map((service, i) => (
            <div key={i} className="bg-black p-8 hover:bg-[#6829C0]/5 transition-all duration-300 group">
              <div className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center mb-6 group-hover:bg-[#6829C0]/20 transition-colors">
                <service.icon className="w-4 h-4 text-white/40 group-hover:text-[#6829C0] transition-colors" />
              </div>
              <h3 className="text-sm font-bold text-[#F4F4F4] mb-3 group-hover:text-white transition-colors">{service.title}</h3>
              <p className="text-xs text-white/40 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


