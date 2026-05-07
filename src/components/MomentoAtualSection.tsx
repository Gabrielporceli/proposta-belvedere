import { TrendingUp, AlertTriangle } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const MomentoAtualSection = () => {
  const header = useScrollReveal();
  const card1 = useScrollReveal();
  const card2 = useScrollReveal();

  return (
    <section id="momento-atual" className="bg-black px-8 sm:px-12 md:px-16 py-24 sm:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div
          ref={header.ref}
          className="mb-16 transition-all duration-700"
          style={{ opacity: header.visible ? 1 : 0, transform: header.visible ? "translateY(0)" : "translateY(40px)" }}
        >
          <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#6829C0] mb-6">02 · Diagnóstico</p>
          <div className="grid md:grid-cols-2 gap-6 items-end">
            <h2 className="text-[clamp(2rem,6vw,5rem)] font-bold leading-[0.95] tracking-tight text-[#F4F4F4]">
              O momento<br />
              <em className="text-[#6829C0] not-italic">atual.</em>
            </h2>
            <p className="text-sm text-white/40 leading-relaxed max-sm:w-full md:ml-auto">
              No setor de bebidas, a decisão é por impulso e pelo que está mais perto. Quem não aparece no celular do cliente na hora do churrasco, da festa ou da reposição rápida, perde a venda pra concorrência da esquina.
            </p>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mb-14" />

        <div className="grid md:grid-cols-2 gap-5">
          {/* Card oportunidade - entra da esquerda */}
          <div
            ref={card1.ref}
            className="border border-white/[0.06] rounded-2xl p-8 bg-white/[0.02] hover:border-[#6829C0]/25 transition-all duration-500 group"
            style={{ opacity: card1.visible ? 1 : 0, transform: card1.visible ? "translateX(0)" : "translateX(-60px)", transition: "all 0.7s cubic-bezier(0.16,1,0.3,1)" }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-lg bg-[#6829C0]/15 flex items-center justify-center group-hover:bg-[#6829C0] transition-colors duration-300">
                <TrendingUp className="w-4 h-4 text-[#6829C0] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#F4F4F4]">Oportunidade</h3>
            </div>
            <ul className="space-y-6">
              {[
                "Aparecer no topo de quem busca \"distribuidora de bebidas perto de mim\" no momento da sede.",
                "Google Meu Negócio dominando o mapa do bairro com fotos, avaliações e botão direto para o WhatsApp.",
                "Panfletagem digital no Instagram e Facebook para o cliente que mora na sua área de entrega.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-[#6829C0] font-bold text-[10px] mt-1 flex-shrink-0 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-sm text-white/50 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card desafio - entra da direita */}
          <div
            ref={card2.ref}
            className="border border-white/[0.06] rounded-2xl p-8 bg-white/[0.02] hover:border-red-500/15 transition-all duration-500 group"
            style={{ opacity: card2.visible ? 1 : 0, transform: card2.visible ? "translateX(0)" : "translateX(60px)", transition: "all 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s" }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                <AlertTriangle className="w-4 h-4 text-red-400" />
              </div>
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#F4F4F4]">O Desafio</h3>
            </div>
            <ul className="space-y-6">
              {[
                "Depender só de cliente fiel e do movimento de rua — sem nada novo entrando pelo digital.",
                "Concorrente do bairro aparecendo primeiro no Google Maps e levando o pedido que era seu.",
                "Investimento em mídia sem traqueamento — não dá pra saber qual anúncio gerou pedido no WhatsApp.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-red-400/50 font-bold text-sm mt-0.5 flex-shrink-0">—</span>
                  <span className="text-sm text-white/50 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
