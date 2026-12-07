import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Orçamento PC · Sobre" },
      { name: "description", content: "Conheça o Orçamento PC, suas novidades, funcionalidades, guia de uso e perguntas frequentes." },
      { property: "og:title", content: "Orçamento PC · Sobre" },
      { property: "og:description", content: "Conheça o Orçamento PC, suas novidades, funcionalidades, guia de uso e perguntas frequentes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SobrePage,
});

const PAGINAS = [
  { icon: "🏠", title: "Início", desc: "Página principal onde você adiciona e gerencia todos os componentes do seu PC.", badge: "📝 Cadastro de componentes" },
  { icon: "📄", title: "Detalhes", desc: "Visualize seu orçamento completo em tabela organizada e exporte em PDF ou TXT.", badge: "📊 Análise e exportação" },
  { icon: "📜", title: "Histórico", desc: "Consulte todos os orçamentos confirmados, visualize detalhes e recupere builds antigas.", badge: "🔄 Recuperação" },
  { icon: "📝", title: "Notas", desc: "Bloco de notas com salvamento automático, limite de 2000 caracteres e exportação.", badge: "📝 Anotações" },
  { icon: "ℹ️", title: "Sobre", desc: "Informações sobre o sistema, funcionalidades, novidades e perguntas frequentes.", badge: "📖 Informações" },
  { icon: "📧", title: "Contato", desc: "Canais de atendimento e formulário para enviar dúvidas, sugestões ou feedback.", badge: "💬 Suporte" },
];

const FEATURES = [
  { icon: "📦", title: "Gerenciamento", desc: "Adicione, edite e remova componentes com categoria, marca, modelo e compatibilidade." },
  { icon: "📊", title: "Cálculos em Tempo Real", desc: "Veja o total, quanto sobrou ou passou do orçamento atualizados instantaneamente." },
  { icon: "📄", title: "Exportação Profissional", desc: "Gere orçamentos completos nos formatos PDF ou TXT com todos os detalhes." },
  { icon: "📜", title: "Histórico Automático", desc: "Todos os orçamentos criados são salvos automaticamente no navegador." },
  { icon: "📝", title: "Bloco de Notas", desc: "Anote ideias e especificações com salvamento automático e exportação." },
  { icon: "🔒", title: "100% Local", desc: "Tudo fica armazenado localmente no seu navegador com privacidade." },
  { icon: "🌙", title: "Tema Escuro/Claro", desc: "Interface adaptável para seu conforto visual com alternância de tema." },
  { icon: "📱", title: "Responsivo", desc: "Funciona perfeitamente em computadores, tablets e smartphones." },
  { icon: "🔄", title: "Recuperação de Dados", desc: "Recupere orçamentos antigos do histórico com um clique." },
];

const FAQS = [
  { icon: "🔒", q: "Meus dados ficam seguros?", a: "Sim! O Orçamento PC funciona no seu navegador e salva tudo localmente no localStorage." },
  { icon: "📄", q: "Como faço para exportar meu orçamento?", a: "Na página de Detalhes, selecione os itens desejados e clique em Exportar PDF ou Gerar Orçamento." },
  { icon: "🗑️", q: "Posso apagar um orçamento do histórico?", a: "Sim! Na página de Histórico, selecione os itens e clique em Excluir Selecionados ou Limpar Tudo." },
  { icon: "📝", q: "O que posso fazer na página de Notas?", a: "Anotar ideias e especificações com limite de 2000 caracteres, salvamento automático e exportação em PDF/TXT." },
  { icon: "📱", q: "Funciona no celular?", a: "Sim! O layout é totalmente responsivo e transforma a tabela em cartões fáceis de editar no celular." },
  { icon: "🆓", q: "O sistema é gratuito?", a: "Sim! O Orçamento PC é totalmente gratuito para uso pessoal ou profissional." },
];

function SobrePage() {
  return (
    <AppShell narrow withFooter>
      <section className="welcome-banner">
        <h1>ℹ️ Sobre o Orçamento PC</h1>
        <p>Uma ferramenta moderna e intuitiva para criar, gerenciar e exportar orçamentos de computadores de forma profissional.</p>
        <div className="badge-group">
          <span className="badge">🖥️ Montagem de PC</span>
          <span className="badge">📊 Controle Financeiro</span>
          <span className="badge">🔒 100% Local</span>
        </div>
      </section>

      <section className="pc-card">
        <h2>🎯 O que é o Orçamento PC?</h2>
        <p className="mt-3 text-muted-foreground">
          O <strong className="text-foreground">Orçamento PC</strong> facilita a criação de orçamentos detalhados para montagem de computadores. Adicione todos os componentes, defina valores e quantidades e acompanhe o total em tempo real com validação, exportação em PDF/TXT e histórico automático.
        </p>
      </section>

      <section className="pc-card novidades">
        <div className="novidades-topo">
          <div>
            <h2>🆕 Novidades</h2>
            <p className="text-sm text-muted-foreground">As principais melhorias desta versão, organizadas por área.</p>
          </div>
          <span className="novidades-selo">Atualização</span>
        </div>

        <div className="novidades-grupo">
          <h3><span>📊</span> Valores e cálculos</h3>
          <div className="novidades-grid">
            <div className="novidade">
              <span className="novidade-icone">💰</span>
              <div>
                <h4 className="font-bold">Campos de valor em tempo real <span className="novidade-tag">Novo</span></h4>
                <p className="text-sm text-muted-foreground">Formatação em reais enquanto você digita com separador de milhar e precisão em centavos.</p>
              </div>
            </div>
            <div className="novidade">
              <span className="novidade-icone">🛡️</span>
              <div>
                <h4 className="font-bold">Limites de valores e texto <span className="novidade-tag">Novo</span></h4>
                <p className="text-sm text-muted-foreground">Peças até R$ 99.999,99, orçamento até R$ 999.999,99, quantidade até 99 e limites por campo.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="novidades-grupo">
          <h3><span>🧩</span> Compatibilidade</h3>
          <div className="novidades-grid">
            <div className="novidade">
              <span className="novidade-icone">🤖</span>
              <div>
                <h4 className="font-bold">Opção “Analisar com IA” <span className="novidade-tag">Novo</span></h4>
                <p className="text-sm text-muted-foreground">Sinalize peças para análise de compatibilidade por IA; a marcação aparece nos detalhes, histórico e exportações.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pc-card">
        <h2>📚 Páginas do Sistema</h2>
        <div className="paginas-grid mt-4">
          {PAGINAS.map((p) => (
            <div key={p.title} className="pagina-item">
              <span className="icon">{p.icon}</span>
              <h4 className="font-bold">{p.title}</h4>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
              <span className="badge-page">{p.badge}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="pc-card">
        <h2>⚡ Funcionalidades</h2>
        <div className="features-grid mt-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature">
              <span className="icon">{f.icon}</span>
              <h4 className="font-bold">{f.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pc-card">
        <h2>❓ Perguntas Frequentes</h2>
        <div className="mt-3 divide-y divide-border">
          {FAQS.map((item) => (
            <div key={item.q} className="py-3.5">
              <div className="flex items-center gap-2.5 text-base font-semibold">
                <span>{item.icon}</span>
                <span>{item.q}</span>
              </div>
              <p className="mt-1 pl-8 text-sm text-muted-foreground">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pc-card border-2 border-[var(--accent-brand)] text-center">
        <span className="mb-2 block text-4xl">💜</span>
        <h2 className="justify-center">Créditos</h2>
        <p className="mt-2 text-base">Feito por <strong>Pablo Gonçalves Santos</strong></p>
        <p className="text-sm text-muted-foreground">com a ajuda do <strong>Claude</strong> e do <strong>DeepSeek</strong> 🚀</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <span className="badge-tech primary">🧠 Claude + DeepSeek</span>
          <span className="badge-tech">🎨 Design Garage</span>
          <span className="badge-tech">⚡ LocalStorage</span>
          <span className="badge-tech">📄 jsPDF</span>
        </div>
        <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">© 2026 Orçamento PC · Versão 1.0</p>
      </section>

      <div className="py-4 text-center">
        <Link to="/" className="pc-btn pc-btn-accent px-8 py-3.5 text-base">
          🚀 Começar a montar seu PC agora
        </Link>
      </div>

      <footer className="pc-footer">
        Feito por <strong>Pablo Gonçalves Santos</strong>, <strong>Claude</strong> e <strong>DeepSeek</strong>
      </footer>
    </AppShell>
  );
}