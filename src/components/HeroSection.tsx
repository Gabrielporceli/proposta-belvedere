import { ChevronDown } from "lucide-react";
import goatLogo from "@/assets/goat-logo.png";

export const HeroSection = () => {
  const scrollToContent = () => {
    document.getElementById("momento-atual")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      {/* Background glow / vignette */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background: "radial-gradient(circle at 15% 50%, hsl(265 89% 15% / 0.45) 0%, transparent 60%), radial-gradient(circle at 85% 50%, hsl(265 89% 15% / 0.45) 0%, transparent 60%)"
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--gradient-hero)" }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 md:gap-8 text-center px-4 sm:px-6 max-w-5xl">
        {/* Logo */}
        <div className="animate-fade-in-up mb-4">
          <img
            src={goatLogo}
            alt="GOAT"
            className="h-10 sm:h-12 md:h-14 w-auto object-contain"
          />
        </div>

        {/* Impact Title */}
        <div
          className="animate-fade-in-up flex flex-col gap-2"
          style={{ animationDelay: "0.2s", opacity: 0, animationFillMode: "forwards" }}
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-bold text-foreground leading-[1.1] tracking-tight">
            <span className="text-[#f4f4f4] italic">Proposta Comercial.</span>
          </h1>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 flex flex-col items-center gap-2 cursor-pointer animate-bounce-down opacity-50"
        onClick={scrollToContent}
      >
        <ChevronDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  );
};
