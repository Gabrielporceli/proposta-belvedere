import {
  Search,
  MousePointerClick,
  FileText,
  Target,
  Flame,
  Zap,
  BarChart3,
  Pencil,
  Instagram,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Landing Page de Conversao",
    desc: "Pagina profissional e responsiva com foco em levar o visitante direto ao WhatsApp. Copy estrategica, design de alta conversao e estrutura pensada para Google Ads.",
    tag: "Obrigatorio",
  },
  {
    icon: Search,
    title: "Google Ads",
    desc: "Campanhas de busca que aparecem no momento exato em que o cliente pesquisa por materiais de construcao e acabamento. Alto potencial de conversao no nicho.",
    tag: "Recomendado",
  },
  {
    icon: Target,
    title: "Meta Ads (Facebook e Instagram)",
    desc: "Campanhas de captacao e remarketing no Facebook e Instagram. Ideal para ampliar o alcance e reimpactar quem ja visitou o site.",
    tag: "Opcional",
  },
  {
    icon: Flame,
    title: "Mapa de Calor",
    desc: "Analise visual do comportamento dos visitantes na landing page. Descubra onde clicam, ate onde rolam e o que ignoram para otimizar continuamente.",
  },
  {
    icon: Pencil,
    title: "Copy Focada em Conversao",
    desc: "Textos persuasivos e estrategicos escritos para guiar o visitante ate o contato pelo WhatsApp, aumentando a taxa de conversao.",
  },
  {
    icon: Target,
    title: "Rastreamento Completo",
    desc: "Configuracao de pixels, tags e conversoes para rastrear cada resultado e garantir dados precisos para otimizacao continua.",
  },
  {
    icon: Instagram,
    title: "Gestao do Instagram",
    desc: "Analise de crescimento, postagem de conteudos, analise de perfil e estrategia para fortalecer a presenca organica da marca.",
  },
  {
    icon: BarChart3,
    title: "Relatorios de Performance",
    desc: "Acompanhe cliques, impressoes, custo por lead, taxa de conversao e ROI com relatorios claros e objetivos todo mes.",
  },
  {
    icon: Zap,
    title: "Resultados Rapidos",
    desc: "Comece a receber contatos qualificados em poucos dias. Google Ads gera trafego imediato enquanto a LP converte visitantes em clientes pelo WhatsApp.",
  },
];

export const EcossistemaSection = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12 sm:mb-16">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4">
          Solucoes
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
          Ecossistema Digital Completo
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
          Trafego pago, landing page estrategica, gestao de Instagram e otimizacao continua. Tudo integrado para maximizar seus resultados.
        </p>
      </div>

      <div className="relative">
        <div className="absolute -inset-20 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {services.map((service, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-white/5 bg-card/40 p-8 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 shadow-xl"
            >
              {service.tag && (
                <span className={`absolute top-4 right-4 text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded-full ${service.tag === 'Obrigatorio' ? 'bg-primary/20 text-primary' : service.tag === 'Recomendado' ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-muted-foreground'}`}>
                  {service.tag}
                </span>
              )}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
