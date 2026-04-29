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
          <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#6829C0] mb-6">02 · Diagnostico</p>
          <div className="grid md:grid-cols-2 gap-6 items-end">
            <h2 className="text-[clamp(2rem,6vw,5rem)] font-bold leading-[0.95] tracking-tight text-[#F4F4F4]">
              O momento<br />
              <em className="text-[#6829C0] not-italic">atual.</em>
            </h2>
            <p className="text-sm text-white/40 leading-relaxed max-w-sm md:ml-auto">
              O mercado de materiais de construcao e acabamento e altamente buscado no Google. Quem nao aparece, perde para o concorrente.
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
                "Aparecer no topo do Google quando alguem busca materiais de construcao em Mato Grosso.",
                "Landing page estrategica que converte visitantes em clientes pelo WhatsApp.",
                "Gestao do Instagram para fortalecer a marca e gerar autoridade local.",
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
                "Sem presenca no Google, clientes escolhem o concorrente que aparece primeiro.",
                "Sem landing page dedicada, o trafego pago e desperdicado em paginas que nao convertem.",
                "Sem gestao profissional do Instagram, a marca perde credibilidade e alcance organico.",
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
