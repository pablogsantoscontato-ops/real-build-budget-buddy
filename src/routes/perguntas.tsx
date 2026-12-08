import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, CheckCheck, HardDrive, Search, Wallet } from "lucide-react";
import { useState } from "react";
import { AppShell, PageBanner } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { HELP_TOPICS, filterHelp } from "@/lib/support-content";

export const Route = createFileRoute("/perguntas")({
  head: () => ({
    meta: [
      { title: "PC Orçamento · Perguntas e dicas" },
      {
        name: "description",
        content: "Respostas sobre orçamentos, PDF, histórico e dicas de montagem de computadores.",
      },
      { property: "og:title", content: "PC Orçamento · Perguntas e dicas" },
      {
        property: "og:description",
        content: "Tire dúvidas sobre o PC Orçamento e planeje sua montagem com segurança.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuestionsPage,
});

function QuestionsPage() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("Tudo");
  const questions = filterHelp(query, topic);
  return (
    <AppShell narrow withFooter>
      <PageBanner
        eyebrow="Central de ajuda"
        title="Perguntas e dicas"
        description="Respostas para seu orçamento. Cuidado em cada escolha da sua próxima montagem."
        badges={[
          { icon: <BookOpen className="h-4 w-4" />, label: "Do primeiro componente ao PDF" },
        ]}
      />
      <main className="help-layout">
        <div className="help-search">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input
            aria-label="Buscar perguntas"
            placeholder="Buscar por PDF, orçamento, compatibilidade…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="help-filters" aria-label="Assuntos">
          {HELP_TOPICS.map((t) => (
            <Button
              key={t}
              variant="outline"
              className={topic === t ? "selected" : ""}
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
            >
              {t}
            </Button>
          ))}
        </div>
        <div>
          {questions.map((item, i) => (
            <details key={item.q} className="help-question">
              <summary>
                <small>
                  {String(i + 1).padStart(2, "0")} / {item.topic}
                </small>
                {item.q}
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
          {questions.length === 0 && (
            <p className="py-8 text-muted-foreground">
              Nenhuma pergunta encontrada. Tente outro termo ou converse com o assistente.
            </p>
          )}
        </div>
        <section className="help-tips" aria-label="Dicas de montagem">
          <article>
            <Wallet className="h-6 w-6 text-primary" />
            <h3>Comece pelo teto</h3>
            <p>
              Reserve uma margem para frete, montagem e periféricos antes de distribuir o
              investimento.
            </p>
          </article>
          <article>
            <CheckCheck className="h-6 w-6 text-primary" />
            <h3>Confira o conjunto</h3>
            <p>
              Socket, memória, fonte e espaço interno precisam funcionar juntos. Verifique as fichas
              técnicas.
            </p>
          </article>
          <article>
            <HardDrive className="h-6 w-6 text-primary" />
            <h3>Guarde uma cópia</h3>
            <p>Exporte a proposta antes de limpar dados do navegador ou mudar de aparelho.</p>
          </article>
        </section>
      </main>
      <footer className="pc-footer">
        Feito por <strong>Pablo Santos · Lovable + Claude</strong>
      </footer>
    </AppShell>
  );
}
