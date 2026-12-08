import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { UIMessage } from "ai";
import { ArrowUp, MessageCircle, Search, Trash2, X } from "lucide-react";
import logo from "@/assets/pc-logo.png";
import { Button } from "@/components/ui/button";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { localSupportReply } from "@/lib/local-support";
import { HELP_TOPICS, supportSuggestions } from "@/lib/support-content";
import { readChat, saveChat, clearChat, messageText } from "@/lib/chat-storage";

export default function SupportChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [input, setInput] = useState("");
  const [topic, setTopic] = useState("Tudo");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"ready" | "submitted" | "streaming" | "error">("ready");
  const [error, setError] = useState("");
  const textarea = useRef<HTMLTextAreaElement>(null);
  const explore = useRef<HTMLDetailsElement>(null);

  const busy = status === "submitted" || status === "streaming";
  useEffect(() => {
    setMessages(readChat(localStorage));
  }, []);
  useEffect(() => {
    if (open) textarea.current?.focus();
  }, [open]);
  const persist = (next: UIMessage[]) => {
    try {
      saveChat(localStorage, next);
    } catch {
      setError("O navegador não permitiu salvar esta conversa.");
    }
  };
  const send = async (text: string) => {
    if (!text.trim() || busy) return;
    if (explore.current) explore.current.open = false;
    const user: UIMessage = {
      id: crypto.randomUUID(),
      role: "user",
      parts: [{ type: "text", text: text.trim() }],
    };
    const history = [...messages, user];
    setMessages(history);
    persist(history);
    setInput("");
    setError("");
    setSearch("");
    setStatus("submitted");
    textarea.current?.focus();
    await new Promise((resolve) => setTimeout(resolve, 220));
    const answer = localSupportReply(
      text,
      topic,
      messages.map((m) => ({ role: m.role, content: messageText(m) })),
    );
    const next: UIMessage[] = [
      ...history,
      { id: crypto.randomUUID(), role: "assistant", parts: [{ type: "text", text: answer }] },
    ];
    setMessages(next);
    persist(next);
    setStatus("ready");
    textarea.current?.focus();
  };
  const wipe = () => {
    if (busy || !window.confirm("Apagar toda a conversa salva neste navegador?")) return;
    try {
      clearChat(localStorage);
      setMessages([]);
      setError("");
      setInput("");
      setSearch("");
      setStatus("ready");
      textarea.current?.focus();
    } catch {
      setError("Não foi possível apagar a conversa neste navegador.");
    }
  };
  const filtered = messages.filter((m) =>
    messageText(m).toLocaleLowerCase("pt-BR").includes(search.toLocaleLowerCase("pt-BR")),
  );
  return (
    <div className="support-widget">
      {open && (
        <section
          className="support-panel"
          role="dialog"
          aria-label="Atlas — assistente PC Orçamento"
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        >
          <header className="support-header">
            <img src={logo} alt="" width={40} height={40} />
            <div>
              <h2>
                Atlas <span>PC Orçamento</span>
              </h2>
              <p>
                <i /> Assistente de montagem e ajuda
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              title="Limpar conversa"
              aria-label="Limpar conversa"
              disabled={busy || messages.length === 0}
              onClick={wipe}
            >
              <Trash2 />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              title="Fechar chat"
              aria-label="Fechar chat"
              onClick={() => setOpen(false)}
            >
              <X />
            </Button>
          </header>
          <div className="support-toolbar">
            <label>
              <Search className="h-4 w-4" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Filtrar mensagens por texto"
                placeholder="Filtrar mensagens…"
              />
            </label>
            <select
              aria-label="Assunto do chat"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              {HELP_TOPICS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <Conversation className="min-h-0" key={search}>
            <ConversationContent className="gap-5 p-5">
              {messages.length === 0 && (
                <div className="support-welcome">
                  <img src={logo} alt="" width={60} height={60} />
                  <h3>Vamos montar suas ideias?</h3>
                  <p>Olá, sou Atlas. Em que posso ajudar com seu orçamento ou computador?</p>
                  <div className="support-suggestions">
                    {supportSuggestions(topic).map((q) => (
                      <Button
                        variant="outline"
                        key={q}
                        disabled={busy}
                        onClick={() => void send(q)}
                      >
                        {q}
                        <ArrowUp className="h-3 w-3 rotate-45" />
                      </Button>
                    ))}
                  </div>
                </div>
              )}
              {filtered.map((m) => (
                <Message from={m.role} key={m.id}>
                  <MessageContent
                    className={
                      m.role === "user" ? "support-user-message" : "support-assistant-message"
                    }
                  >
                    {m.parts.map((part, index) =>
                      part.type === "text" ? (
                        <MessageResponse key={index}>{part.text}</MessageResponse>
                      ) : null,
                    )}
                  </MessageContent>
                </Message>
              ))}
              {search && filtered.length === 0 && (
                <p className="text-sm text-muted-foreground">Nenhuma mensagem encontrada.</p>
              )}
              {status === "submitted" && <Shimmer>Atlas está preparando a resposta…</Shimmer>}
              {error && (
                <p role="alert" className="support-error">
                  {error}
                </p>
              )}
            </ConversationContent>
            <ConversationScrollButton aria-label="Ir à última mensagem" />
          </Conversation>
          {messages.length > 0 && (
            <details className="support-explore" ref={explore}>
              <summary>Mais perguntas · {topic}</summary>
              <div className="support-suggestions">
                {supportSuggestions(topic).map((q) => (
                  <Button variant="outline" key={q} disabled={busy} onClick={() => void send(q)}>
                    {q}
                    <ArrowUp className="h-3 w-3 rotate-45" />
                  </Button>
                ))}
              </div>
            </details>
          )}
          <div className="support-composer">
            <PromptInput
              onSubmit={({ text }) => {
                void send(text);
              }}
            >
              <PromptInputTextarea
                ref={textarea}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                aria-label="Sua pergunta para Atlas"
                placeholder="Escreva sua pergunta…"
                onKeyDown={(e) => {
                  if (busy && e.key === "Enter" && !e.shiftKey) e.preventDefault();
                }}
              />
              <PromptInputFooter>
                <Link to="/perguntas" className="text-xs text-muted-foreground">
                  Perguntas e dicas
                </Link>
                <PromptInputSubmit
                  aria-label="Enviar pergunta"
                  title="Enviar pergunta"
                  status={status}
                  disabled={busy || !input.trim()}
                />
              </PromptInputFooter>
            </PromptInput>
            <p>Conversa neste navegador · Assistente local</p>
          </div>
        </section>
      )}
      <Button
        className="support-launcher"
        aria-label={open ? "Fechar assistente" : "Abrir assistente"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <X /> : <MessageCircle />}
        <span>{open ? "Fechar" : "Conversar com Atlas"}</span>
      </Button>
    </div>
  );
}
