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
const intents = [
  {
    index: 1,
    keywords: [
      "pdf",
      "exportar",
      "exportacao",
      "baixar",
      "txt",
      "gerar texto",
      "gerar orcamento",
      "copiar",
    ],
  },
  { index: 3, keywords: ["recuperar", "restaurar", "historico", "antigo", "proposta antiga"] },
  {
    index: 4,
    keywords: [
      "dados",
      "salvos",
      "salvar",
      "privacidade",
      "seguro",
      "navegador",
      "armazenado",
      "conversa",
      "sincronizar",
    ],
  },
  {
    index: 5,
    keywords: [
      "compativel",
      "compatibilidade",
      "socket",
      "chipset",
      "analisar com ia",
      "automaticamente",
    ],
  },
  {
    index: 6,
    keywords: ["limite", "maximo", "teto", "saldo", "excedente", "total", "quantidade", "preco"],
  },
  { index: 7, keywords: ["nota", "notas", "anotacao", "anotacoes", "caracteres"] },
  {
    index: 2,
    keywords: [
      "erro",
      "obrigatorio",
      "nao consigo",
      "nao funciona",
      "confirmar",
      "invalido",
      "selecionar",
      "marcar",
      "desmarcar",
    ],
  },
  {
    index: 8,
    keywords: ["escolher", "pecas", "componentes", "montagem", "montar", "gamer", "trabalho"],
  },
  {
    index: 0,
    keywords: ["comecar", "inicio", "adicionar", "linha", "orcamento", "funciona", "ajuda"],
  },
];
type Turn = { role: string; content: string };
export function localSupportReply(text: string, topic: string, history: Turn[] = []): string {
  let query = normalizeText(text);
  if (/^(e |como |onde |isso|ele|ela|pode)/.test(query) && query.split(" ").length < 6) {
    const previous = history.filter((m) => m.role === "user").at(-1);
    if (previous) query += " " + normalizeText(previous.content);
  }
  if (/\b(oi|ola|bom dia|boa tarde|boa noite)\b/.test(query) && query.split(" ").length < 6)
    return "Olá! Sou **Atlas**, assistente do PC Orçamento. Posso ajudar com componentes, PDF, histórico, notas e dicas de montagem. Qual é sua dúvida?";
  if (/\b(obrigado|obrigada|valeu)\b/.test(query))
    return "Por nada! Se surgir outra dúvida sobre seu orçamento ou montagem, estou por aqui.";
  if (/\b(quem|criador|creditos)\b/.test(query))
    return "O site foi feito por **Pablo Santos · Lovable + Claude**. Sou Atlas, um assistente local com respostas cadastradas no próprio site — sem API ou cobrança por pergunta.";
  if (/\b(limpar|apagar|excluir)\b/.test(query) && /\b(chat|conversa|mensagens)\b/.test(query))
    return "Para apagar a conversa, clique no ícone de **lixeira** no topo deste chat e confirme. Isso limpa apenas as mensagens deste navegador, sem apagar seus orçamentos ou notas.";
  if (/\b(fonte|psu)\b/.test(query))
    return "**Escolha a fonte pelo conjunto.** Confira o consumo indicado pelos fabricantes da CPU e GPU, reserve margem de potência e verifique conectores e proteções. A certificação de eficiência sozinha não garante qualidade. Sem os modelos exatos, não posso confirmar a potência adequada.";
  if (/\b(ram|ddr4|ddr5|memoria)\b/.test(query))
    return "**A memória precisa combinar com a placa-mãe e o processador.** DDR4 e DDR5 não são intercambiáveis. Confira tipo, capacidade máxima, frequência suportada e a lista de módulos testados pelo fabricante antes da compra.";
  if (/\b(ssd|hdd|armazenamento|nvme)\b/.test(query))
    return "**SSD oferece mais agilidade que HDD** para sistema e programas. Confira se sua placa-mãe aceita o formato e a interface escolhidos: SATA ou NVMe, por exemplo. Um conector M.2 não garante suporte a todas as interfaces; consulte o manual.";
  if (/\b(temperatura|resfriamento|cooler)\b/.test(query))
    return "Confira o suporte do cooler ao socket, a altura disponível no gabinete e as recomendações térmicas do processador. Um fluxo de ar com entrada e saída desobstruídas ajuda. Desligue o computador antes de mexer nas peças.";
  const words = new Set(query.split(" "));
  const ranked = intents
    .map((intent) => ({
      ...intent,
      score: intent.keywords.reduce(
        (sum, keyword) =>
          sum +
          (keyword.includes(" ") ? (query.includes(keyword) ? 3 : 0) : words.has(keyword) ? 2 : 0),
        0,
      ),
    }))
    .sort((a, b) => b.score - a.score);
  const match = ranked[0];
  if (match && match.score > 0) {
    const article = HELP_QUESTIONS[match.index];
    if (article) return `**${article.q}**\n\n${article.a}`;
  }
  if (topic !== "Tudo") {
    const article = HELP_QUESTIONS.find((q) => q.topic === topic);
    if (article)
      return `Sobre **${topic}**:\n\n${article.a}\n\nSe essa não for sua dúvida, diga qual etapa você quer entender.`;
  }
  return "Ainda não tenho uma resposta cadastrada para essa pergunta. Sou um **assistente local**, não uma IA de conhecimento ilimitado. Posso explicar **orçamentos, PDF, histórico, notas, privacidade, compatibilidade, fonte, memória e armazenamento**. Qual desses assuntos você quer explorar?";
}
