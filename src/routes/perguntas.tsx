import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, CheckCheck, Copy, Check, HardDrive, Search, Wallet } from "lucide-react";
import { useState } from "react";
import { AppShell, PageBanner } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import {
  EXTERNAL_AI_GUIDANCE,
  EXTERNAL_AI_PROMPT,
  HELP_TOPICS,
  filterHelp,
} from "@/lib/support-content";
import { copiarTextoClipboard } from "@/lib/export-utils";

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
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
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
        <section className="help-external-review" aria-labelledby="external-review-title">
          <h2 id="external-review-title">Analisar com IA: revisão fora do site</h2>
          <p>{EXTERNAL_AI_GUIDANCE}</p>
          <ol>
            <li>Escolha “Analisar com IA” no campo Compatível? das peças que deseja revisar.</li>
            <li>Confirme os itens, abra Detalhes, selecione-os e exporte o PDF.</li>
            <li>Anexe o PDF à IA de sua escolha e envie o pedido abaixo.</li>
            <li>Resolva as pendências e confira os dados oficiais antes de comprar.</li>
          </ol>
          <blockquote>{EXTERNAL_AI_PROMPT}</blockquote>
          <Button
            variant="outline"
            onClick={async () => {
              try {
                await copiarTextoClipboard(EXTERNAL_AI_PROMPT);
                setCopied(true);
                setCopyError(false);
              } catch {
                setCopyError(true);
              }
            }}
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Pedido copiado" : "Copiar pedido de revisão"}
          </Button>
          {copyError && (
            <p role="alert">
              Não foi possível copiar. Selecione o pedido acima e copie manualmente.
            </p>
          )}
        </section>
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
