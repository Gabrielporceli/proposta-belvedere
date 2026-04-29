import { Check, Globe, Search, Instagram, Target, ArrowRight } from "lucide-react";

const modulos = [
  {
    id: "site",
    icon: Globe,
    tag: "Obrigatorio no Google",
    tagColor: "bg-primary/20 text-primary border-primary/30",
    title: "Landing Page",
    subtitle: "Pagamento unico",
    price: "R$ 1.000",
    period: "",
    desc: "Pagina de alta conversao focada em levar o visitante direto ao WhatsApp. Entrega em ate 7 dias uteis.",
    items: [
      "Design profissional e responsivo",
      "Copy estrategica focada em WhatsApp",
      "Mapa de calor integrado",
      "Estrutura otimizada para Google Ads",
      "Carregamento rapido (<2s)",
    ],
  },
  {
    id: "google",
    icon: Search,
    tag: "Recomendado",
    tagColor: "bg-green-500/15 text-green-400 border-green-500/25",
    title: "Google Ads",
    subtitle: "Gestao mensal",
    price: "R$ 800",
    period: "/mes",
    desc: "Campanhas de busca que aparecem quando o cliente ja esta procurando. O canal de maior intencao de compra no nicho.",
    items: [
      "Campanhas de pesquisa no Google",
      "Configuracao de conversoes e pixel",
      "Otimizacao continua de lances",
      "Alteracoes estrategicas na landing page",
      "Relatorio mensal de performance",
    ],
    note: "*Valor de midia (Google Ads) nao incluso — definido conforme orcamento.",
  },
  {
    id: "meta",
    icon: Target,
    tag: "Opcional",
    tagColor: "bg-white/5 text-muted-foreground border-white/10",
    title: "Meta Ads",
    subtitle: "Gestao mensal",
    price: "R$ 800",
    period: "/mes",
    desc: "Campanhas no Facebook e Instagram para captacao por interesse e remarketing para quem visitou o site.",
    items: [
      "Campanhas de captacao no Facebook/Instagram",
      "Remarketing para visitantes do site",
      "Configuracao de pixel e eventos",
      "Relatorio mensal de performance",
    ],
    note: "*Criativos produzidos por empresa parceira especializada. *Valor de midia nao incluso.",
  },
  {
    id: "instagram",
    icon: Instagram,
    tag: "Opcional",
    tagColor: "bg-white/5 text-muted-foreground border-white/10",
    title: "Gestao do Instagram",
    subtitle: "Mensalidade",
    price: "R$ 250",
    period: "/mes",
    desc: "Gestao profissional do perfil para fortalecer a marca, gerar autoridade e crescimento organico.",
    items: [
      "Postagem dos conteudos prontos",
      "Analise de crescimento do perfil",
      "Analise de concorrencia e perfil",
      "Estrategia de hashtags e alcance",
    ],
  },
];

const combos = [
  {
    label: "Essencial",
    desc: "Site + Google",
    preco: "R$ 1.000 + R$ 800/mes",
    destaque: false,
    ids: ["site", "google"],
  },
  {
    label: "Completo",
    desc: "Site + Google + Meta",
    preco: "R$ 1.000 + R$ 1.600/mes",
    destaque: true,
    ids: ["site", "google", "meta"],
    bonus: "A partir do 2o mes: Meta com 50% OFF = R$ 400/mes",
  },
  {
    label: "Full Stack",
    desc: "Site + Google + Meta + Instagram",
    preco: "R$ 1.000 + R$ 1.850/mes",
    destaque: false,
    ids: ["site", "google", "meta", "instagram"],
    bonus: "A partir do 2o mes: Meta com 50% OFF = R$ 400/mes",
  },
];

export const PrecosSection = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4">Investimento</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
          Monte o seu plano
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
          Escolha os servicos que fazem sentido para o seu momento. A landing page e obrigatoria para quem faz Google Ads. O restante e modular.
        </p>
      </div>

      {/* Modulos */}
      <div className="grid sm:grid-cols-2 gap-6 mb-16">
        {modulos.map((mod) => (
          <div key={mod.id} className="group relative rounded-2xl border border-white/5 bg-card/40 p-8 hover:border-white/10 transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <div className="relative">
              <div className="flex items-start justify-between mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <mod.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                </div>
                <span className={`text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border ${mod.tagColor}`}>
                  {mod.tag}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground mb-1">{mod.title}</h3>
              <p className="text-[11px] text-muted-foreground/60 uppercase tracking-widest mb-4 font-medium">{mod.subtitle}</p>

              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl sm:text-4xl font-heading font-bold text-foreground">{mod.price}</span>
                {mod.period && <span className="text-sm text-muted-foreground">{mod.period}</span>}
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{mod.desc}</p>

              <ul className="space-y-3">
                {mod.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="w-4 h-4 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 text-primary" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              {mod.note && (
                <p className="text-[11px] text-muted-foreground/40 italic mt-6 pt-4 border-t border-white/5 leading-relaxed">{mod.note}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Combos sugeridos */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-white/5" />
          <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground/50">Combinacoes sugeridas</span>
          <div className="h-px flex-1 bg-white/5" />
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {combos.map((combo, i) => (
            <div key={i} className={`relative rounded-2xl p-6 border transition-all duration-300 ${combo.destaque ? 'border-primary/40 bg-primary/5 shadow-lg shadow-primary/5' : 'border-white/5 bg-card/30'}`}>
              {combo.destaque && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 rounded-full">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-white">Mais popular</span>
                </div>
              )}
              <div className="text-sm font-heading font-bold text-foreground mb-1">{combo.label}</div>
              <div className="text-xs text-muted-foreground mb-4">{combo.desc}</div>
              <div className="text-base font-bold text-primary mb-3">{combo.preco}</div>
              {combo.bonus && (
                <div className="text-[11px] text-green-400/80 bg-green-500/5 border border-green-500/15 rounded-xl px-3 py-2 leading-relaxed">
                  {combo.bonus}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA interno */}
      <div className="text-center mt-12">
        <button
          onClick={() => document.getElementById("cta-final")?.scrollIntoView({ behavior: "smooth" })}
          className="inline-flex items-center gap-3 text-sm font-bold text-primary hover:text-white transition-colors group"
        >
          Escolher meu plano
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  );
};
