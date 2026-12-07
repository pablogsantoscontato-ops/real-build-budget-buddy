import { baixarArquivoTxt, copiarTextoClipboard } from "@/lib/export-utils";
import { useApp } from "./AppShell";

interface ExportPreviewProps {
  texto: string;
  filename: string;
  copyLabel?: string;
  onClose: () => void;
}

export function ExportPreview({ texto, filename, copyLabel = "📋 Copiar Texto", onClose }: ExportPreviewProps) {
  const { showToast } = useApp();

  const handleCopy = async () => {
    try {
      await copiarTextoClipboard(texto);
      showToast("📋", "Texto copiado para a área de transferência!");
    } catch {
      showToast("⚠️", "Não foi possível copiar o texto.");
    }
  };

  const handleDownload = () => {
    baixarArquivoTxt(texto, filename);
    showToast("💾", "Arquivo baixado com sucesso!");
  };

  return (
    <div className="mt-4">
      <div className="mb-3 flex flex-wrap gap-3">
        <button type="button" className="pc-btn pc-btn-accent" onClick={handleCopy}>
          {copyLabel}
        </button>
        <button type="button" className="pc-btn pc-btn-primary" onClick={handleDownload}>
          💾 Baixar TXT
        </button>
        <button type="button" className="pc-btn pc-btn-outline-light" onClick={onClose}>
          ✕ Fechar
        </button>
      </div>
      <pre className="export-text">{texto}</pre>
    </div>
  );
}