import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import { Copy, FileDown, FileText, NotebookPen, Save, ShieldCheck, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppShell, PageBanner, useApp } from "@/components/AppShell";
import { ExportPreview } from "@/components/ExportPreview";
import { copiarTextoClipboard, exportarPDFNota, gerarNotaTexto } from "@/lib/export-utils";
import { LIMITE_NOTAS, STORAGE_KEYS } from "@/lib/orcamento";

export const Route = createFileRoute("/notas")({
  head: () => ({
    meta: [
      { title: "Orçamento PC · Notas" },
      {
        name: "description",
        content:
          "Bloco de notas com salvamento automático para especificações técnicas e ideias da sua build.",
      },
      { property: "og:title", content: "Orçamento PC · Notas" },
      {
        property: "og:description",
        content:
          "Bloco de notas com salvamento automático para especificações técnicas e ideias da sua build.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NotasPage,
});

function NotasPage() {
  const { showToast } = useApp();
  const [texto, setTexto] = useState("");
  const [status, setStatus] = useState("Salvo");
  const [textoExportado, setTextoExportado] = useState<string | null>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.notas);
    if (saved !== null) setTexto(saved);
    setStatus("Carregado");
    const t = setTimeout(() => setStatus("Salvo"), 900);
    return () => clearTimeout(t);
  }, []);

  const handleChange = (val: string) => {
    if (val.length > LIMITE_NOTAS) {
      setTexto(val.slice(0, LIMITE_NOTAS));
      showToast("⚠️", `Limite de ${LIMITE_NOTAS} caracteres atingido!`);
      return;
    }
    setTexto(val);
    setStatus("Salvando...");
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      localStorage.setItem(STORAGE_KEYS.notas, val);
      setStatus("Salvo");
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
    if (
      !window.confirm(
        "Tem certeza que deseja excluir toda a nota?\n\nEsta ação não pode ser desfeita!",
      )
    )
      return;
    setTexto("");
    localStorage.removeItem(STORAGE_KEYS.notas);
    setTextoExportado(null);
    setStatus("Excluída");
    showToast("🗑️", "Nota excluída com sucesso!");
  };

  const nearLimit = texto.length > LIMITE_NOTAS * 0.9;

  return (
    <AppShell narrow>
      <PageBanner
        eyebrow="Documentação Técnica"
        title="Bloco de Notas"
        description="Registre especificações, observações de fornecedores e requisitos técnicos com salvamento automático."
        badges={[
          {
            icon: <NotebookPen className="h-3.5 w-3.5" />,
            label: `Até ${LIMITE_NOTAS} caracteres`,
          },
          { icon: <Save className="h-3.5 w-3.5" />, label: "Salvamento automático" },
          { icon: <ShieldCheck className="h-3.5 w-3.5" />, label: "Dados locais" },
        ]}
      />

      <section className="pc-card">
        <div className="nota-header">
          <div className="info">
            <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
              <NotebookPen className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
              Notas
            </span>
            <span className={`contador ${nearLimit ? "limite" : ""}`}>
              {texto.length} / {LIMITE_NOTAS}
            </span>
            <span>{status}</span>
          </div>
          <div className="btn-group-acoes">
            <Button
              variant="ghost"
              type="button"
              className="pc-btn pc-btn-accent pc-btn-sm"
              onClick={handleCopiar}
            >
              <Copy className="h-3.5 w-3.5" />
              Copiar
            </Button>
            <Button
              variant="ghost"
              type="button"
              className="pc-btn pc-btn-text pc-btn-sm"
              onClick={handleGerarTexto}
            >
              <FileText className="h-3.5 w-3.5" />
              Gerar Texto
            </Button>
            <Button
              variant="ghost"
              type="button"
              className="pc-btn pc-btn-document pc-btn-sm"
              onClick={handleExportarPDF}
            >
              <FileDown className="h-3.5 w-3.5" />
              Exportar PDF
            </Button>
            <Button
              variant="ghost"
              type="button"
              className="pc-btn pc-btn-outline-light pc-btn-sm"
              onClick={handleExcluir}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Excluir
            </Button>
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
              <span>Use a barra de rolagem para navegar por textos longos</span>
              <span>Salvo automaticamente no navegador</span>
            </div>
          </>
        )}
      </section>
    </AppShell>
  );
}
