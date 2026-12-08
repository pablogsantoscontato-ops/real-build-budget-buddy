import type { UIMessage } from "ai";
export const CHAT_KEY = "orcamento_pc_support_chat";
export function readChat(storage: Pick<Storage, "getItem">): UIMessage[] {
  try {
    const raw: unknown = JSON.parse(storage.getItem(CHAT_KEY) ?? "[]");
    if (!Array.isArray(raw)) return [];
    return raw.flatMap((m: unknown): UIMessage[] => {
      if (
        !m ||
        typeof m !== "object" ||
        !("id" in m) ||
        typeof m.id !== "string" ||
        !("role" in m) ||
        (m.role !== "user" && m.role !== "assistant") ||
        !("parts" in m) ||
        !Array.isArray(m.parts)
      )
        return [];
      const text = m.parts
        .flatMap((p: unknown): string[] =>
          p &&
          typeof p === "object" &&
          "type" in p &&
          p.type === "text" &&
          "text" in p &&
          typeof p.text === "string"
            ? [p.text]
            : [],
        )
        .join("\n");
      return text ? [{ id: m.id, role: m.role, parts: [{ type: "text", text }] }] : [];
    });
  } catch {
    return [];
  }
}
export function saveChat(storage: Pick<Storage, "setItem">, messages: UIMessage[]) {
  storage.setItem(CHAT_KEY, JSON.stringify(messages));
}
export function clearChat(storage: Pick<Storage, "removeItem">) {
  storage.removeItem(CHAT_KEY);
}
export function messageText(message: UIMessage) {
  return message.parts.map((part) => (part.type === "text" ? part.text : "")).join("\n");
}
