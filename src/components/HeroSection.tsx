import { ChevronDown } from "lucide-react";
import goatLogo from "@/assets/goat-logo.png";
import { useEffect, useState } from "react";

export const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);

  const scrollToContent = () => {
    document.getElementById("momento-atual")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between bg-black overflow-hidden">
      {/* Glow sutil no fundo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-[#6829C0]/8 blur-[120px]" />
      </div>

      {/* Linha decorativa direita */}
      <div
        className="absolute top-0 right-12 w-px bg-gradient-to-b from-transparent via-[#6829C0]/50 to-transparent transition-all duration-1000"
        style={{ height: loaded ? "40vh" : "0" }}
      />

      {/* Topo */}
      <div
        className="flex items-center justify-between px-8 sm:px-12 pt-8 transition-all duration-700"
        style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(-16px)" }}
      >
        <img src={goatLogo} alt="GOAT" className="h-7 w-auto object-contain brightness-0 invert" />
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/25">Proposta Comercial · 2026</span>
      </div>

      {/* Conteudo principal */}
      <div className="px-8 sm:px-12 md:px-16 flex-1 flex flex-col justify-center">
        <div className="max-w-5xl">

          <p
            className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#6829C0] mb-6 transition-all duration-700 delay-200"
            style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(20px)" }}
          >
            Proposta de Crescimento
          </p>

          <h1
            className="text-[clamp(3.5rem,10vw,9rem)] font-bold leading-[0.92] tracking-tight text-[#F4F4F4] mb-8 transition-all duration-700 delay-300"
            style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(30px)" }}
          >
            Mais pedidos.<br />
            Mais <em className="text-[#6829C0] not-italic">movimento.</em>
          </h1>

          <p
            className="text-base sm:text-lg text-white/45 max-w-sm leading-relaxed transition-all duration-700 delay-500"
            style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(20px)" }}
          >
            Tráfego pago é a ferramenta. O que medimos é WhatsApp tocando, balcão cheio e gelado saindo da geladeira.
          </p>

          <div
            className="mt-12 pt-8 border-t border-white/[0.06] transition-all duration-700 delay-[600ms]"
            style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(16px)" }}
          >
            <p className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-1">Preparada para</p>
            <p className="text-base font-bold text-[#F4F4F4]">Distribuidora Belvedere</p>
          </div>
        </div>
      </div>

      {/* Rodape - seta centralizada */}
      <div className="flex items-center justify-center pb-10">
        <button
          onClick={scrollToContent}
          className="group flex flex-col items-center gap-1 text-white/20 hover:text-white/50 transition-all duration-300"
          style={{ opacity: loaded ? 1 : 0, transition: "opacity 1s ease 0.8s, color 0.3s" }}
        >
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </button>
      </div>
    </section>
  );
};
