export const HELP_TOPICS = [
  "Tudo",
  "Orçamentos",
  "Exportação",
  "Histórico",
  "Montagem",
  "Privacidade",
] as const;
export const HELP_QUESTIONS = [
  {
    topic: "Orçamentos",
    q: "Como começo meu orçamento?",
    a: "No Início, clique em Adicionar Linha. Preencha categoria, marca, modelo, compatibilidade, loja e quantidade. Informe o valor unitário, selecione os componentes e use Confirmar e enviar para Detalhes. O total considera valor × quantidade.",
  },
  {
    topic: "Exportação",
    q: "Como baixar um PDF ou gerar um texto?",
    a: "Confirme os componentes no Início. Em Detalhes, marque os itens e clique em Exportar PDF ou Gerar Orçamento. O texto pode ser copiado ou baixado como TXT. No Histórico você também pode exportar propostas selecionadas; em Notas, exportar suas anotações.",
  },
  {
    topic: "Orçamentos",
    q: "Por que não consigo confirmar os itens?",
    a: "Marque pelo menos um componente e confira os campos obrigatórios: categoria, marca, modelo, compatibilidade, loja e quantidade. Campos inválidos serão sinalizados. Confira também os valores antes de confirmar.",
  },
  {
    topic: "Histórico",
    q: "Como recuperar uma proposta antiga?",
    a: "Abra Histórico, escolha um orçamento e clique em Recuperar. Confirme a substituição dos componentes atuais. A recuperação aceita apenas uma proposta por vez; os componentes retornam desmarcados ao Início.",
  },
  {
    topic: "Privacidade",
    q: "Onde ficam meus orçamentos e minhas conversas?",
    a: "Orçamentos, histórico, notas e esta conversa ficam neste navegador. Não são sincronizados entre aparelhos. Limpar os dados do navegador pode apagá-los; exporte arquivos para manter uma cópia. O assistente consulta respostas cadastradas no próprio código, sem enviar suas perguntas a serviços externos.",
  },
  {
    topic: "Montagem",
    q: "O site verifica automaticamente a compatibilidade?",
    a: "Não. O campo Compatível? registra sua avaliação, e Analisar com IA é uma sinalização, não uma análise automática. Confira socket, chipset, tipo de memória, dimensões do gabinete e potência da fonte nas especificações dos fabricantes.",
  },
  {
    topic: "Orçamentos",
    q: "Como acompanhar o limite de investimento?",
    a: "Preencha Orçamento Máximo no Início. O resumo mostra total, saldo, excedente e uso do orçamento em tempo real. Cada peça aceita até R$ 99.999,99, o orçamento até R$ 999.999,99 e a quantidade até 99.",
  },
  {
    topic: "Orçamentos",
    q: "Como usar as notas?",
    a: "A página Notas salva automaticamente seu texto neste navegador. Você pode copiar, gerar TXT ou exportar PDF. O limite é de 2.000 caracteres.",
  },
  {
    topic: "Montagem",
    q: "Por onde começar a escolher as peças?",
    a: "Defina o uso do computador e o orçamento antes das peças. Escolha processador e placa-mãe compatíveis, depois memória, armazenamento, placa de vídeo, fonte e gabinete. Reserve parte do valor para frete e periféricos.",
  },
];
export function filterHelp(query: string, topic: string) {
  const normalize = (value: string) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  return HELP_QUESTIONS.filter(
    (item) =>
      (topic === "Tudo" || item.topic === topic) &&
      words.every((word) => normalize(`${item.q} ${item.a} ${item.topic}`).includes(word)),
  );
}
