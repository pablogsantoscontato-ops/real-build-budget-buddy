import { Button } from "@/components/ui/button";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckSquare,
  Clock,
  Eye,
  FileDown,
  FileText,
  History,
  Inbox,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Square,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { AppShell, PageBanner, useApp } from "@/components/AppShell";
import { ExportPreview } from "@/components/ExportPreview";
import { exportarPDFHistorico, gerarHistoricoTexto } from "@/lib/export-utils";
import {
  calcularTotalLinhas,
  fmt2,
  loadHistorico,
  saveHistorico,
  saveLinhas,
  saveOrcamentoAtual,
  type OrcamentoSalvo,
} from "@/lib/orcamento";

export const Route = createFileRoute("/historico")({
  head: () => ({
    meta: [
      { title: "Orçamento PC · Histórico" },
      {
        name: "description",
        content: "Visualize, recupere e exporte todos os orçamentos de PC salvos localmente.",
      },
      { property: "og:title", content: "Orçamento PC · Histórico" },
      {
        property: "og:description",
        content: "Visualize, recupere e exporte todos os orçamentos de PC salvos localmente.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HistoricoPage,
});

function HistoricoPage() {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [historico, setHistorico] = useState<OrcamentoSalvo[]>([]);
  const [modalItem, setModalItem] = useState<OrcamentoSalvo | null>(null);
  const [textoExportado, setTextoExportado] = useState<string | null>(null);

  useEffect(() => {
    setHistorico(loadHistorico());
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const selecionadosCount = historico.filter((h) => h.selecionado).length;
  const allSelected = historico.length > 0 && historico.every((h) => h.selecionado);

  const atualizar = (next: OrcamentoSalvo[]) => {
    setHistorico(next);
    saveHistorico(next);
  };

  const alternarTodos = () => {
    if (historico.length === 0) {
      showToast("⚠️", "Nenhum orçamento para marcar!");
      return;
    }
    const next = !allSelected;
    atualizar(historico.map((h) => ({ ...h, selecionado: next })));
    showToast(next ? "☑️" : "⬜", next ? "Todos marcados!" : "Todos desmarcados!");
  };

  const recuperarOrcamento = (item: OrcamentoSalvo) => {
    if (!item.linhas?.length) {
      showToast("⚠️", "Este orçamento não possui componentes para recuperar!");
      return;
    }
    const dataStr = new Date(item.data || item.timestamp || Date.now()).toLocaleString("pt-BR");
    if (
      !window.confirm(
        `Deseja recuperar o orçamento de ${dataStr} com ${item.linhas.length} componentes?\n\nIsso substituirá os dados atuais no início.`,
      )
    ) {
      return;
    }
    const linhasLimpas = item.linhas.map((l) => ({ ...l, selecionado: false }));
    saveOrcamentoAtual({
      linhas: linhasLimpas,
      orcamentoMaximo: item.orcamentoMaximo || 0,
      total: item.total || calcularTotalLinhas(linhasLimpas),
      data: new Date().toISOString(),
    });
    saveLinhas(linhasLimpas);
    showToast("✅", "Orçamento recuperado! Redirecionando para o Início...");
    setTimeout(() => void navigate({ to: "/" }), 600);
  };

  const recuperarSelecionado = () => {
    const sel = historico.filter((h) => h.selecionado);
    if (sel.length === 0) {
      showToast("⚠️", "Selecione um orçamento para recuperar!");
      return;
    }
    if (sel.length > 1) {
      showToast("⚠️", "Selecione apenas um orçamento por vez!");
      return;
    }
    if (sel[0]) recuperarOrcamento(sel[0]);
  };

  const excluirOrcamento = (id?: number) => {
    if (!window.confirm("Excluir este orçamento do histórico?")) return;
    atualizar(historico.filter((h) => h.id !== id));
    showToast("🗑️", "Orçamento excluído!");
  };

  const excluirSelecionados = () => {
    if (selecionadosCount === 0) {
      showToast("⚠️", "Nenhum orçamento selecionado!");
      return;
    }
    if (!window.confirm(`Excluir ${selecionadosCount} orçamento(s) selecionado(s)?`)) return;
    atualizar(historico.filter((h) => !h.selecionado));
    showToast("🗑️", `${selecionadosCount} orçamento(s) excluído(s)!`);
  };

  const limparHistorico = () => {
    if (historico.length === 0) {
      showToast("⚠️", "Histórico já está vazio!");
      return;
    }
    if (!window.confirm("Limpar TODO o histórico? Esta ação não pode ser desfeita!")) return;
    atualizar([]);
    setTextoExportado(null);
    showToast("🧹", "Histórico limpo!");
  };

  const obterSelecionadosConfirmados = (): OrcamentoSalvo[] | null => {
    const sel = historico.filter((h) => h.selecionado);
    const naoSel = historico.filter((h) => !h.selecionado);
    if (sel.length === 0) {
      showToast("⚠️", "Selecione pelo menos um orçamento para exportar!");
      return null;
    }
    if (
      naoSel.length > 0 &&
      !window.confirm(
        `Ainda existem ${naoSel.length} orçamento(s) não selecionados. Prosseguir apenas com os ${sel.length} selecionado(s)?`,
      )
    ) {
      return null;
    }
    return sel;
  };

  const handleGerarTexto = () => {
    const sel = obterSelecionadosConfirmados();
    if (!sel) return;
    setTextoExportado(gerarHistoricoTexto(sel));
    showToast("📝", `Texto gerado com ${sel.length} orçamento(s)!`);
  };

  const handleExportarPDF = async () => {
    const sel = obterSelecionadosConfirmados();
    if (!sel) return;
    showToast("⏳", `Gerando PDF com ${sel.length} orçamento(s)...`);
    try {
      await exportarPDFHistorico(sel);
      showToast("✅", `PDF exportado com ${sel.length} orçamento(s)!`);
    } catch {
      showToast("❌", "Erro ao gerar PDF.");
    }
  };

  return (
    <AppShell>
      <PageBanner
        eyebrow="Registro de Propostas"
        title="Histórico de Orçamentos"
        description="Consulte versões anteriores, compare custos e restaure qualquer configuração diretamente para o editor."
        badges={[
          { icon: <Clock className="h-3.5 w-3.5" />, label: "Registro automático" },
          { icon: <RefreshCw className="h-3.5 w-3.5" />, label: "Recuperação imediata" },
          { icon: <ShieldCheck className="h-3.5 w-3.5" />, label: "Dados locais" },
        ]}
      />

      <section className="pc-card">
        <div className="pc-card-header">
          <h2>
            <History className="h-5 w-5 text-[var(--accent-brand)]" />
            Orçamentos Salvos
          </h2>
          <div>
            <span className="pc-badge">
              {historico.length} orçamento{historico.length === 1 ? "" : "s"}
            </span>
            <span className="badge-selecionados">{selecionadosCount} selecionados</span>
          </div>
        </div>

        <div className="barra-acoes">
          <div className="btn-group">
            <Button
              variant="ghost"
              type="button"
              className={`btn-toggle ${allSelected ? "marcado" : ""}`}
              onClick={alternarTodos}
            >
              {allSelected ? <Square className="h-4 w-4" /> : <CheckSquare className="h-4 w-4" />}
              <span>{allSelected ? "Desmarcar Todos" : "Marcar Todos"}</span>
            </Button>
            <Button
              variant="ghost"
              type="button"
              className="pc-btn pc-btn-danger"
              onClick={excluirSelecionados}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Excluir Selecionados
            </Button>
            <Button
              variant="ghost"
              type="button"
              className="pc-btn pc-btn-warning"
              onClick={limparHistorico}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Limpar Tudo
            </Button>
          </div>
          <div className="btn-group">
            <Button
              variant="ghost"
              type="button"
              className="pc-btn pc-btn-document"
              onClick={handleExportarPDF}
            >
              <FileDown className="h-3.5 w-3.5" />
              Exportar PDF
            </Button>
            <Button
              variant="ghost"
              type="button"
              className="pc-btn pc-btn-text"
              onClick={handleGerarTexto}
            >
              <FileText className="h-3.5 w-3.5" />
              Gerar Texto
            </Button>
            <Button
              variant="ghost"
              type="button"
              className="pc-btn pc-btn-recuperar"
              onClick={recuperarSelecionado}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Recuperar
            </Button>
          </div>
        </div>

        {historico.length === 0 ? (
          <div className="empty-state">
            <Inbox className="mx-auto mb-3 h-12 w-12 text-muted-foreground" />
            <h3>Nenhum orçamento salvo</h3>
            <p>Volte ao início e crie seu primeiro orçamento.</p>
            <div className="mt-5">
              <Button
                variant="ghost"
                type="button"
                className="pc-btn pc-btn-primary"
                onClick={() => void navigate({ to: "/" })}
              >
                <ArrowLeft className="h-4 w-4" />
                Ir para o Início
              </Button>
            </div>
          </div>
        ) : textoExportado ? (
          <ExportPreview
            texto={textoExportado}
            filename="historico_orcamentos.txt"
            onClose={() => setTextoExportado(null)}
          />
        ) : (
          <div className="table-wrapper table-wrapper--cards">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>
                    <input
                      type="checkbox"
                      className="pc-checkbox"
                      checked={allSelected}
                      onChange={alternarTodos}
                      aria-label="Selecionar todos"
                    />
                  </th>
                  <th>Data</th>
                  <th>Componentes</th>
                  <th>Total</th>
                  <th>Orçamento Máx</th>
                  <th>Situação</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {historico.map((item, idx) => {
                  const total = item.total || calcularTotalLinhas(item.linhas || []);
                  const orcamento = item.orcamentoMaximo || 0;
                  const dentro = orcamento - total >= 0;
                  const dataStr = new Date(
                    item.data || item.timestamp || Date.now(),
                  ).toLocaleString("pt-BR");
                  return (
                    <tr key={item.id ?? idx} className={item.selecionado ? "selecionado" : ""}>
                      <td
                        data-label="Item"
                        className="text-center font-semibold text-muted-foreground"
                      >
                        {idx + 1}
                      </td>
                      <td className="text-center">
                        <input
                          type="checkbox"
                          className="pc-checkbox"
                          checked={Boolean(item.selecionado)}
                          onChange={() =>
                            atualizar(
                              historico.map((h) =>
                                h.id === item.id ? { ...h, selecionado: !h.selecionado } : h,
                              ),
                            )
                          }
                        />
                      </td>
                      <td data-label="Data">{dataStr}</td>
                      <td data-label="Componentes">{item.linhas?.length || 0} itens</td>
                      <td data-label="Total">R$ {fmt2(total)}</td>
                      <td data-label="Orçamento Máx">R$ {fmt2(orcamento)}</td>
                      <td
                        data-label="Situação"
                        className={
                          dentro
                            ? "font-semibold text-[var(--green)]"
                            : "font-semibold text-[var(--danger)]"
                        }
                      >
                        {dentro ? "Dentro do teto" : "Excedeu"}
                      </td>
                      <td data-label="Ações" data-full="true">
                        <div className="row-actions">
                          <Button
                            variant="ghost"
                            type="button"
                            className="pc-btn pc-btn-primary pc-btn-sm"
                            onClick={() => setModalItem(item)}
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Ver
                          </Button>
                          <Button
                            variant="ghost"
                            type="button"
                            className="pc-btn pc-btn-recuperar pc-btn-sm"
                            onClick={() => recuperarOrcamento(item)}
                          >
                            <RefreshCw className="h-3.5 w-3.5" />
                            Recuperar
                          </Button>
                          <Button
                            variant="ghost"
                            type="button"
                            className="pc-btn pc-btn-danger pc-btn-sm"
                            onClick={() => excluirOrcamento(item.id)}
                            aria-label="Excluir orçamento"
                          >
                            <X className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {modalItem && (
        <div
          className="modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalItem(null);
          }}
        >
          <div
            className="modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-titulo"
          >
            <div className="modal-header">
              <h2 id="modal-titulo">
                Orçamento —{" "}
                {new Date(modalItem.data || modalItem.timestamp || Date.now()).toLocaleString(
                  "pt-BR",
                )}
              </h2>
              <Button
                variant="ghost"
                type="button"
                className="modal-close"
                onClick={() => setModalItem(null)}
                aria-label="Fechar modal"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="modal-body">
              {(() => {
                const total = modalItem.total || calcularTotalLinhas(modalItem.linhas || []);
                const orc = modalItem.orcamentoMaximo || 0;
                const diff = orc - total;
                return (
                  <>
                    <div className="mb-4 rounded-xl border border-border bg-secondary p-4">
                      <p>
                        <strong>Orçamento Máximo:</strong> R$ {fmt2(orc)}
                      </p>
                      <p>
                        <strong>Total:</strong> R$ {fmt2(total)}
                      </p>
                      <p className={diff >= 0 ? "text-[var(--success)]" : "text-[var(--danger)]"}>
                        <strong>{diff >= 0 ? "Saldo disponível" : "Excedente"}:</strong> R${" "}
                        {fmt2(Math.abs(diff))}
                      </p>
                      <p>
                        <strong>Total de itens:</strong> {modalItem.linhas?.length || 0}
                      </p>
                    </div>
                    <h3 className="mb-3 font-bold">Componentes</h3>
                    {(modalItem.linhas || []).map((l, i) => {
                      const valor = Number(l.valor) || 0;
                      const qtd = Number(l.quantidade) || 1;
                      return (
                        <div key={l.id ?? i} className="item">
                          <div className="titulo-item">
                            <span className="num-destaque">[{i + 1}]</span>{" "}
                            {l.categoria || "Sem categoria"} - {l.modelo || "Sem modelo"}
                          </div>
                          <div className="detalhe">
                            <span className="label">Marca</span>
                            <span className="valor">{l.marca || "—"}</span>
                          </div>
                          <div className="detalhe">
                            <span className="label">Compatibilidade</span>
                            <span className="valor">{l.compatibilidade || "—"}</span>
                          </div>
                          <div className="detalhe">
                            <span className="label">Loja</span>
                            <span className="valor">{l.loja || "—"}</span>
                          </div>
                          <div className="detalhe">
                            <span className="label">Quantidade</span>
                            <span className="valor">{qtd}</span>
                          </div>
                          <div className="detalhe">
                            <span className="label">Valor unitário</span>
                            <span className="valor">R$ {fmt2(valor)}</span>
                          </div>
                          <div className="detalhe">
                            <span className="label">Subtotal</span>
                            <span className="valor">R$ {fmt2(valor * qtd)}</span>
                          </div>
                          <div className="detalhe">
                            <span className="label">Compatível</span>
                            <span className="valor">{l.compativel || "—"}</span>
                          </div>
                        </div>
                      );
                    })}
                    <div className="total-modal">
                      <span>Total Geral</span>
                      <span>R$ {fmt2(total)}</span>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
