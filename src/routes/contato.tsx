import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { AppShell, useApp } from "@/components/AppShell";
import { STORAGE_KEYS, type ContatoMensagem } from "@/lib/orcamento";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Orçamento PC · Contato" },
      { name: "description", content: "Entre em contato com a equipe do Orçamento PC para dúvidas, sugestões ou feedback." },
      { property: "og:title", content: "Orçamento PC · Contato" },
      { property: "og:description", content: "Entre em contato com a equipe do Orçamento PC para dúvidas, sugestões ou feedback." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContatoPage,
});

const LIMITES = { nome: 60, email: 100, assunto: 80, mensagem: 1000 };

function ContatoPage() {
  const { showToast } = useApp();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [assunto, setAssunto] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const n = nome.trim();
    const em = email.trim();
    const a = assunto.trim();
    const m = mensagem.trim();

    if (!n || !em || !a || !m) {
      showToast("⚠️", "Preencha todos os campos obrigatórios");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      showToast("⚠️", "Digite um e-mail válido");
      return;
    }

    setEnviando(true);
    setTimeout(() => {
      const contatos: ContatoMensagem[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.contatos) || "[]");
      contatos.push({ nome: n, email: em, assunto: a, mensagem: m, data: new Date().toISOString() });
      localStorage.setItem(STORAGE_KEYS.contatos, JSON.stringify(contatos));
      showToast("✅", "Mensagem enviada com sucesso!");
      setNome("");
      setEmail("");
      setAssunto("");
      setMensagem("");
      setEnviando(false);
    }, 500);
  };

  return (
    <AppShell narrow>
      <section className="welcome-banner">
        <h1>📧 Entre em contato</h1>
        <p>Dúvidas, sugestões ou feedback? Estamos aqui para ajudar você a montar o PC dos seus sonhos.</p>
        <div className="badge-group">
          <span className="badge">💬 Atendimento rápido</span>
          <span className="badge">🔒 Dados seguros</span>
          <span className="badge">📱 Resposta em até 24h</span>
        </div>
      </section>

      <div className="contact-grid">
        <section className="pc-card mb-0">
          <h2 className="mb-4">📬 Informações</h2>
          <div className="contact-item">
            <span className="icon">✉️</span>
            <div className="info">
              <div className="label">E-mail</div>
              <div className="value"><a href="mailto:contato@orcamentopc.com">contato@orcamentopc.com</a></div>
            </div>
          </div>
          <div className="contact-item">
            <span className="icon">🐦</span>
            <div className="info">
              <div className="label">Twitter</div>
              <div className="value"><a href="#twitter">@orcamento_pc</a></div>
            </div>
          </div>
          <div className="contact-item">
            <span className="icon">💬</span>
            <div className="info">
              <div className="label">Discord</div>
              <div className="value"><a href="#discord">discord.gg/orcamentopc</a></div>
            </div>
          </div>
          <div className="contact-item">
            <span className="icon">📱</span>
            <div className="info">
              <div className="label">Telegram</div>
              <div className="value"><a href="#telegram">@orcamento_pc</a></div>
            </div>
          </div>
          <div className="info-box">
            ⏰ <strong>Atendimento:</strong> Segunda a Sexta, 9h às 18h
          </div>
        </section>

        <section className="pc-card mb-0">
          <h2 className="mb-4">✉️ Envie uma mensagem</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nome">
                <span>Nome <span className="required">*</span></span>
                <span className={`char-count ${nome.length > LIMITES.nome * 0.9 ? "limite" : ""}`}>{nome.length} / {LIMITES.nome}</span>
              </label>
              <input id="nome" type="text" value={nome} onChange={(e) => setNome(e.target.value)} maxLength={LIMITES.nome} placeholder="Digite seu nome" required className={`pc-input w-full ${nome.length >= LIMITES.nome ? "invalido" : ""}`} />
            </div>
            <div className="form-group">
              <label htmlFor="email">
                <span>E-mail <span className="required">*</span></span>
                <span className={`char-count ${email.length > LIMITES.email * 0.9 ? "limite" : ""}`}>{email.length} / {LIMITES.email}</span>
              </label>
              <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={LIMITES.email} placeholder="seu@email.com" required className={`pc-input w-full ${email.length >= LIMITES.email ? "invalido" : ""}`} />
            </div>
            <div className="form-group">
              <label htmlFor="assunto">
                <span>Assunto <span className="required">*</span></span>
                <span className={`char-count ${assunto.length > LIMITES.assunto * 0.9 ? "limite" : ""}`}>{assunto.length} / {LIMITES.assunto}</span>
              </label>
              <input id="assunto" type="text" value={assunto} onChange={(e) => setAssunto(e.target.value)} maxLength={LIMITES.assunto} placeholder="Qual o assunto?" required className={`pc-input w-full ${assunto.length >= LIMITES.assunto ? "invalido" : ""}`} />
            </div>
            <div className="form-group">
              <label htmlFor="mensagem">
                <span>Mensagem <span className="required">*</span></span>
                <span className={`char-count ${mensagem.length > LIMITES.mensagem * 0.9 ? "limite" : ""}`}>{mensagem.length} / {LIMITES.mensagem}</span>
              </label>
              <textarea id="mensagem" value={mensagem} onChange={(e) => setMensagem(e.target.value)} maxLength={LIMITES.mensagem} placeholder="Descreva sua mensagem..." required rows={5} className={`pc-textarea w-full ${mensagem.length >= LIMITES.mensagem ? "invalido" : ""}`} />
            </div>
            <button type="submit" className="btn-submit" disabled={enviando}>
              {enviando ? "⏳ Enviando..." : "📤 Enviar mensagem"}
            </button>
          </form>
          <div className="security-box">🔒 Suas informações são seguras e salvas localmente no navegador.</div>
        </section>
      </div>
    </AppShell>
  );
}