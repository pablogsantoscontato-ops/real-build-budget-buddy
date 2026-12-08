import { HELP_QUESTIONS } from "./support-content";
export function normalizeText(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
export function findSupportArticle(text: string, topic = "Tudo") {
  const query = normalizeText(text);
  const words = new Set(query.split(" "));
  const ranked = HELP_QUESTIONS.map((article) => ({
    article,
    score: article.keywords.reduce((sum, keyword) => {
      const normalized = normalizeText(keyword);
      return (
        sum +
        (normalized.includes(" ")
          ? ` ${query} `.includes(` ${normalized} `)
            ? 5
            : 0
          : words.has(normalized)
            ? [
                "escolher",
                "pecas",
                "componentes",
                "montagem",
                "montar",
                "gamer",
                "trabalho",
                "orcamento",
                "ajuda",
                "funciona",
              ].includes(normalized)
              ? 1
              : 2
            : 0)
      );
    }, 0),
  }))
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || Number(b.article.topic === topic) - Number(a.article.topic === topic),
    );
  return ranked[0]?.article;
}
type Turn = { role: string; content: string };
export function resolveSupportQuery(text: string, history: Turn[] = []): string {
  let query = normalizeText(text);
  if (
    !findSupportArticle(query) &&
    /^(e |como |onde |isso|ele|ela|pode)/.test(query) &&
    query.split(" ").length < 6
  ) {
    const previous = history.filter((m) => m.role === "user").at(-1);
    if (previous) query += " " + normalizeText(previous.content);
  }
  return query;
}
export function localSupportReply(text: string, topic: string, history: Turn[] = []): string {
  const query = resolveSupportQuery(text, history);
  if (/\b(oi|ola|bom dia|boa tarde|boa noite)\b/.test(query) && query.split(" ").length < 6)
    return "Olá! Sou **Atlas**, assistente do PC Orçamento. Posso ajudar com PDF, revisão por IA externa, orçamento, histórico, notas, privacidade, processador, placa de vídeo, memória, fonte e cuidados com seu computador. Qual é sua dúvida?";
  if (/\b(obrigado|obrigada|valeu)\b/.test(query))
    return "Por nada! Se surgir outra dúvida sobre seu orçamento ou montagem, estou por aqui.";
  if (/\b(criador|creditos|quem fez|quem criou|feito por)\b/.test(query))
    return "O site foi feito por **Pablo Santos · Lovable + Claude**. Sou Atlas, um assistente local com respostas cadastradas no próprio site — sem API ou cobrança por pergunta.";
  if (/\b(limpar|apagar|excluir)\b/.test(query) && /\b(chat|conversa|mensagens)\b/.test(query))
    return "Para apagar a conversa, clique no ícone de **lixeira** no topo deste chat e confirme. Isso limpa apenas as mensagens deste navegador, sem apagar seus orçamentos ou notas.";
  const article = findSupportArticle(query, topic);
  if (article) return `**${article.q}**\n\n${article.a}`;
  if (topic !== "Tudo") {
    const article = HELP_QUESTIONS.find((q) => q.topic === topic);
    if (article)
      return `Sobre **${topic}**:\n\n${article.a}\n\nSe essa não for sua dúvida, diga qual etapa você quer entender.`;
  }
  return "Ainda não tenho uma resposta cadastrada para essa pergunta. Sou um **assistente local**, não uma IA de conhecimento ilimitado. Posso explicar **orçamentos, PDF e revisão por IA externa, histórico, notas, privacidade, processador, placa-mãe, placa de vídeo, fonte, memória, armazenamento, gabinete, monitor e cuidados com o computador**. Qual desses assuntos você quer explorar?";
}
