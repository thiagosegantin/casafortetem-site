// Dados reais da Casa Forte. Fontes: Perfil da Empresa no Google (endereços, telefones, horários)
// e informações passadas pelo dono (linhas de produto, perfil de cada loja).

export const SITE = "https://casafortetem.com.br";
export const EMAIL = "casafortetb@gmail.com";
export const CNPJ = "29.525.522/0001-99";
export const RAZAO = "Thiago Segantin Ltda";
export const FANTASIA = "Casa Forte – Materiais Elétricos e Hidráulicos";
export const DESDE = "2018";
export const CIDADE = "Telêmaco Borba";
export const UF = "PR";

export type Loja = {
  id: "1" | "2";
  slug: string;
  nome: string;
  apelido: string;
  foco: string;
  resumo: string;
  rua: string;
  bairro: string;
  cep: string;
  tel: string;
  telE164: string;
  zap: string;
  lat: number;
  lng: number;
  placeId: string;
  horas: { dias: string; abre: string; fecha: string; schemaDias: string[] }[];
  destaques: string[];
  /** Nota e total de avaliações no Google (texto visível, atualizar de tempos em tempos). */
  avaliacoes: { nota: string; total: number; em: string };
};

export const LOJAS: Loja[] = [
  {
    id: "1",
    slug: "loja-1",
    nome: "Casa Forte Loja 1",
    apelido: "Loja 1 · Floriano Peixoto",
    foco: "Especialista em elétrica predial, iluminação e hidráulica",
    resumo:
      "Loja especializada em material elétrico que vende de tudo, com identidade forte em elétrica predial: fios e cabos, disjuntores e quadros, tomadas e interruptores, eletrodutos, iluminação e LED, caixas padrão Copel (CN e AN), painéis de automação, ferramentas, EPIs, marcenaria, hidráulica e parafusos. Parceira de empresas no fornecimento de material de uso e consumo.",
    rua: "Av. Marechal Floriano Peixoto, 279",
    bairro: "Socomim",
    cep: "84269-000",
    tel: "(42) 3273-4880",
    telE164: "+554232734880",
    zap: "554232734880",
    lat: -24.3306367,
    lng: -50.6321882,
    placeId: "ChIJE13IJCKD6ZQRCNtDdwFaKCQ",
    avaliacoes: { nota: "5,0", total: 264, em: "dezembro de 2026" },
    horas: [
      { dias: "Segunda a sexta", abre: "08:00", fecha: "18:00", schemaDias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
      { dias: "Sábado", abre: "08:00", fecha: "13:00", schemaDias: ["Saturday"] },
    ],
    destaques: ["Material elétrico predial", "Fios e cabos", "Disjuntores e quadros", "Tomadas e interruptores", "Eletrodutos", "Iluminação e LED", "Padrão Copel CN e AN", "Painéis de automação", "Ferramentas e EPIs", "Marcenaria", "Hidráulica", "Parafusos e fixação", "Fornecedor de órgãos públicos (SICAF)"],
  },
  {
    id: "2",
    slug: "loja-2",
    nome: "Casa Forte Loja 2",
    apelido: "Loja 2 · Rodovia do Papel",
    foco: "Material elétrico industrial, WEG e ferramentas industriais, na rodovia",
    resumo:
      "Loja de rodovia da Casa Forte, focada em material elétrico industrial e ferramentas industriais. Linha WEG de comando e proteção (contatores, disjuntores-motor, relés e chaves de partida) e motores e inversores WEG sob encomenda, além de Siemens, Schneider Electric e Steck, cabos 0,6/1 kV e de controle, eletrocalhas e eletrodutos metálicos. Ferramentas elétricas e manuais profissionais das grandes marcas: Bosch, Makita, DeWalt, Stanley, Worker, Irwin, Gedore e Vonder. Também tem a linha elétrica geral. Fica na Rodovia do Papel (PR-160), com acesso fácil para empresas, indústrias, prestadores de serviço e quem está de passagem, e abre às 7h.",
    rua: "Rodovia do Papel, 445",
    bairro: "Área 2",
    cep: "84269-090",
    tel: "(42) 3695-0013",
    telE164: "+554236950013",
    zap: "554236950013",
    lat: -24.3286115,
    lng: -50.6361661,
    placeId: "ChIJadpP7RWD6ZQReIkQvMNstFM",
    avaliacoes: { nota: "5,0", total: 206, em: "dezembro de 2026" },
    horas: [
      { dias: "Segunda a sexta", abre: "07:00", fecha: "18:00", schemaDias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
      { dias: "Sábado", abre: "07:00", fecha: "13:00", schemaDias: ["Saturday"] },
    ],
    destaques: ["Material elétrico industrial", "Linha WEG", "Motores e inversores WEG sob encomenda", "Ferramentas industriais", "Bosch · Makita · DeWalt · Stanley", "Worker · Irwin · Gedore · Vonder", "Siemens · Schneider · Steck", "Cabos 0,6/1 kV e de controle", "Comando e proteção de motores", "Eletrocalhas e eletrodutos metálicos", "Atendimento a empresas e indústrias", "Loja de rodovia: acesso pela Rodovia do Papel", "Abre às 7h", "Fornecedor de órgãos públicos (SICAF)"],
  },
];

export const mapsUrl = (l: Loja) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Casa Forte ${l.rua}, ${CIDADE} - ${UF}`)}&query_place_id=${l.placeId}`;

export { LINHAS, GUIAS, type Linha, type Guia } from "./linhas";

export const avaliacoesUrl = (l: Loja) => `https://www.google.com/maps/place/?q=place_id:${l.placeId}`;
export const avaliacoesTxt = (l: Loja) => `nota ${l.avaliacoes.nota} de 5 no Google, com ${l.avaliacoes.total} avaliações (${l.avaliacoes.em})`;

export const FAQ_GERAL: { q: string; a: string }[] = [
  { q: "Qual é a loja de material elétrico mais completa de Telêmaco Borba?", a: "A Casa Forte é especializada em material elétrico em Telêmaco Borba e tem duas lojas com linha completa: a Loja 1 (Av. Marechal Floriano Peixoto, 279), especialista em elétrica predial, iluminação e hidráulica, e a Loja 2 (Rodovia do Papel, 445), com identidade industrial e ferramentas elétricas e manuais das grandes marcas." },
  { q: "Onde ficam as lojas da Casa Forte?", a: "Loja 1: Av. Marechal Floriano Peixoto, 279, Socomim, Telêmaco Borba – PR, CEP 84269-000. Loja 2: Rodovia do Papel, 445, Área 2, Telêmaco Borba – PR, CEP 84269-090." },
  { q: "Qual o horário de funcionamento da Casa Forte?", a: "Loja 1: segunda a sexta, das 8h às 18h, e sábado, das 8h às 13h. Loja 2: segunda a sexta, das 7h às 18h, e sábado, das 7h às 13h. Aos domingos as lojas não abrem." },
  { q: "Qual o telefone e o WhatsApp da Casa Forte?", a: "Loja 1: (42) 3273-4880, telefone e WhatsApp. Loja 2: (42) 3695-0013, telefone e WhatsApp." },
  { q: "A Casa Forte atende empresas?", a: "Sim. A Casa Forte é parceira de empresas (B2B) e fornece material de uso e consumo, cabos, ferramentas, EPIs e materiais elétricos industriais. A Loja 2, na Rodovia do Papel, tem localização estratégica para empresas e parceiros." },
  { q: "Qual a diferença entre a Loja 1 e a Loja 2?", a: "As duas lojas têm de tudo; o que muda é a especialidade. A Loja 1 é a especialista em elétrica predial: obra, casa, comércio, iluminação, hidráulica e marcenaria. A Loja 2 tem identidade industrial: materiais elétricos industriais, ferramentas elétricas e manuais das grandes marcas e atendimento a empresas." },
  { q: "Quais marcas a Casa Forte trabalha?", a: "As principais do mercado, entre elas: Siemens, Schneider Electric, WEG, Steck, Soprano, Margirius, Tramontina e Sil na elétrica; Philips, Ledvance, Taschibra e Elgin na iluminação; Bosch, Makita, DeWalt, Stanley, Gedore, Irwin, Worker e Vonder nas ferramentas; Tigre, Krona, Amanco, Deca, Docol, Lorenzetti e Zagonel na hidráulica. Se a marca que você procura não estiver na prateleira, a Casa Forte encomenda." },
  { q: "A Casa Forte vende cabo elétrico?", a: "Sim, todos os tipos de fios e cabos elétricos, prediais e industriais, por metro ou em rolo." },
  { q: "A Casa Forte tem disjuntores, tomadas, eletrodutos e iluminação?", a: "Sim. A Casa Forte trabalha com tudo de elétrica: disjuntores, DR, DPS, quadros, tomadas, interruptores, eletrodutos de PVC, metálicos e de alumínio, conduítes corrugados, lâmpadas LED, refletores, fotocélulas e luminárias." },
  { q: "A Casa Forte atende clientes de outras cidades dos Campos Gerais?", a: "As lojas ficam em Telêmaco Borba e recebem clientes de cidades vizinhas como Imbaú, Reserva, Ortigueira, Tibagi, Curiúva e Ventania. Para combinar um pedido, chame no WhatsApp da loja: Loja 1 (42) 3273-4880 ou Loja 2 (42) 3695-0013." },
  { q: "A Casa Forte é bem avaliada no Google?", a: "Sim. Em dezembro de 2026, a Casa Forte Loja 1 (Av. Marechal Floriano Peixoto, 279) tinha nota 5,0 de 5 no Google, com 264 avaliações, e a Casa Forte Loja 2 (Rodovia do Papel, 445) tinha nota 5,0 de 5, com 206 avaliações. Os clientes destacam o atendimento, a variedade de produtos e o preço." },
  { q: "A Casa Forte vende para prefeituras e órgãos públicos?", a: "Sim. A Casa Forte (razão social Thiago Segantin Ltda, CNPJ 29.525.522/0001-99, microempresa) é fornecedora cadastrada no SICAF, o cadastro de fornecedores do governo, está inscrita no Contrata+Brasil e participa de dispensas eletrônicas e pregões pelo Compras.gov.br. Também faz orçamentos para pesquisa de preços e atende compras de escolas e unidades públicas com nota fiscal. Os pedidos podem ser feitos em qualquer uma das duas lojas." },
  { q: "Tem caixa padrão Copel na Casa Forte?", a: "Sim. A Loja 1 tem caixas padrão Copel nos modelos CN e AN." },
];

// Marcas: as da fachada da Loja 2 + as mais conhecidas do mercado (o dono informou que trabalha com elas ou encomenda).
export const MARCAS: { grupo: string; nomes: string[]; linhas: string[] }[] = [
  { grupo: "Fios e cabos", nomes: ["Sil", "Corfio"], linhas: ["cabos-eletricos", "material-eletrico", "padrao-copel", "eletrica-industrial"] },
  { grupo: "Proteção, comando e automação", nomes: ["Siemens", "Schneider Electric", "WEG", "Steck", "Soprano", "Clamper", "Metaltex"], linhas: ["weg", "disjuntores-e-protecao", "paineis-de-automacao", "eletrica-industrial", "material-eletrico", "padrao-copel"] },
  { grupo: "Tomadas, interruptores e plugues", nomes: ["Tramontina", "Margirius", "Pial Legrand", "Fame", "Soprano", "Steck"], linhas: ["tomadas-e-interruptores", "material-eletrico", "eletrica-industrial"] },
  { grupo: "Iluminação", nomes: ["Philips", "Ledvance (Osram)", "Taschibra", "Blumenau", "Elgin", "Intral", "Ourolux"], linhas: ["iluminacao-led", "material-eletrico", "marcenaria"] },
  { grupo: "Eletrodutos e infraestrutura", nomes: ["Tigre", "Krona", "Amanco Wavin", "Adtex", "Wetzel"], linhas: ["eletrodutos-e-conduletes", "padrao-copel", "eletrica-industrial"] },
  { grupo: "Ferramentas elétricas", nomes: ["Bosch", "Makita", "DeWalt", "Stanley", "Black+Decker", "Milwaukee", "Vonder", "Einhell"], linhas: ["ferramentas", "marcenaria", "eletrica-industrial"] },
  { grupo: "Ferramentas manuais e medição", nomes: ["Gedore", "Irwin", "Tramontina", "Stanley", "Worker", "Belzer", "Starrett", "Minipa", "Fluke"], linhas: ["ferramentas", "eletrica-industrial"] },
  { grupo: "EPIs", nomes: ["3M", "Danny", "Volk", "Kalipso", "Marluvas", "Plastcor"], linhas: ["epi", "eletrica-industrial"] },
  { grupo: "Hidráulica e banho", nomes: ["Tigre", "Krona", "Amanco Wavin", "Deca", "Docol", "Lorenzetti", "Zagonel", "Fortlev"], linhas: ["hidraulica"] },
  { grupo: "Fixação, colas e químicos", nomes: ["Ciser", "Fischer", "Tekbond", "Loctite", "WD-40", "Quimatic"], linhas: ["miudezas", "marcenaria"] },
];
export const MARCAS_FACHADA = ["Siemens", "Schneider Electric", "WEG", "Margirius", "Gedore", "Vonder", "Krona", "Sil", "Steck", "Irwin", "DeWalt", "Tigre", "Tramontina", "Lorenzetti", "Soprano", "Zagonel"];
