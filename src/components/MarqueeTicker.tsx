interface MarqueeTickerProps {
  reverse?: boolean;
}

const TICKER_TEXT = "GOOGLE ADS  —  LANDING PAGE  —  META ADS  —  GOAT  —  PEDIDO NO WHATSAPP  —  DELIVERY DE BEBIDAS  —  TRÁFEGO PAGO  —  GOOGLE MEU NEGÓCIO  —  ";

export const MarqueeTicker = ({ reverse = false }: MarqueeTickerProps) => {
  const repeated = TICKER_TEXT.repeat(6);
  return (
    <div className="overflow-hidden py-3 bg-[#6829C0]">
      <div
        className={`flex whitespace-nowrap ${reverse ? "animate-marquee-reverse-fast" : "animate-marquee-fast"}`}
        style={{ width: "max-content" }}
      >
        <span className="text-[11px] font-bold tracking-[0.4em] text-black uppercase">{repeated}</span>
        <span className="text-[11px] font-bold tracking-[0.4em] text-black uppercase">{repeated}</span>
      </div>
    </div>
  );
};
