import { TrendingUp, AlertTriangle } from "lucide-react";

export const MomentoAtualSection = () => {
  return (
    <section id="momento-atual" className="bg-black px-8 sm:px-12 md:px-16 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        {/* Header editorial */}
        <div className="mb-20">
          <p className="section-label mb-6">02 · Diagnostico</p>
          <div className="grid md:grid-cols-2 gap-6 items-end">
            <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-[#F4F4F4]">
              O momento<br />
              <em className="text-[#6829C0] not-italic">atual.</em>
            </h2>
            <p className="text-base text-white/45 leading-relaxed max-w-sm md:ml-auto">
              O mercado de materiais de construcao e acabamento e altamente buscado no Google. Quem nao aparece, perde para o concorrente que aparece.
            </p>
          </div>
        </div>

        {/* Divisor */}
        <div className="border-t border-white/[0.06] mb-16" />

        {/* Dois cards */}
        <div className="grid md:grid-cols-2 gap-5">
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 sm:p-10 hover:border-[#6829C0]/30 transition-all duration-500 group">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-lg bg-[#6829C0]/15 flex items-center justify-center group-hover:bg-[#6829C0] transition-colors">
                <TrendingUp className="w-4 h-4 text-[#6829C0] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-sm font-bold tracking-[0.15em] uppercase text-[#F4F4F4]">Oportunidade</h3>
            </div>
            <ul className="space-y-5">
              {[
                "Aparecer no topo do Google quando alguem busca materiais de construcao em Mato Grosso.",
                "Landing page estrategica que converte visitantes em clientes pelo WhatsApp.",
                "Gestao do Instagram com conteudo profissional para fortalecer a marca e gerar autoridade.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-[#6829C0] font-bold text-xs mt-0.5 flex-shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-white/55 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 sm:p-10 hover:border-red-500/20 transition-all duration-500 group">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                <AlertTriangle className="w-4 h-4 text-red-400" />
              </div>
              <h3 className="text-sm font-bold tracking-[0.15em] uppercase text-[#F4F4F4]">O Desafio</h3>
            </div>
            <ul className="space-y-5">
              {[
                "Sem presenca no Google, clientes escolhem o concorrente que aparece primeiro.",
                "Sem uma landing page dedicada, o trafego pago e desperdicado em paginas que nao convertem.",
                "Sem gestao profissional do Instagram, a marca perde credibilidade e alcance organico.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-red-400/60 font-bold text-xs mt-0.5 flex-shrink-0">—</span>
                  <span className="text-white/55 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
