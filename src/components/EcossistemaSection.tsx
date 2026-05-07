import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Search, FileText, Target, MapPin, Megaphone, MessageCircle, Activity, RefreshCw } from "lucide-react";

const services = [
  { icon: Search, title: "Search Google", desc: "Aparecer no topo do Google quando o cliente busca \"distribuidora de bebidas perto de mim\", \"cerveja gelada delivery\" e termos de pedido imediato." },
  { icon: Target, title: "Vendas Meta", desc: "Campanhas de catálogo no Instagram e Facebook com foco em conversão direta — combos, promoções de fardo e pacotes para festa." },
  { icon: MessageCircle, title: "Leads Meta", desc: "Geração de pedidos qualificados via formulário ou direto no WhatsApp. Ideal para fechar pedido de evento, churrasco e confraternização." },
  { icon: Megaphone, title: "Panfletagem Digital (Meta)", desc: "Distribuição massiva nos bairros que você atende. Reconhecimento local, visita ao perfil e crescimento de marca na área de entrega." },
  { icon: MapPin, title: "Google Meu Negócio", desc: "Gestão e patrocínio da ficha da loja: fotos, avaliações, horários, mapas e Google Maps Ads para dominar a busca por bebidas no seu raio." },
  { icon: FileText, title: "Landing Page", desc: "Página de alta conversão focada em mandar o cliente direto pro WhatsApp. Cardápio, combos, formas de pagamento e botão de pedido em destaque." },
  { icon: RefreshCw, title: "Remarketing (Meta)", desc: "Reimpacta no Instagram e Facebook quem entrou em contato, visitou o perfil ou clicou no anúncio mas não fechou o pedido. Resgata venda perdida." },
  { icon: Activity, title: "Traqueamento de Página", desc: "Pixel, eventos e relatórios configurados para medir cada clique no botão de WhatsApp e cada pedido gerado por campanha. Dado real, não achismo." },
];

export const EcossistemaSection = () => {
  const header = useScrollReveal();
  const grid = useScrollReveal();
  return (
    <section className="bg-black px-8 sm:px-12 md:px-16 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <div ref={header.ref} className="mb-16 transition-all duration-700" style={{ opacity: header.visible ? 1 : 0, transform: header.visible ? "translateY(0)" : "translateY(40px)" }}>
          <p className="section-label mb-6">03 · Soluções</p>
          <div className="grid md:grid-cols-2 gap-4 items-end">
            <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-[#F4F4F4]">
              Ecossistema<br />
              <em className="text-[#6829C0] not-italic">digital completo.</em>
            </h2>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs md:ml-auto">
              Tudo que a Goat oferece para distribuidora de bebidas: Google, Meta, Google Meu Negócio, Landing Page e gestão de tráfego com dado.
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
