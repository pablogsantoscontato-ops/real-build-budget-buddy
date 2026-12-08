import { describe, expect, it } from "vitest";
import { CHAT_KEY, clearChat, readChat, saveChat } from "@/lib/chat-storage";
import { filterHelp } from "@/lib/support-content";
import { localSupportReply } from "@/lib/local-support";
describe("Ajuda e conversa local", () => {
  it("responde sobre PDF sem chamar serviços externos", () => {
    expect(localSupportReply("Como exportar meu PDF?", "Tudo")).toContain("Exportar PDF");
    expect(localSupportReply("Como escolher memória DDR5?", "Tudo")).toContain(
      "DDR4 e DDR5 não são intercambiáveis",
    );
  });
  it("explica honestamente perguntas fora da biblioteca local", () => {
    expect(localSupportReply("Qual a capital da Austrália?", "Tudo")).toContain(
      "Ainda não tenho uma resposta cadastrada",
    );
  });
  it("filtra perguntas por texto e assunto", () => {
    const result = filterHelp("PDF", "Exportação");
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((q) => q.topic === "Exportação")).toBe(true);
    expect(filterHelp("PDF", "Montagem")).toHaveLength(0);
  });
  it("restaura uma conversa neste navegador", () => {
    saveChat(localStorage, [
      { id: "user-1", role: "user", parts: [{ type: "text", text: "Como gerar PDF?" }] },
    ]);
    expect(readChat(localStorage)[0]?.parts).toEqual([{ type: "text", text: "Como gerar PDF?" }]);
  });
  it("limpar remove toda a conversa sem apagar orçamentos", () => {
    localStorage.setItem("orcamento_pc_historico", "existing");
    localStorage.setItem(CHAT_KEY, "[]");
    clearChat(localStorage);
    expect(localStorage.getItem(CHAT_KEY)).toBeNull();
    expect(localStorage.getItem("orcamento_pc_historico")).toBe("existing");
  });
});
