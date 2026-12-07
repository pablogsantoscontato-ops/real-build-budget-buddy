import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AppShell, useApp } from "@/components/AppShell";
import { ExportPreview } from "@/components/ExportPreview";
import { copiarTextoClipboard, exportarPDFNota, gerarNotaTexto } from "@/lib/export-utils";
import { LIMITE_NOTAS, STORAGE_KEYS } from "@/lib/orcamento";

export const Route = createFileRoute("/notas")({
  head: () => ({
    meta: [
      { title: "Orçamento PC · Notas" },
      { name: "description", content: "Bloco de notas com salvamento automático para especificações técnicas e ideias da sua build." },
      { property: "og:title", content: "Orçamento PC · Notas" },
      { property: "og:description", content: "Bloco de notas com salvamento automático para especificações técnicas e ideias da sua build." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NotasPage,
});

function NotasPage() {
  const { showToast } = useApp();
  const [texto, setTexto] = useState("");
  const [status, setStatus] = useState("💾 Salvo");
  const [textoExportado, setTextoExportado] = useState<string | null>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.notas);
    if (saved !== null) setTexto(saved);
    setStatus("💾 Carregado");
    const t = setTimeout(() => setStatus("💾 Salvo"), 900);
    return () => clearTimeout(t);
  }, []);

  const handleChange = (val: string) => {
    if (val.length > LIMITE_NOTAS) {
      setTexto(val.slice(0, LIMITE_NOTAS));
      showToast("⚠️", `Limite de ${LIMITE_NOTAS} caracteres atingido!`);
      return;
    }
    setTexto(val);
    setStatus("⏳ Salvando...");
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      localStorage.setItem(STORAGE_KEYS.notas, val);
      setStatus("💾 Salvo");
    }, 400);
  };

  const handleCopiar = async () => {
    if (!texto.trim()) {
      showToast("⚠️", "Não há nada para copiar!");
      return;
    }
    try {
      await copiarTextoClipboard(texto);
      showToast("📋", "Nota copiada para a área de transferência!");
    } catch {
      showToast("⚠️", "Não foi possível copiar.");
    }
  };

  const handleGerarTexto = () => {
    if (!texto.trim()) {
      showToast("⚠️", "Não há conteúdo para exportar!");
      return;
    }
    setTextoExportado(gerarNotaTexto(texto));
    showToast("📝", "Texto gerado com sucesso!");
  };

  const handleExportarPDF = async () => {
    if (!texto.trim()) {
      showToast("⚠️", "Não há conteúdo para exportar!");
      return;
    }
    showToast("⏳", "Gerando PDF...");
    try {
      await exportarPDFNota(texto);
      showToast("✅", "PDF exportado com sucesso!");
    } catch {
      showToast("❌", "Erro ao gerar PDF.");
    }
  };

  const handleExcluir = () => {
    if (!texto.trim()) {
      showToast("⚠️", "A nota já está vazia!");
      return;
    }
    if (!window.confirm("Tem certeza que deseja excluir toda a nota?\n\nEsta ação não pode ser desfeita!")) return;
    setTexto("");
    localStorage.removeItem(STORAGE_KEYS.notas);
    setTextoExportado(null);
    setStatus("🗑️ Excluída");
    showToast("🗑️", "Nota excluída com sucesso!");
  };

  const nearLimit = texto.length > LIMITE_NOTAS * 0.9;

  return (
    <AppShell narrow>
      <section className="welcome-banner">
        <h1>📝 Bloco de Notas</h1>
        <p>Anote suas ideias, especificações técnicas ou qualquer informação importante sobre seu PC.</p>
        <div className="badge-group">
          <span className="badge">📝 Até {LIMITE_NOTAS} caracteres</span>
          <span className="badge">💾 Salvo automaticamente</span>
          <span className="badge">🔒 Dados locais</span>
        </div>
      </section>

      <section className="pc-card">
        <div className="nota-header">
          <div className="info">
            <span>📝 Notas</span>
            <span className={`contador ${nearLimit ? "limite" : ""}`}>
              {texto.length} / {LIMITE_NOTAS}
            </span>
            <span>{status}</span>
          </div>
          <div className="btn-group-acoes">
            <button type="button" className="pc-btn pc-btn-accent pc-btn-sm" onClick={handleCopiar}>📋 Copiar</button>
            <button type="button" className="pc-btn pc-btn-primary pc-btn-sm" onClick={handleGerarTexto}>📝 Gerar Texto</button>
            <button type="button" className="pc-btn pc-btn-recuperar pc-btn-sm" onClick={handleExportarPDF}>📄 Exportar PDF</button>
            <button type="button" className="pc-btn pc-btn-outline-light pc-btn-sm" onClick={handleExcluir}>🗑️ Excluir</button>
          </div>
        </div>

        {textoExportado ? (
          <ExportPreview
            texto={textoExportado}
            filename="minhas_notas.txt"
            onClose={() => setTextoExportado(null)}
          />
        ) : (
          <>
            <div className="textarea-wrapper">
              <textarea
                value={texto}
                onChange={(e) => handleChange(e.target.value)}
                placeholder={`Digite suas anotações aqui... (máximo ${LIMITE_NOTAS} caracteres)`}
                maxLength={LIMITE_NOTAS}
                spellCheck
                className="pc-textarea"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-secondary px-4 py-2.5 text-xs text-muted-foreground">
              <span>💡 Use a barra de rolagem para navegar pelo texto</span>
              <span>🔄 Salvo automaticamente</span>
            </div>
          </>
        )}
      </section>
    </AppShell>
  );
}