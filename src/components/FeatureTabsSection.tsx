import { Check, TrendingUp, Users, Search, Smartphone, BarChart3, Zap, Target } from "lucide-react";

const nichoStats = [
  { label: "buscas/mes por \"material de construcao\" no Brasil", value: "1.2M+" },
  { label: "das buscas locais resultam em visita ou contato", value: "76%" },
  { label: "dos consumidores pesquisam online antes de comprar", value: "88%" },
  { label: "CPC medio no setor de construcao (baixo vs outros nichos)", value: "R$ 0,90" },
];

const features = [
  {
    icon: Search,
    title: "Alta intencao de compra no Google",
    desc: "Quando alguem digita 'material de construcao em [cidade]' no Google, essa pessoa ja decidiu comprar. Diferente das redes sociais, o Google captura demanda ativa — o cliente ja esta pronto.",
    highlight: "O nicho de construcao tem CPC baixo e alta conversao comparado a outros segmentos.",
  },
  {
    icon: Smartphone,
    title: "Landing Page focada em WhatsApp",
    desc: "Uma pagina simples, rapida e direta. O unico objetivo e levar o visitante a clicar no botao do WhatsApp. Sem distracao, sem menu, sem links — so conversao.",
    highlight: "Clientes de construcao preferem contato rapido. O WhatsApp e o canal de maior conversao nesse nicho.",
  },
  {
    icon: Target,
    title: "Meta Ads para remarketing e captacao",
    desc: "Enquanto o Google captura quem ja busca, o Meta (Facebook e Instagram) impacta pessoas por interesse e comportamento. Ideal para remarketing: reimpactar quem visitou o site mas nao entrou em contato.",
    highlight: "Campanhas no Meta sao feitas por empresa parceira especializada em criativos multi-plataforma.",
  },
  {
    icon: BarChart3,
    title: "Gestao e crescimento do Instagram",
    desc: "Presenca ativa no Instagram gera autoridade e confianca. Clientes que te veem postando regularmente tem mais seguranca para comprar. Publicamos e gerenciamos os conteudos que voce disponibiliza, com analise estrategica de crescimento e direcionamento do perfil.",
    highlight: "Um Instagram ativo funciona como prova social e complementa as campanhas de trafego pago.",
  },
];

const googleData = [
  { label: "material de construcao Mato Grosso", volume: "12.100/mes", intencao: "Alta" },
  { label: "loja de construcao perto de mim", volume: "9.900/mes", intencao: "Alta" },
  { label: "telha metalica preco MT", volume: "4.400/mes", intencao: "Alta" },
  { label: "acabamento para casa construcao", volume: "8.100/mes", intencao: "Media" },
];

export const FeatureTabsSection = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">

      {/* Dados do nicho */}
      <div className="text-center mb-16">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4">Dados do Nicho</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
          Por que anunciar agora?
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
          O setor de construcao e acabamento tem um dos melhores custos por clique do mercado. Quem anunciar primeiro domina a regiao.
        </p>
      </div>

      {/* Stats grid premium */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
        {nichoStats.map((stat, i) => (
          <div key={i} className="group relative rounded-2xl border border-white/5 bg-card/40 p-6 overflow-hidden hover:border-primary/30 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <div className="relative">
              <div className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-3 leading-none">{stat.value}</div>
              <div className="text-xs text-muted-foreground leading-relaxed">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Volume de busca - tabela premium */}
      <div className="mb-20 rounded-2xl border border-white/5 bg-card/40 overflow-hidden">
        <div className="border-b border-white/5 px-6 py-4 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-muted-foreground">Volume de Busca no Google — Palavras-chave do Nicho</span>
        </div>
        <div className="divide-y divide-white/5">
          {googleData.map((row, i) => (
            <div key={i} className="flex items-center justify-between px-6 py-4 hover:bg-white/[0.02] transition-colors">
              <div className="flex items-center gap-3">
                <Search className="w-4 h-4 text-muted-foreground/40 flex-shrink-0" />
                <span className="text-sm text-foreground font-mono">"{row.label}"</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-sm font-bold text-primary">{row.volume}</span>
                <span className={`text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full ${row.intencao === 'Alta' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'}`}>
                  {row.intencao}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="px-6 py-3 border-t border-white/5 bg-white/[0.01]">
          <span className="text-[11px] text-muted-foreground/50 italic">*Estimativas baseadas em dados do Google Keyword Planner para a regiao Centro-Oeste</span>
        </div>
      </div>

      {/* Features alternadas */}
      <div className="space-y-16">
        {features.map((feat, i) => (
          <div key={i} className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? '' : ''}`}>
            <div className={i % 2 === 1 ? 'md:order-2' : ''}>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
                  <feat.icon className="w-4 h-4 text-primary" />
                </div>
                <span className="text-xs font-bold tracking-[0.25em] uppercase text-primary">Servico</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-4">{feat.title}</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">{feat.desc}</p>
              <div className="flex items-start gap-3 rounded-xl border border-primary/15 bg-primary/5 px-5 py-4">
                <Zap className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-xs text-primary/80 leading-relaxed">{feat.highlight}</p>
              </div>
            </div>

            {/* Visual placeholder premium */}
            <div className={`${i % 2 === 1 ? 'md:order-1' : ''}`}>
              <div className="relative rounded-2xl border border-white/5 bg-card/40 overflow-hidden p-8 min-h-[220px] flex flex-col justify-between group hover:border-primary/20 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-primary/5 blur-2xl pointer-events-none" />

                <div className="relative">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-mono text-muted-foreground/60 tracking-widest uppercase">ao vivo</span>
                  </div>

                  {i === 0 && (
                    <div className="space-y-3">
                      {[
                        { kw: "material construcao Cuiaba", pos: "#1", cpc: "R$ 0,87" },
                        { kw: "loja acabamento MT", pos: "#2", cpc: "R$ 0,72" },
                        { kw: "construcao e reforma perto", pos: "#1", cpc: "R$ 1,10" },
                      ].map((item, j) => (
                        <div key={j} className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground font-mono">{item.kw}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-green-400 font-bold">{item.pos}</span>
                            <span className="text-muted-foreground/50">{item.cpc}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {i === 1 && (
                    <div className="space-y-3">
                      <div className="h-2 w-2/3 rounded bg-primary/30" />
                      <div className="h-2 w-full rounded bg-white/5" />
                      <div className="h-2 w-5/6 rounded bg-white/5" />
                      <div className="mt-4 inline-flex items-center gap-2 bg-green-500 text-black text-xs font-bold px-4 py-2 rounded-lg">
                        Falar no WhatsApp
                      </div>
                    </div>
                  )}

                  {i === 2 && (
                    <div className="space-y-3">
                      {[
                        { label: "Alcance potencial", val: "45.000 pessoas" },
                        { label: "Objetivo", val: "Captacao + Remarketing" },
                        { label: "Remarketing ativo", val: "Sim" },
                      ].map((row, j) => (
                        <div key={j} className="flex justify-between text-xs">
                          <span className="text-muted-foreground">{row.label}</span>
                          <span className="text-primary font-bold">{row.val}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {i === 3 && (
                    <div className="space-y-3">
                      {[
                        { label: "Seguidores atuais", val: "2.642" },
                        { label: "Conteudos", val: "Publicados por nos" },
                        { label: "Analise de crescimento", val: "Mensal" },
                      ].map((row, j) => (
                        <div key={j} className="flex justify-between text-xs">
                          <span className="text-muted-foreground">{row.label}</span>
                          <span className="text-primary font-bold">{row.val}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative mt-6 pt-4 border-t border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-muted-foreground/40 uppercase tracking-widest">Performance</span>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-green-400" />
                      <span className="text-[10px] text-green-400 font-bold">+{[24, 18, 31, 15][i]}% vs mes anterior</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

