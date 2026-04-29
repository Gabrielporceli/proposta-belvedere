interface MarqueeTickerProps {
  reverse?: boolean;
}

const TICKER_TEXT = "GOOGLE ADS  \u2022  LANDING PAGE  \u2022  META ADS  \u2022  GOAT  \u2022  CONVERSAO WHATSAPP  \u2022  MATERIAIS DE CONSTRUCAO  \u2022  TRAFEGO PAGO  \u2022  INSTAGRAM  \u2022  ";

export const MarqueeTicker = ({ reverse = false }: MarqueeTickerProps) => {
  const repeated = TICKER_TEXT.repeat(6);
  return (
    <div className="overflow-hidden py-2 sm:py-3 bg-primary">
      <div
        className={`flex whitespace-nowrap ${reverse ? "animate-marquee-reverse-fast" : "animate-marquee-fast"}`}
        style={{ width: "max-content" }}
      >
        <span className="text-xs sm:text-sm font-bold tracking-[0.3em] sm:tracking-[0.5em] text-[#161616] uppercase">{repeated}</span>
        <span className="text-xs sm:text-sm font-bold tracking-[0.3em] sm:tracking-[0.5em] text-[#161616] uppercase">{repeated}</span>
      </div>
    </div>
  );
};
