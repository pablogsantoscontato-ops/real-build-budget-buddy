export const EXTERNAL_AI_PROMPT =
  "Analise a configuração completa deste PDF, especialmente os itens marcados como ‘Analisar com IA’. Confira socket, chipset e versão de BIOS, tipo e capacidade de RAM, interfaces de armazenamento, dimensões de placa de vídeo e cooler, formato da placa-mãe e gabinete, potência e conectores da fonte. Avalie também o equilíbrio das peças para o uso pretendido e o orçamento. Consulte especificações oficiais, liste incompatibilidades, dados faltantes e possíveis ajustes. Não presuma informações que não estejam no PDF e diferencie o que foi confirmado do que ainda precisa ser verificado antes da compra.";
export const EXTERNAL_AI_GUIDANCE =
  "‘Analisar com IA’ apenas marca o componente no PDF para revisão em uma inteligência artificial fora deste site. Exporte o PDF, anexe-o à IA que você escolher e envie o pedido de revisão abaixo. O site e o Atlas não analisam o arquivo nem aprovam a compra. Só prossiga após esclarecer incompatibilidades e dados faltantes e conferir as especificações oficiais: a resposta de uma IA pode conter erros. Ao anexar o PDF fora do site, seus dados passam a ser tratados pelo serviço escolhido; revise o arquivo antes de enviá-lo.";

export const HELP_TOPICS = [
  "Tudo",
  "Orçamentos",
  "Exportação",
  "Histórico",
  "Montagem",
  "Privacidade",
  "Hardware",
  "Uso e cuidados",
] as const;
export const HELP_QUESTIONS = [
  {
    keywords: ["comecar", "inicio", "adicionar", "linha", "orcamento", "funciona", "ajuda"],
    topic: "Orçamentos",
    q: "Como começo meu orçamento?",
    a: "No Início, clique em Adicionar Linha. Preencha categoria, marca, modelo, compatibilidade, loja e quantidade. Informe o valor unitário, selecione os componentes e use Confirmar e enviar para Detalhes. O total considera valor × quantidade.",
  },
  {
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
    topic: "Exportação",
    q: "Como baixar um PDF ou gerar um texto?",
    a: "Confirme os componentes no Início. Em Detalhes, marque os itens e clique em Exportar PDF ou Gerar Orçamento. O texto pode ser copiado ou baixado como TXT. No Histórico você também pode exportar propostas selecionadas; em Notas, exportar suas anotações.",
  },
  {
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
    topic: "Orçamentos",
    q: "Por que não consigo confirmar os itens?",
    a: "Marque pelo menos um componente e confira os campos obrigatórios: categoria, marca, modelo, compatibilidade, loja e quantidade. Campos inválidos serão sinalizados. Confira também os valores antes de confirmar.",
  },
  {
    keywords: ["recuperar", "restaurar", "historico", "antigo", "proposta antiga"],
    topic: "Histórico",
    q: "Como recuperar uma proposta antiga?",
    a: "Abra Histórico, escolha um orçamento e clique em Recuperar. Confirme a substituição dos componentes atuais. A recuperação aceita apenas uma proposta por vez; os componentes retornam desmarcados ao Início.",
  },
  {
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
    topic: "Privacidade",
    q: "Onde ficam meus orçamentos e minhas conversas?",
    a: "Orçamentos, histórico, notas e esta conversa ficam neste navegador. Não são sincronizados entre aparelhos. Limpar os dados do navegador pode apagá-los; exporte arquivos para manter uma cópia. O assistente consulta respostas cadastradas no próprio código, sem enviar suas perguntas a serviços externos.",
  },
  {
    keywords: [
      "compativel",
      "compatibilidade",
      "socket",
      "chipset",
      "analisar com ia",
      "automaticamente",
      "inteligencia artificial",
      "posso comprar",
      "ia externa",
      "pedido para ia",
      "revisao",
      "antes de comprar",
    ],
    topic: "Montagem",
    q: "Como usar Analisar com IA no PDF antes de comprar?",
    a: `${EXTERNAL_AI_GUIDANCE} Pedido para enviar junto ao PDF: ${EXTERNAL_AI_PROMPT}`,
  },
  {
    keywords: ["limite", "maximo", "teto", "saldo", "excedente", "total", "quantidade", "preco"],
    topic: "Orçamentos",
    q: "Como acompanhar o limite de investimento?",
    a: "Preencha Orçamento Máximo no Início. O resumo mostra total, saldo, excedente e uso do orçamento em tempo real. Cada peça aceita até R$ 99.999,99, o orçamento até R$ 999.999,99 e a quantidade até 99.",
  },
  {
    keywords: ["nota", "notas", "anotacao", "anotacoes", "caracteres"],
    topic: "Orçamentos",
    q: "Como usar as notas?",
    a: "A página Notas salva automaticamente seu texto neste navegador. Você pode copiar, gerar TXT ou exportar PDF. O limite é de 2.000 caracteres.",
  },
  {
    keywords: ["escolher", "pecas", "componentes", "montagem", "montar", "gamer", "trabalho"],
    topic: "Montagem",
    q: "Por onde começar a escolher as peças?",
    a: "Defina o uso do computador e o orçamento antes das peças. Escolha processador e placa-mãe compatíveis, depois memória, armazenamento, placa de vídeo, fonte e gabinete. Reserve parte do valor para frete e periféricos.",
  },
  {
    topic: "Hardware",
    q: "Como escolher a fonte?",
    a: "Confira o consumo indicado pelos fabricantes da CPU e GPU, reserve margem de potência e verifique conectores e proteções. A certificação de eficiência sozinha não garante qualidade. Sem os modelos exatos, não é possível confirmar a potência adequada.",
    keywords: ["fonte", "psu", "watts", "watt", "80 plus"],
  },
  {
    topic: "Hardware",
    q: "DDR4 ou DDR5: qual memória usar?",
    a: "DDR4 e DDR5 não são intercambiáveis. Confira o tipo aceito pela placa-mãe e pelo processador, capacidade máxima, frequência suportada e lista de módulos testados pelo fabricante. Kits de dois módulos podem permitir dual channel; siga a posição dos slots no manual.",
    keywords: ["ram", "ddr4", "ddr5", "memoria", "dual channel"],
  },
  {
    topic: "Hardware",
    q: "Qual a diferença entre SSD SATA, NVMe e HDD?",
    a: "SSD oferece mais agilidade que HDD para sistema e programas. SATA e NVMe são interfaces diferentes; M.2 é um formato e não garante suporte a todas elas. Confira interface, tamanho e slots no manual da placa-mãe. Escolha a capacidade conforme seus arquivos e mantenha uma cópia de segurança.",
    keywords: ["ssd", "hdd", "armazenamento", "nvme", "sata", "m 2"],
  },
  {
    topic: "Hardware",
    q: "Como escolher processador e placa-mãe?",
    a: "Confira socket, chipset, lista de processadores suportados e versão mínima de BIOS no fabricante da placa-mãe. Socket igual não garante suporte. Considere o uso desejado e verifique se o processador tem vídeo integrado quando não houver placa de vídeo dedicada.",
    keywords: ["processador", "cpu", "placa mae", "bios", "ryzen", "intel"],
  },
  {
    topic: "Hardware",
    q: "Como escolher a placa de vídeo?",
    a: "Considere jogos ou programas utilizados, resolução do monitor e orçamento. Confira comprimento e espessura no gabinete, consumo, conectores da fonte e saídas de vídeo. Compare testes do modelo exato; quantidade de memória de vídeo sozinha não define desempenho.",
    keywords: ["gpu", "placa de video", "vram", "rtx", "radeon", "fps"],
  },
  {
    topic: "Hardware",
    q: "Como escolher gabinete e cooler?",
    a: "Confira formato da placa-mãe (ATX, micro-ATX ou Mini-ITX), comprimento da GPU, altura do cooler e espaço para radiador. O cooler deve suportar o socket e a carga térmica da CPU. Mantenha entradas e saídas de ar desobstruídas.",
    keywords: ["gabinete", "cooler", "resfriamento", "radiador", "atx", "ventoinha"],
  },
  {
    topic: "Hardware",
    q: "Como escolher monitor e periféricos?",
    a: "Para o monitor, compare resolução, taxa de atualização e entradas com as saídas da GPU. Teclado, mouse, áudio e rede dependem do uso e das conexões disponíveis. Inclua esses itens, cabos e frete no orçamento; confira se precisa de Wi-Fi ou Bluetooth.",
    keywords: ["monitor", "perifericos", "teclado", "mouse", "wifi", "wi fi", "bluetooth", "hz"],
  },
  {
    topic: "Montagem",
    q: "Como equilibrar um PC para jogos ou trabalho?",
    a: "Defina os programas, jogos e resolução desejados antes de distribuir o orçamento. Jogos podem exigir mais GPU; edição, renderização e outras tarefas variam conforme o programa. Compare requisitos e testes reais, sem concentrar todo o valor em uma peça. O Atlas não calcula desempenho ou gargalos de uma configuração específica.",
    keywords: [
      "gargalo",
      "desempenho",
      "renderizacao",
      "edicao",
      "equilibrar",
      "jogos",
      "programas",
    ],
  },
  {
    topic: "Orçamentos",
    q: "Como duplicar ou excluir uma linha?",
    a: "Use o ícone de copiar na linha para duplicar os dados; a cópia começa desmarcada. O X exclui aquela linha após confirmação. Excluir Selecionados remove somente as linhas marcadas; Limpar Tudo apaga todas as linhas do editor após confirmação.",
    keywords: [
      "duplicar",
      "duplicacao",
      "excluir linha",
      "limpar tabela",
      "limpar tudo",
      "apagar componente",
    ],
  },
  {
    topic: "Orçamentos",
    q: "O que significam prioridade, status e garantia?",
    a: "Prioridade organiza o que comprar primeiro. Status e Data Compra registram seu acompanhamento; Garantia guarda a informação fornecida pela loja ou fabricante. Esses campos são anotações: não comprovam compra ou garantia e não consultam lojas.",
    keywords: ["prioridade", "status", "garantia", "data compra", "comprado", "pendente"],
  },
  {
    topic: "Orçamentos",
    q: "Qual a diferença entre Compatibilidade e Compatível?",
    a: "Compatibilidade guarda a especificação que você informa, como socket ou tipo de memória. Compatível? registra sua avaliação: Sim, Não ou Analisar com IA. Escolher Sim não faz uma verificação automática. A última opção marca o PDF para você pedir revisão a uma IA externa.",
    keywords: ["diferenca entre compatibilidade", "campo compativel", "campo compatibilidade"],
  },
  {
    topic: "Privacidade",
    q: "Como levar os dados para outro aparelho?",
    a: "Não há conta ou sincronização. Exporte PDF ou TXT como cópia para consulta e leve o arquivo ao outro aparelho. O site não importa PDF ou TXT de volta para o editor: é preciso cadastrar as peças novamente. Recuperar no Histórico só restaura propostas salvas neste navegador.",
    keywords: [
      "outro aparelho",
      "outro computador",
      "transferir",
      "backup",
      "importar",
      "trocar celular",
    ],
  },
  {
    topic: "Privacidade",
    q: "O que acontece no modo anônimo?",
    a: "No modo anônimo, os dados podem desaparecer ao fechar a sessão. Limpar dados do navegador ou trocar de navegador também pode remover ou separar seus orçamentos e conversa. Prefira uma janela normal e exporte cópias importantes.",
    keywords: ["anonimo", "incognito", "perdi", "sumiram", "desapareceu"],
  },
  {
    topic: "Uso e cuidados",
    q: "Como usar o site no celular?",
    a: "As páginas também funcionam no celular. Abra o menu no topo para navegar; as linhas do editor aparecem em cartões com os campos das peças. O PDF é baixado pelo navegador e pode ficar em Downloads ou Arquivos, conforme seu aparelho. Os dados ficam apenas no navegador usado nesse celular.",
    keywords: ["celular", "mobile", "smartphone", "tablet", "menu"],
  },
  {
    topic: "Uso e cuidados",
    q: "Como alternar entre tema claro e escuro?",
    a: "Use o botão de tema no topo do site. A preferência fica salva neste navegador. Alterar o tema não apaga componentes, histórico, notas ou conversa.",
    keywords: ["tema", "escuro", "claro", "aparencia"],
  },
  {
    topic: "Uso e cuidados",
    q: "O computador não liga: o que conferir?",
    a: "Desligue da tomada antes de conferir conexões. Verifique tomada, chave da fonte e cabos de alimentação seguindo os manuais. Nunca abra a fonte. Se houver cheiro de queimado, faíscas ou dúvida sobre a instalação, pare de usar e procure assistência técnica qualificada. O Atlas não faz diagnóstico remoto.",
    keywords: ["nao liga", "nao da video", "tela preta", "defeito"],
  },
  {
    topic: "Uso e cuidados",
    q: "Como cuidar da temperatura e limpar o computador?",
    a: "Observe os limites e instruções do fabricante; não existe uma temperatura única ideal para todos os modelos. Desligue e desconecte antes de limpar, mantenha ventilação livre e evite líquidos nas peças. Não abra a fonte. Procure assistência se houver superaquecimento persistente.",
    keywords: ["temperatura", "limpeza", "limpar computador", "poeira", "superaquecimento"],
  },
  {
    topic: "Uso e cuidados",
    q: "O Atlas consegue analisar meu PDF ou consultar preços?",
    a: "Não. Atlas usa orientações cadastradas no site e não lê PDFs, consulta lojas ou confirma compatibilidades. Pode explicar os campos e ajudar com dúvidas de hardware. Para revisar a configuração completa, exporte o PDF e anexe-o a uma IA fora do site; confira a resposta nas especificações oficiais antes de comprar.",
    keywords: ["atlas", "chatbot", "bot", "consultar precos", "analisar pdf", "ler pdf"],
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

export function supportSuggestions(topic: string) {
  const preferred =
    topic === "Tudo"
      ? [
          HELP_QUESTIONS[5],
          HELP_QUESTIONS[1],
          HELP_QUESTIONS[9],
          HELP_QUESTIONS[10],
          HELP_QUESTIONS[20],
        ]
      : HELP_QUESTIONS.filter((item) => item.topic === topic).slice(0, 5);
  return preferred.flatMap((item) => (item ? [item.q] : []));
}
