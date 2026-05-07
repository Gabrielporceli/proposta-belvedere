import { ArrowRight } from "lucide-react";
import goatLogo from "@/assets/goat-logo.png";

export const CTASection = () => {
  return (
    <section id="cta-final" className="bg-[#6829C0] px-8 sm:px-12 md:px-16 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-start justify-between mb-12 flex-wrap gap-4">
          <img src={goatLogo} alt="GOAT" className="h-6 w-auto object-contain brightness-0 invert" />
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/40">Pronto para começar</span>
        </div>

        <h2 className="text-[clamp(3rem,9vw,8rem)] font-bold leading-[0.9] tracking-tight text-white mb-12">
          Pronto pra<br />
          o WhatsApp <em className="not-italic text-white">tocar</em>?
        </h2>

        <div className="border-t border-white/20 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-sm text-white/50 mb-1">Próximo passo</p>
            <p className="text-base font-bold text-white">Entre em contato pelo WhatsApp e vamos começar.</p>
          </div>
          <a
            href="https://wa.me/5565981099630?text=Olá%20Gabriel,%20analisamos%20a%20proposta%20da%20Distribuidora%20Belvedere%20e%20daremos%20continuidade%20no%20projeto"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-3 bg-black text-white font-bold px-8 py-4 rounded-xl hover:bg-white hover:text-[#6829C0] transition-all duration-300 group"
          >
            Iniciar Projeto
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-end">
          <span className="text-[10px] text-white/25 uppercase tracking-widest">Validade: 7 dias úteis</span>
        </div>
      </div>
    </section>
  );
};
