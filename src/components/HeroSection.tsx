import { ChevronDown } from "lucide-react";
import goatLogo from "@/assets/goat-logo.png";

export const HeroSection = () => {
  const scrollToContent = () => {
    document.getElementById("momento-atual")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between bg-black overflow-hidden">
      {/* Topo */}
      <div className="flex items-center justify-between px-8 sm:px-12 pt-8">
        <img src={goatLogo} alt="GOAT" className="h-7 w-auto object-contain brightness-0 invert" />
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/30">Proposta Comercial · 2026</span>
      </div>

      {/* Linha decorativa */}
      <div className="absolute top-0 right-0 w-px h-32 bg-gradient-to-b from-transparent via-[#6829C0] to-transparent opacity-60" />

      {/* Conteudo principal */}
      <div className="px-8 sm:px-12 md:px-16 flex-1 flex flex-col justify-center pb-8">
        <div className="max-w-5xl">
          <p className="section-label mb-6">Proposta de Crescimento</p>

          <h1 className="text-[clamp(3.5rem,10vw,9rem)] font-bold leading-[0.92] tracking-tight text-[#F4F4F4] mb-6">
            Resultado<br />
            para o{" "}
            <em className="text-[#6829C0] not-italic">negocio.</em>
          </h1>

          <p className="text-base sm:text-lg text-white/50 max-w-sm leading-relaxed mt-8">
            Trafego pago e a ferramenta. O que medimos e faturamento, contatos e previsibilidade.
          </p>

          <div className="mt-12 pt-8 border-t border-white/[0.06]">
            <p className="text-[10px] tracking-[0.3em] uppercase text-white/30 mb-1">Preparada para</p>
            <p className="text-base font-bold text-[#F4F4F4]">Shop Construcao e Acabamento</p>
          </div>
        </div>
      </div>

      {/* Numero da slide + scroll */}
      <div className="flex items-center justify-between px-8 sm:px-12 pb-8">
        <button
          onClick={scrollToContent}
          className="flex items-center gap-2 text-white/30 hover:text-white/60 transition-colors group"
        >
          <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          <span className="text-[10px] tracking-[0.2em] uppercase">Continuar</span>
        </button>
        <span className="text-[10px] tracking-[0.3em] text-white/20">01</span>
      </div>
    </section>
  );
};
