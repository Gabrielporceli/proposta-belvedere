import { Check } from "lucide-react";

const landingPageItems = [
  "Landing page profissional e responsiva",
  "Copy estrategica focada em conversao para WhatsApp",
  "Mapa de calor para analise de comportamento",
  "Design otimizado para performance",
  "Estrutura pensada para Google Ads",
];

const googleAdsItems = [
  "Gestao completa de trafego pago (Google Ads)",
  "Rastreamento e configuracao de conversoes",
  "Alteracoes estrategicas na landing page",
  "Otimizacao continua de campanhas",
  "Relatorios de performance mensais",
];

const metaAdsItems = [
  "Campanhas de captacao no Facebook e Instagram",
  "Remarketing para reimpactar visitantes do site",
  "Configuracao de pixel e rastreamento",
  "Otimizacao e relatorios mensais",
];

const instagramItems = [
  "Analise de crescimento do perfil",
  "Postagem de conteudos prontos",
  "Analise de perfil e concorrencia",
  "Estrategia de hashtags e alcance organico",
];

export const PrecosSection = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12 sm:mb-16">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4">
          Investimento
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
          Estrutura de Precos
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
          A landing page e obrigatoria para Google Ads. O trafego no Meta e gestao do Instagram sao opcionais — voce monta a combinacao ideal.
        </p>
      </div>

      {/* Linha 1: Landing Page + Google Ads */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Landing Page */}
        <div className="group rounded-[2rem] border border-white/5 bg-card/40 p-8 sm:p-10 relative transition-all duration-500 hover:border-white/10 shadow-2xl">
          <div className="absolute -top-3 left-8">
            <span className="text-[9px] font-bold tracking-widest uppercase bg-primary text-white px-3 py-1 rounded-full">Obrigatorio</span>
          </div>
          <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground/60 mb-4 mt-2">FASE 1 : ESTRUTURA</div>
          <h3 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2">Landing Page</h3>
          <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
            Pagina de alta conversao focada em levar o visitante ao WhatsApp. Essencial para qualquer campanha de trafego.
          </p>
          <div className="mb-10">
            <div className="text-4xl sm:text-5xl font-heading font-bold text-foreground">R$ 1.000</div>
            <div className="text-xs text-muted-foreground mt-2 font-medium tracking-wide uppercase">Pagamento Unico</div>
          </div>
          <ul className="space-y-4">
            {landingPageItems.map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="text-[11px] leading-relaxed text-primary bg-primary/5 rounded-xl p-4 border border-primary/10 mt-8">
            Entrega em ate 7 dias uteis, pronta para receber trafego e converter clientes.
          </div>
        </div>

        {/* Google Ads */}
        <div className="group rounded-[2rem] border border-primary/30 bg-card p-8 sm:p-10 relative shadow-2xl transition-all duration-500 hover:border-primary/50">
          <div className="absolute -top-3 left-8">
            <span className="text-[9px] font-bold tracking-widest uppercase bg-green-500 text-white px-3 py-1 rounded-full">Recomendado</span>
          </div>
          <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary mb-4 mt-2">FASE 2 : ESCALA</div>
          <h3 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2">Google Ads</h3>
          <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
            O canal mais indicado para o nicho de construcao. Apareca no topo quando o cliente esta buscando ativamente.
          </p>
          <div className="mb-10">
            <div className="bg-white/5 rounded-2xl border border-white/5 p-6 shadow-inner">
              <div className="text-4xl sm:text-5xl font-heading font-bold text-primary">
                R$ 800
                <span className="text-sm font-normal text-muted-foreground ml-1">/mes</span>
              </div>
              <div className="text-[10px] text-muted-foreground mt-2 font-bold tracking-widest uppercase">Mensalidade de Gestao</div>
            </div>
          </div>
          <ul className="space-y-4">
            {googleAdsItems.map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                <Check className="w-4 h-4 text-primary flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="text-[11px] leading-relaxed text-muted-foreground/60 italic mt-6 border-t border-white/5 pt-6">
            *Valor do investimento em midia (Google Ads) nao incluso. Definido conforme orcamento do cliente.
          </div>
        </div>
      </div>

      {/* Linha 2: Meta Ads + Instagram */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Meta Ads */}
        <div className="group rounded-[2rem] border border-white/5 bg-card/40 p-8 sm:p-10 relative transition-all duration-500 hover:border-white/10 shadow-2xl">
          <div className="absolute -top-3 left-8">
            <span className="text-[9px] font-bold tracking-widest uppercase bg-white/10 text-muted-foreground px-3 py-1 rounded-full">Opcional</span>
          </div>
          <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground/60 mb-4 mt-2">EXPANSAO</div>
          <h3 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2">Meta Ads</h3>
          <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
            Campanhas de captacao e remarketing no Facebook e Instagram para ampliar o alcance e reimpactar visitantes.
          </p>
          <div className="mb-10">
            <div className="text-4xl sm:text-5xl font-heading font-bold text-foreground">R$ 800<span className="text-sm font-normal text-muted-foreground ml-1">/mes</span></div>
            <div className="text-xs text-muted-foreground mt-2 font-medium tracking-wide uppercase">Gestao de Campanhas</div>
          </div>
          <ul className="space-y-4">
            {metaAdsItems.map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="text-[11px] leading-relaxed text-primary bg-primary/5 rounded-xl p-4 border border-primary/10 mt-8">
            Obs: Os criativos do Meta sao produzidos por empresa parceira especializada em campanhas multi-plataforma.
          </div>
        </div>

        {/* Instagram */}
        <div className="group rounded-[2rem] border border-white/5 bg-card/40 p-8 sm:p-10 relative transition-all duration-500 hover:border-white/10 shadow-2xl">
          <div className="absolute -top-3 left-8">
            <span className="text-[9px] font-bold tracking-widest uppercase bg-white/10 text-muted-foreground px-3 py-1 rounded-full">Opcional</span>
          </div>
          <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground/60 mb-4 mt-2">SOCIAL MEDIA</div>
          <h3 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2">Gestao do Instagram</h3>
          <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
            Gestao profissional do perfil para fortalecer a marca, gerar autoridade e crescimento organico.
          </p>
          <div className="mb-10">
            <div className="text-4xl sm:text-5xl font-heading font-bold text-foreground">R$ 250<span className="text-sm font-normal text-muted-foreground ml-1">/mes</span></div>
            <div className="text-xs text-muted-foreground mt-2 font-medium tracking-wide uppercase">Gestao Mensal</div>
          </div>
          <ul className="space-y-4">
            {instagramItems.map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bonus: Desconto combo */}
      <div className="rounded-[2rem] border border-primary/20 bg-primary/5 p-8 sm:p-10 text-center">
        <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary mb-3">Bonus Exclusivo</div>
        <h3 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-3">Fechou Google + Meta?</h3>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
          Ao contratar a gestao de Google Ads e Meta Ads juntos, voce ganha <span className="text-primary font-bold">50% de desconto na segunda campanha a partir do 2o mes</span> — ou seja, gestao do Meta por apenas <span className="text-primary font-bold">R$ 400/mes</span>.
        </p>
      </div>
    </section>
  );
};
