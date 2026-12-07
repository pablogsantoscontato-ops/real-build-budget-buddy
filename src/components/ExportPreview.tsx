import { Copy, Download, X } from "lucide-react";
import { baixarArquivoTxt, copiarTextoClipboard } from "@/lib/export-utils";
import { useApp } from "./AppShell";

interface ExportPreviewProps {
  texto: string;
  filename: string;
  copyLabel?: string;
  onClose: () => void;
}

export function ExportPreview({ texto, filename, copyLabel = "Copiar Texto", onClose }: ExportPreviewProps) {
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
          <Copy className="h-3.5 w-3.5" />
          {copyLabel}
        </button>
        <button type="button" className="pc-btn pc-btn-primary" onClick={handleDownload}>
          <Download className="h-3.5 w-3.5" />
          Baixar TXT
        </button>
        <button type="button" className="pc-btn pc-btn-outline-light" onClick={onClose}>
          <X className="h-3.5 w-3.5" />
          Fechar
        </button>
      </div>
      <pre className="export-text">{texto}</pre>
    </div>
  );
}