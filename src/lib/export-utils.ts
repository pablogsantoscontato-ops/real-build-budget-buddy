import { calcularTotalLinhas, fmt2, type ComponenteLinha, type OrcamentoSalvo } from "./orcamento";
import { EXTERNAL_AI_GUIDANCE, EXTERNAL_AI_PROMPT } from "./support-content";

export function needsExternalReview(linhas: Pick<ComponenteLinha, "compativel">[]): boolean {
  return linhas.some((linha) => linha.compativel === "Analisar com IA");
}

function externalReviewText(linhas: Pick<ComponenteLinha, "compativel">[]): string {
  return needsExternalReview(linhas)
    ? `REVISAO EM IA EXTERNA\n${EXTERNAL_AI_GUIDANCE}\n\nPedido para enviar com este PDF:\n${EXTERNAL_AI_PROMPT}\n\n`
    : "";
}

export function gerarOrcamentoTexto(
  selecionados: ComponenteLinha[],
  orcamentoMaximo: number,
  data?: string,
): string {
  const totalSelecionado = calcularTotalLinhas(selecionados);
  const sobrou = orcamentoMaximo - totalSelecionado;
  const passou = totalSelecionado - orcamentoMaximo;
  const dataStr = data
    ? new Date(data).toLocaleString("pt-BR")
    : new Date().toLocaleString("pt-BR");

  let texto = "ORCAMENTO PARA PC - ITENS SELECIONADOS\n";
  texto += `${"=".repeat(50)}\n\n`;
  texto += `Gerado em: ${dataStr}\n\n`;
  texto += `ORCAMENTO MAXIMO: R$ ${fmt2(orcamentoMaximo)}\n`;
  texto += `TOTAL SELECIONADO: R$ ${fmt2(totalSelecionado)}\n`;
  texto += sobrou >= 0 ? `SOBROU: R$ ${fmt2(sobrou)}\n` : `PASSOU: R$ ${fmt2(passou)}\n`;
  texto += `TOTAL DE ITENS: ${selecionados.length}\n\n`;

  if (selecionados.length > 0) {
    texto += "COMPONENTES:\n";
    selecionados.forEach((l, index) => {
      const valor = Number(l.valor) || 0;
      const qtd = Number(l.quantidade) || 1;
      const subtotal = valor * qtd;
      texto += `   [${index + 1}] ${l.categoria || "Sem categoria"} - ${l.modelo || "Sem modelo"}\n`;
      texto += `      Marca: ${l.marca || "—"}\n`;
      texto += `      Compatibilidade: ${l.compatibilidade || "—"}\n`;
      texto += `      Garantia: ${l.garantia || "—"}\n`;
      texto += `      Loja: ${l.loja || "—"}\n`;
      texto += `      Link: ${l.link?.trim() ? l.link : "—"}\n`;
      texto += `      RGB: ${l.rgb || "—"}\n`;
      texto += `      Cor: ${l.cor || "—"}\n`;
      texto += `      Quantidade: ${qtd}\n`;
      texto += `      Valor unitario: R$ ${fmt2(valor)}\n`;
      texto += `      Subtotal: R$ ${fmt2(subtotal)}\n`;
      texto += `      Prioridade: ${l.prioridade || "—"}\n`;
      texto += `      Status: ${l.status || "—"}\n`;
      texto += `      Data Compra: ${l.dataCompra || "—"}\n`;
      texto += `      Compativel: ${l.compativel || "—"}\n`;
      texto += `      Observacoes: ${l.observacoes || "—"}\n\n\n`;
    });
  }

  texto += externalReviewText(selecionados);
  texto += `${"-".repeat(50)}\n`;
  texto += "Orcamento PC v1.0 - Todos os dados sao locais\n";
  return texto;
}

export function gerarHistoricoTexto(selecionados: OrcamentoSalvo[]): string {
  let texto = "HISTORICO DE ORCAMENTOS - ITENS SELECIONADOS\n";
  texto += `${"=".repeat(60)}\n\n`;

  selecionados.forEach((item, index) => {
    const dataStr = item.data
      ? new Date(item.data).toLocaleString("pt-BR")
      : new Date(item.timestamp || Date.now()).toLocaleString("pt-BR");
    const total = item.total || calcularTotalLinhas(item.linhas || []);
    const orcamento = item.orcamentoMaximo || 0;
    const sobrou = orcamento - total;
    const passou = total - orcamento;

    texto += `[${index + 1}] ORCAMENTO - ${dataStr}\n`;
    texto += `   Orcamento Maximo: R$ ${fmt2(orcamento)}\n`;
    texto += `   Total: R$ ${fmt2(total)}\n`;
    texto += `   ${sobrou >= 0 ? "Sobrou" : "Passou"}: R$ ${fmt2(sobrou >= 0 ? sobrou : passou)}\n`;
    texto += `   Total de itens: ${item.linhas?.length || 0}\n\n`;

    if (item.linhas?.length) {
      texto += "   COMPONENTES:\n";
      item.linhas.forEach((l, idx) => {
        const valor = Number(l.valor) || 0;
        const qtd = Number(l.quantidade) || 1;
        texto += `      [${idx + 1}] ${l.categoria || "Sem categoria"} - ${l.modelo || "Sem modelo"}\n`;
        texto += `         Marca: ${l.marca || "—"}\n`;
        texto += `         Compatibilidade: ${l.compatibilidade || "—"}\n`;
        texto += `         Garantia: ${l.garantia || "—"}\n`;
        texto += `         Loja: ${l.loja || "—"}\n`;
        texto += `         Link: ${l.link?.trim() ? l.link : "—"}\n`;
        texto += `         RGB: ${l.rgb || "—"}\n`;
        texto += `         Cor: ${l.cor || "—"}\n`;
        texto += `         Quantidade: ${qtd}\n`;
        texto += `         Valor unitario: R$ ${fmt2(valor)}\n`;
        texto += `         Subtotal: R$ ${fmt2(valor * qtd)}\n`;
        texto += `         Prioridade: ${l.prioridade || "—"}\n`;
        texto += `         Status: ${l.status || "—"}\n`;
        texto += `         Data Compra: ${l.dataCompra || "—"}\n`;
        texto += `         Compativel: ${l.compativel || "—"}\n`;
        texto += `         Observacoes: ${l.observacoes || "—"}\n\n\n`;
      });
    }
    texto += externalReviewText(item.linhas || []);
    texto += `${"-".repeat(60)}\n\n`;
  });

  texto += "Orcamento PC v1.0 - Todos os dados sao locais\n";
  return texto;
}

export function gerarNotaTexto(texto: string): string {
  const dataStr = new Date().toLocaleString("pt-BR");
  const linhas = texto.split("\n").length;
  return [
    "MINHAS NOTAS",
    "=".repeat(50),
    "",
    `Gerado em: ${dataStr}`,
    `Total de linhas: ${linhas}`,
    `Total de caracteres: ${texto.length}`,
    "",
    "-".repeat(50),
    "",
    texto,
    "",
    "-".repeat(50),
    "Orcamento PC v1.0 - Todos os dados sao locais",
    "",
  ].join("\n");
}

export async function copiarTextoClipboard(texto: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(texto);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = texto;
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

export function baixarArquivoTxt(texto: string, filename: string): void {
  const blob = new Blob([texto], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function exportarPDFOrcamento(
  selecionados: ComponenteLinha[],
  orcamentoMaximo: number,
  data?: string,
): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF("p", "pt", "a4");
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 50;
  const maxWidth = pageWidth - margin - 20;
  let y = 50;

  const verificarPagina = (espaco: number) => {
    if (y + espaco > doc.internal.pageSize.getHeight() - 40) {
      doc.addPage();
      y = 40;
    }
  };

  const escreverLinha = (txt: string, x = margin) => {
    const lines = doc.splitTextToSize(txt, maxWidth) as string[];
    lines.forEach((line, i) => {
      verificarPagina(18);
      doc.text(line, i === 0 ? x : x + 20, y);
      y += 12;
    });
  };

  const totalSelecionado = calcularTotalLinhas(selecionados);
  const sobrou = orcamentoMaximo - totalSelecionado;
  const passou = totalSelecionado - orcamentoMaximo;
  const dataStr = data
    ? new Date(data).toLocaleString("pt-BR")
    : new Date().toLocaleString("pt-BR");

  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("ORCAMENTO PARA PC - ITENS SELECIONADOS", pageWidth / 2, y, { align: "center" });
  y += 16;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.line(margin, y, pageWidth - margin, y);
  y += 16;

  escreverLinha(`Gerado em: ${dataStr}`);
  doc.setFont("helvetica", "bold");
  escreverLinha(`ORCAMENTO MAXIMO: R$ ${fmt2(orcamentoMaximo)}`);
  escreverLinha(`TOTAL SELECIONADO: R$ ${fmt2(totalSelecionado)}`);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(sobrou >= 0 ? 0 : 220, sobrou >= 0 ? 128 : 38, sobrou >= 0 ? 0 : 38);
  escreverLinha(sobrou >= 0 ? `SOBROU: R$ ${fmt2(sobrou)}` : `PASSOU: R$ ${fmt2(passou)}`);
  doc.setTextColor(0, 0, 0);
  escreverLinha(`TOTAL DE ITENS: ${selecionados.length}`);
  y += 16;

  doc.setFont("helvetica", "bold");
  escreverLinha("COMPONENTES:");
  doc.setFont("helvetica", "normal");

  selecionados.forEach((l, idx) => {
    const valor = Number(l.valor) || 0;
    const qtd = Number(l.quantidade) || 1;
    verificarPagina(60);
    doc.setFont("helvetica", "bold");
    escreverLinha(
      `   [${idx + 1}] ${l.categoria || "Sem categoria"} - ${l.modelo || "Sem modelo"}`,
    );
    doc.setFont("helvetica", "normal");
    [
      `      Marca: ${l.marca || "—"}`,
      `      Compatibilidade: ${l.compatibilidade || "—"}`,
      `      Garantia: ${l.garantia || "—"}`,
      `      Loja: ${l.loja || "—"}`,
      `      Link: ${l.link?.trim() ? l.link : "—"}`,
      `      RGB: ${l.rgb || "—"}`,
      `      Cor: ${l.cor || "—"}`,
      `      Quantidade: ${qtd}`,
      `      Valor unitario: R$ ${fmt2(valor)}`,
      `      Subtotal: R$ ${fmt2(valor * qtd)}`,
      `      Prioridade: ${l.prioridade || "—"}`,
      `      Status: ${l.status || "—"}`,
      `      Data Compra: ${l.dataCompra || "—"}`,
      `      Compativel: ${l.compativel || "—"}`,
      `      Observacoes: ${l.observacoes || "—"}`,
    ].forEach((c) => escreverLinha(c));
    y += 12;
  });

  const review = externalReviewText(selecionados);
  if (review) {
    y += 8;
    escreverLinha(review);
    y += 12;
  }
  verificarPagina(24);
  doc.line(margin, y, pageWidth - margin, y);
  y += 14;
  doc.setFontSize(9);
  doc.setFont("helvetica", "italic");
  doc.text("Orcamento PC v1.0 - Todos os dados sao locais", pageWidth / 2, y, { align: "center" });
  doc.save("orcamento_pc_itens_selecionados.pdf");
}

export async function exportarPDFHistorico(selecionados: OrcamentoSalvo[]): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF("p", "pt", "a4");
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 50;
  const maxWidth = pageWidth - margin - 20;
  let y = 50;

  const verificarPagina = (espaco: number) => {
    if (y + espaco > doc.internal.pageSize.getHeight() - 40) {
      doc.addPage();
      y = 40;
    }
  };

  const escreverLinha = (txt: string) => {
    const lines = doc.splitTextToSize(txt, maxWidth) as string[];
    lines.forEach((line, i) => {
      verificarPagina(18);
      doc.text(line, i === 0 ? margin : margin + 20, y);
      y += 12;
    });
  };

  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("HISTORICO DE ORCAMENTOS", pageWidth / 2, y, { align: "center" });
  y += 16;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.line(margin, y, pageWidth - margin, y);
  y += 16;

  selecionados.forEach((item, idx) => {
    const dataStr = item.data
      ? new Date(item.data).toLocaleString("pt-BR")
      : new Date(item.timestamp || Date.now()).toLocaleString("pt-BR");
    const total = item.total || calcularTotalLinhas(item.linhas || []);
    const orcamento = item.orcamentoMaximo || 0;
    const sobrou = orcamento - total;
    const passou = total - orcamento;

    verificarPagina(70);
    doc.setFont("helvetica", "bold");
    escreverLinha(`[${idx + 1}] ORCAMENTO - ${dataStr}`);
    escreverLinha(`   Orcamento Maximo: R$ ${fmt2(orcamento)}`);
    escreverLinha(`   Total: R$ ${fmt2(total)}`);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(sobrou >= 0 ? 0 : 220, sobrou >= 0 ? 128 : 38, sobrou >= 0 ? 0 : 38);
    escreverLinha(
      `   ${sobrou >= 0 ? "Sobrou" : "Passou"}: R$ ${fmt2(sobrou >= 0 ? sobrou : passou)}`,
    );
    doc.setTextColor(0, 0, 0);
    escreverLinha(`   Total de itens: ${item.linhas?.length || 0}`);
    y += 10;

    (item.linhas || []).forEach((l, i) => {
      const valor = Number(l.valor) || 0;
      const qtd = Number(l.quantidade) || 1;
      doc.setFont("helvetica", "bold");
      escreverLinha(
        `      [${i + 1}] ${l.categoria || "Sem categoria"} - ${l.modelo || "Sem modelo"}`,
      );
      doc.setFont("helvetica", "normal");
      escreverLinha(
        `         Marca: ${l.marca || "—"} | Loja: ${l.loja || "—"} | Qtd: ${qtd} | Subtotal: R$ ${fmt2(valor * qtd)}`,
      );
      escreverLinha(
        `         Compatibilidade: ${l.compatibilidade || "—"} | Compativel: ${l.compativel || "—"}`,
      );
      escreverLinha(`         Observacoes: ${l.observacoes || "—"}`);
    });

    const review = externalReviewText(item.linhas || []);
    if (review) escreverLinha(review);

    y += 8;
    verificarPagina(20);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;
  });

  doc.setFontSize(9);
  doc.setFont("helvetica", "italic");
  doc.text(
    "Orcamento PC v1.0 - Todos os dados sao locais",
    pageWidth / 2,
    doc.internal.pageSize.getHeight() - 20,
    { align: "center" },
  );
  doc.save("historico_orcamentos.pdf");
}

export async function exportarPDFNota(texto: string): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF("p", "pt", "a4");
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 50;
  const maxWidth = pageWidth - margin - 20;
  let y = 50;
  const dataStr = new Date().toLocaleString("pt-BR");
  const linhasCount = texto.split("\n").length;

  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("MINHAS NOTAS", pageWidth / 2, y, { align: "center" });
  y += 16;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.line(margin, y, pageWidth - margin, y);
  y += 16;
  doc.text(`Gerado em: ${dataStr}`, margin, y);
  y += 14;
  doc.text(`Total de linhas: ${linhasCount}`, margin, y);
  y += 14;
  doc.text(`Total de caracteres: ${texto.length}`, margin, y);
  y += 16;
  doc.line(margin, y, pageWidth - margin, y);
  y += 16;

  const lines = doc.splitTextToSize(texto, maxWidth) as string[];
  lines.forEach((line) => {
    if (y + 20 > doc.internal.pageSize.getHeight() - 40) {
      doc.addPage();
      y = 40;
    }
    doc.text(line, margin, y);
    y += 14;
  });

  y += 10;
  doc.line(margin, y, pageWidth - margin, y);
  y += 14;
  doc.setFontSize(9);
  doc.setFont("helvetica", "italic");
  doc.text("Orcamento PC v1.0 - Todos os dados sao locais", pageWidth / 2, y, { align: "center" });
  doc.save("minhas_notas.pdf");
}
