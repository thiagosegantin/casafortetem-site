// Conteúdo das linhas de produto e guias. O dono informou que a Casa Forte vende "tudo que existe" em elétrica,
// iluminação, ferragens/fixação, ferramentas e hidráulica; as listas abaixo descrevem o nicho de forma geral.

export type Secao = { h: string; p?: string; itens?: string[] };
export type Linha = {
  slug: string;
  curto: string;
  h1: string;
  title: string;
  desc: string;
  lojas: ("1" | "2")[];
  esp?: "1" | "2";
  icone: string;
  intro: string[];
  secoes: Secao[];
  chaves: string[];
  faq: { q: string; a: string }[];
  guias?: string[];
  extra?: { texto: string; href: string; rotulo: string };
};
export type Guia = {
  slug: string;
  curto: string;
  h1: string;
  title: string;
  desc: string;
  resumo: string;
  secoes: Secao[];
  faq: { q: string; a: string }[];
  linhas: string[];
};

const ONDE = "em Telêmaco Borba e nos Campos Gerais";

export const LINHAS: Linha[] = [
  {
    slug: "material-eletrico",
    curto: "Material elétrico",
    h1: "Loja de material elétrico em Telêmaco Borba",
    title: "Loja de Material Elétrico em Telêmaco Borba – PR | Casa Forte",
    desc: "Material elétrico completo em Telêmaco Borba: fios e cabos, disjuntores, tomadas, eletrodutos, iluminação LED, padrão Copel e elétrica industrial. Duas lojas Casa Forte.",
    lojas: ["1", "2"],
    icone: "raio",
    intro: [
      "A Casa Forte é uma loja especializada em material elétrico em Telêmaco Borba, no Paraná. Trabalhamos com tudo o que uma instalação elétrica precisa, da caixinha 4x2 ao cabo de potência, da lâmpada LED ao painel de comando.",
      "São duas lojas que se completam: as duas têm de tudo em elétrica, mas cada uma tem a sua especialidade. A Loja 1, na Av. Marechal Floriano Peixoto, é a especialista em elétrica predial: obra, reforma, casa, comércio e o eletricista do dia a dia. A Loja 2, na Rodovia do Papel, tem identidade industrial e é forte em ferramentas elétricas e manuais das grandes marcas. Clientes de Telêmaco Borba e de cidades vizinhas dos Campos Gerais, como Imbaú, Reserva, Ortigueira, Tibagi, Curiúva e Ventania, encontram tudo em um lugar só.",
    ],
    secoes: [
      { h: "Fios e cabos elétricos", p: "Cabos flexíveis e rígidos para instalação predial, cabo PP, cabo paralelo, cabos de controle e cabos para indústria, em várias bitolas e cores.", itens: ["Cabo flexível 750 V de 1,5 a 6 mm² e bitolas maiores", "Cabo PP e cabo paralelo", "Cabos 0,6/1 kV para alimentação e entrada", "Cabos de comando e controle", "Cabo de cobre nu para aterramento"] },
      { h: "Proteção e quadros", p: "Tudo para montar e proteger o quadro de distribuição.", itens: ["Disjuntores DIN monopolares, bipolares e tripolares", "DR e interruptores diferenciais", "DPS contra surtos", "Quadros de distribuição de embutir e de sobrepor", "Barramentos, pentes e terminais"] },
      { h: "Tomadas, interruptores e acabamentos", itens: ["Tomadas 10 A e 20 A, padrão brasileiro", "Interruptores simples, paralelos e intermediários", "Placas, suportes e conjuntos de sobrepor", "Plugues, adaptadores, extensões e benjamins", "Campainhas, dimmers e sensores de presença"] },
      { h: "Infraestrutura: eletrodutos e caixas", itens: ["Eletroduto corrugado amarelo e laranja", "Eletroduto de PVC rígido", "Eletroduto metálico galvanizado e de alumínio", "Conduletes, caixas de passagem 4x2 e 4x4", "Curvas, luvas, buchas, arruelas e abraçadeiras"] },
      { h: "Iluminação", itens: ["Lâmpadas LED", "Refletores LED", "Fotocélulas (relé fotoelétrico)", "Luminárias, plafons e painéis LED", "Fitas LED, perfis e fontes"] },
      { h: "Elétrica industrial e comando", p: "A linha voltada à indústria, com comando, proteção de motores, tomadas e plugues industriais e materiais para manutenção, é a especialidade da Loja 2." },
    ],
    chaves: ["material eletrico", "loja de material eletrico", "eletrica", "materiais eletricos", "eletricista", "campos gerais", "telemaco borba"],
    faq: [
      { q: "Onde comprar material elétrico em Telêmaco Borba?", a: "Na Casa Forte, que tem duas lojas com linha completa: a Loja 1, na Av. Marechal Floriano Peixoto, 279 (Socomim), especialista em elétrica predial, e a Loja 2, na Rodovia do Papel, 445 (Área 2), com identidade industrial e forte em ferramentas." },
      { q: "Qual loja da Casa Forte devo procurar?", a: "As duas lojas têm de tudo. A Loja 1 é a especialista em elétrica predial (obra, reforma, casa e comércio). A Loja 2 tem identidade industrial, ferramentas elétricas e manuais das grandes marcas e fica num ponto estratégico na Rodovia do Papel. Elas ficam a cerca de 500 m uma da outra." },
      { q: "A Casa Forte atende clientes de outras cidades dos Campos Gerais?", a: "As lojas ficam em Telêmaco Borba e recebem clientes de toda a região. Para combinar um pedido, chame no WhatsApp da loja: Loja 1 (42) 3273-4880 ou Loja 2 (42) 3695-0013." },
      { q: "Vocês vendem para eletricistas e empresas?", a: "Sim. A Casa Forte atende eletricistas, construtoras, marceneiros, comércios e indústrias, além do cliente que está fazendo a própria reforma." },
    ],
    guias: ["qual-bitola-de-fio", "disjuntor-dr-dps", "tipos-de-eletroduto"],
  },
  {
    slug: "cabos-eletricos",
    curto: "Fios e cabos",
    h1: "Fios e cabos elétricos em Telêmaco Borba",
    title: "Fios e Cabos Elétricos em Telêmaco Borba – Predial e Industrial | Casa Forte",
    desc: "Fios e cabos elétricos em Telêmaco Borba: cabo flexível 1,5 a 6 mm² e maiores, cabo PP, paralelo, 0,6/1 kV, controle e cobre nu. Predial e industrial na Casa Forte.",
    lojas: ["1", "2"],
    icone: "cabo",
    intro: [
      "A Casa Forte trabalha com todos os tipos de fios e cabos elétricos, prediais e industriais. Você compra a metragem que precisa ou o rolo fechado, na bitola e na cor certas para cada circuito.",
      "Para casa e comércio, o mais procurado é o cabo flexível de 750 V. Para entrada de energia, alimentação de quadros e indústria, entram os cabos de 0,6/1 kV, o cabo PP e os cabos de controle. A Loja 2 concentra a linha industrial.",
    ],
    secoes: [
      { h: "Cabos para instalação predial", p: "Usados dentro de eletrodutos em casas, apartamentos e comércios.", itens: ["Cabo flexível 750 V: 1,5 mm², 2,5 mm², 4 mm², 6 mm² e bitolas maiores", "Fio rígido", "Cores para fase, neutro (azul) e terra (verde ou verde-amarelo)", "Venda em rolos de 100 m ou na metragem"] },
      { h: "Cabos para alimentação, entrada e indústria", itens: ["Cabo 0,6/1 kV (dupla isolação) unipolar e multipolar", "Cabo PP 2, 3, 4 e 5 vias", "Cabos de comando e controle", "Cabos multiplexados", "Cabo de cobre nu para aterramento"] },
      { h: "Cabos para ligações e equipamentos", itens: ["Cabo paralelo (cordão) para luminárias e pequenos aparelhos", "Cabos para extensões", "Cabos para solda e equipamentos (consulte)", "Fitas isolantes, autofusão, terminais e conectores de emenda"] },
      { h: "Como escolher a bitola", p: "Como referência da NBR 5410, circuitos de iluminação usam no mínimo 1,5 mm² e tomadas de uso geral no mínimo 2,5 mm². Chuveiros, fornos e ar-condicionado pedem circuito próprio, com bitola calculada pela potência e pela distância até o quadro. Na dúvida, siga o projeto ou o seu eletricista. Veja o nosso guia completo de bitolas." },
    ],
    chaves: ["sil", "cabo", "cabos", "fio", "fios", "cabo pp", "cabo flexivel", "fio rigido", "cabo paralelo", "cabo 0,6/1kv", "cabo industrial", "cabo de comando", "cabo de controle", "bitola", "1,5mm", "2,5mm", "4mm", "6mm", "cobre nu", "rolo de cabo"],
    faq: [
      { q: "Onde comprar cabo elétrico em Telêmaco Borba?", a: "Na Casa Forte, que trabalha com todos os tipos de fios e cabos, prediais e industriais, nas duas lojas: Loja 1 (Av. Floriano Peixoto, 279) e Loja 2 (Rodovia do Papel, 445)." },
      { q: "Vocês vendem cabo por metro?", a: "Sim, além do rolo fechado. Informe a bitola e a metragem ao vendedor." },
      { q: "Qual cabo usar para tomada e para iluminação?", a: "Como referência da NBR 5410: mínimo de 1,5 mm² para iluminação e 2,5 mm² para tomadas de uso geral. Aparelhos de maior potência pedem cálculo próprio." },
      { q: "Qual a diferença entre cabo 750 V e cabo 0,6/1 kV?", a: "O cabo de 750 V tem uma camada de isolação e é usado dentro de eletrodutos em instalações prediais. O de 0,6/1 kV tem isolação e cobertura (dupla camada), aguenta mais esforço e pode ser usado em entrada de energia, alimentação de quadros, eletrocalhas e enterrado em eletroduto." },
      { q: "Vocês atendem empresas que compram cabos em quantidade?", a: "Sim. Envie a lista com tipo de cabo, bitola e metragem pelo WhatsApp da loja: Loja 1 (42) 3273-4880 ou Loja 2 (42) 3695-0013." },
    ],
    guias: ["qual-bitola-de-fio"],
  },
  {
    slug: "disjuntores-e-protecao",
    curto: "Disjuntores e quadros",
    h1: "Disjuntores, DR, DPS e quadros de distribuição em Telêmaco Borba",
    title: "Disjuntores, DR, DPS e Quadro de Distribuição em Telêmaco Borba | Casa Forte",
    desc: "Disjuntores DIN e NEMA, DR, DPS, quadros de distribuição, barramentos e fusíveis em Telêmaco Borba – PR. Proteção elétrica para casa, comércio e indústria na Casa Forte.",
    lojas: ["1", "2"],
    icone: "disjuntor",
    intro: [
      "O quadro de distribuição é o coração da instalação elétrica. Na Casa Forte você encontra disjuntores de todas as correntes, dispositivos DR, DPS e os quadros para montar tudo com segurança.",
      "As duas lojas têm a linha de proteção. A Loja 1 é forte na proteção residencial e comercial; a Loja 2, nos componentes para quadros industriais e motores.",
    ],
    secoes: [
      { h: "Disjuntores", itens: ["Disjuntores DIN (europeu) monopolares, bipolares e tripolares", "Disjuntores NEMA (americano)", "Correntes de 6 A a 125 A e acima (consulte)", "Curvas B e C", "Disjuntores-motor e caixa moldada para indústria (especialidade da Loja 2)"] },
      { h: "Proteção contra choque e surtos", itens: ["DR (interruptor diferencial residual) 30 mA, bipolar e tetrapolar", "Disjuntor DR (DDR)", "DPS (dispositivo de proteção contra surtos)", "Fusíveis e bases para fusíveis"] },
      { h: "Quadros e montagem", itens: ["Quadros de distribuição de embutir e de sobrepor, em PVC e metálicos", "Quadros de comando metálicos", "Barramentos, pentes de ligação e terminais", "Trilho DIN, bornes e etiquetas de identificação"] },
      { h: "Para que serve cada um", p: "O disjuntor protege o fio contra sobrecarga e curto-circuito. O DR protege as pessoas contra choque elétrico e, pela NBR 5410, é exigido em circuitos de áreas molhadas, como banheiro, cozinha, lavanderia e áreas externas. O DPS protege os aparelhos contra surtos de tensão, como os causados por raios." },
    ],
    chaves: ["siemens", "schneider", "weg", "disjuntor", "disjuntores", "dr", "idr", "diferencial", "dps", "surto", "quadro de distribuicao", "quadro de luz", "barramento", "fusivel", "disjuntor motor", "din", "nema", "curva c"],
    faq: [
      { q: "Onde comprar disjuntor em Telêmaco Borba?", a: "Na Casa Forte, nas duas lojas: Loja 1 (Av. Floriano Peixoto, 279) e Loja 2 (Rodovia do Papel, 445). Trabalhamos com marcas como Siemens, Schneider Electric, WEG, Steck e Soprano." },
      { q: "O DR é obrigatório?", a: "Pela NBR 5410, o DR de alta sensibilidade (30 mA) é exigido em circuitos que atendem áreas molhadas, como banheiros, cozinhas, lavanderias, áreas de serviço e áreas externas. Consulte seu eletricista para o projeto da sua instalação." },
      { q: "Qual a diferença entre disjuntor DIN e NEMA?", a: "São padrões de formato e encaixe. O DIN é encaixado em trilho e é o padrão das instalações novas; o NEMA é o padrão antigo, ainda comum em reformas. Leve uma foto do quadro se tiver dúvida." },
    ],
    guias: ["disjuntor-dr-dps"],
  },
  {
    slug: "tomadas-e-interruptores",
    curto: "Tomadas e interruptores",
    h1: "Tomadas, interruptores, plugues e extensões em Telêmaco Borba",
    title: "Tomadas e Interruptores em Telêmaco Borba – 10 A e 20 A | Casa Forte",
    desc: "Tomadas 10 A e 20 A, interruptores simples, paralelo e intermediário, placas, conjuntos de sobrepor, plugues, adaptadores, extensões, dimmers e sensores em Telêmaco Borba.",
    lojas: ["1", "2"],
    esp: "1",
    icone: "tomada",
    intro: [
      "Do acabamento da obra nova à troca de uma tomada queimada: a Casa Forte tem tomadas, interruptores, placas e plugues em várias linhas e cores, para embutir e para sobrepor.",
    ],
    secoes: [
      { h: "Tomadas", itens: ["Tomadas 10 A e 20 A (padrão brasileiro NBR 14136)", "Tomadas duplas e triplas", "Tomadas para ar-condicionado e uso específico", "Tomadas USB", "Tomadas e plugues industriais (especialidade da Loja 2)"] },
      { h: "Interruptores e comandos", itens: ["Interruptores simples, paralelo (three-way) e intermediário (four-way)", "Interruptores bipolares", "Pulsadores e campainhas", "Dimmers", "Sensores de presença", "Minuterias"] },
      { h: "Placas, caixas e sobrepor", itens: ["Placas 4x2 e 4x4 e suportes", "Conjuntos de sobrepor (caixa + módulo)", "Caixas de luz 4x2, 4x4 e octogonais", "Canaletas e sistemas aparentes"] },
      { h: "Plugues, adaptadores e extensões", itens: ["Plugues macho e fêmea 10 A e 20 A", "Adaptadores e benjamins", "Extensões e filtros de linha", "Prolongadores e carretéis"] },
    ],
    chaves: ["margirius", "steck", "tomada", "tomadas", "interruptor", "interruptores", "paralelo", "three way", "intermediario", "placa 4x2", "plugue", "plug", "adaptador", "extensao", "filtro de linha", "benjamim", "dimmer", "sensor de presenca", "campainha", "tomada usb", "sobrepor"],
    faq: [
      { q: "Onde comprar tomada e interruptor em Telêmaco Borba?", a: "Nas duas lojas da Casa Forte: Loja 1 (Av. Marechal Floriano Peixoto, 279) e Loja 2 (Rodovia do Papel, 445). Temos tomadas 10 A e 20 A, interruptores, placas, plugues e extensões, de marcas como Tramontina, Margirius, Pial Legrand, Soprano e Steck." },
      { q: "Qual a diferença entre tomada de 10 A e de 20 A?", a: "A de 20 A suporta mais corrente e tem pinos mais grossos; é usada para aparelhos de maior potência, como micro-ondas, fornos e alguns equipamentos de cozinha. O circuito também precisa estar dimensionado para isso." },
      { q: "O que é interruptor paralelo?", a: "É o interruptor que permite ligar e desligar a mesma lâmpada de dois pontos diferentes, como nas duas pontas de uma escada ou de um corredor. Para três ou mais pontos, entra o interruptor intermediário." },
    ],
  },
  {
    slug: "eletrodutos-e-conduletes",
    curto: "Eletrodutos e conduítes",
    h1: "Eletrodutos, conduítes e conduletes em Telêmaco Borba",
    title: "Eletroduto PVC, Metálico, Alumínio e Corrugado em Telêmaco Borba | Casa Forte",
    desc: "Eletroduto corrugado amarelo e laranja, PVC rígido, galvanizado, alumínio, mangueira corrugada, conduletes, eletrocalhas e acessórios em todas as polegadas. Casa Forte, Telêmaco Borba.",
    lojas: ["1", "2"],
    icone: "eletroduto",
    intro: [
      "A infraestrutura que leva os cabos também está na Casa Forte: eletrodutos de PVC, de metal e de alumínio, mangueiras corrugadas de pequeno e de grande diâmetro, conduletes, caixas e todos os acessórios, em várias polegadas.",
      "Para obra residencial, os mais usados são o corrugado amarelo (parede) e o laranja (laje e piso). Para instalações aparentes, comércio e indústria, entram o PVC rígido, o metálico galvanizado, o alumínio, os conduletes e as eletrocalhas.",
    ],
    secoes: [
      { h: "Eletrodutos flexíveis (conduítes)", itens: ["Corrugado amarelo (leve) para paredes", "Corrugado laranja (reforçado) para lajes e pisos", "Mangueira corrugada de pequeno e de grande diâmetro", "Eletroduto flexível metálico revestido (tipo sealtubo)", "Bitolas de 1/2\" (20 mm), 3/4\" (25 mm), 1\" (32 mm) e maiores"] },
      { h: "Eletrodutos rígidos", itens: ["PVC rígido roscável e soldável", "Eletroduto metálico galvanizado (leve, médio e pesado)", "Eletroduto de alumínio", "Eletroduto PEAD corrugado para rede subterrânea", "Bitolas de 1/2\" a 4\" (consulte)"] },
      { h: "Conduletes, caixas e conexões", itens: ["Conduletes de alumínio e de PVC (tipos C, E, LL, LR, LB, T, X)", "Caixas de passagem 4x2, 4x4 e octogonais", "Curvas 45° e 90°, luvas e nípeis", "Buchas e arruelas", "Abraçadeiras tipo D, tipo U e unha"] },
      { h: "Sistemas para indústria e comércio", itens: ["Eletrocalhas lisas e perfuradas", "Perfilados e acessórios", "Leitos para cabos", "Vergalhão roscado, tirantes e suportes", "Canaletas aparentes"] },
    ],
    chaves: ["eletroduto", "conduite", "conduite corrugado", "corrugado amarelo", "corrugado laranja", "mangueira corrugada", "eletroduto pvc", "eletroduto metalico", "eletroduto galvanizado", "eletroduto aluminio", "condulete", "caixa 4x2", "caixa 4x4", "eletrocalha", "perfilado", "sealtubo", "pead", "polegada", "curva", "luva", "abracadeira"],
    faq: [
      { q: "Onde comprar eletroduto em Telêmaco Borba?", a: "Na Casa Forte. Temos eletroduto corrugado, PVC rígido, galvanizado e de alumínio, conduletes e eletrocalhas nas lojas da Av. Floriano Peixoto, 279 e da Rodovia do Papel, 445." },
      { q: "Qual a diferença entre conduíte amarelo e laranja?", a: "O amarelo é o eletroduto corrugado leve, para embutir em paredes. O laranja é o reforçado, que aguenta o peso do concreto e é usado em lajes e pisos. Os dois seguem a NBR 15465." },
      { q: "Quando usar eletroduto metálico ou de alumínio?", a: "Em instalações aparentes que precisam de mais resistência mecânica, como galpões, indústrias, garagens e áreas externas. São usados com conduletes e abraçadeiras." },
    ],
    guias: ["tipos-de-eletroduto"],
  },
  {
    slug: "iluminacao-led",
    curto: "Iluminação e LED",
    h1: "Iluminação e LED em Telêmaco Borba: lâmpadas, refletores e fotocélulas",
    title: "Iluminação LED em Telêmaco Borba – Lâmpadas, Refletores, Fotocélula | Casa Forte",
    desc: "Tudo de iluminação em Telêmaco Borba: lâmpadas LED, refletores, fotocélulas, luminárias, plafons, painéis, fitas e perfis LED, luz de emergência e sensores. Casa Forte.",
    lojas: ["1", "2"],
    esp: "1",
    icone: "lampada",
    intro: [
      "Iluminação é uma das linhas mais fortes da Casa Forte. Temos tudo de iluminação para casa, comércio, área externa, marcenaria e galpão: lâmpadas LED, refletores, fotocélulas, luminárias, painéis, fitas e perfis.",
      "Se você está trocando lâmpadas antigas por LED, montando a iluminação de um móvel planejado ou iluminando um pátio, a gente ajuda a escolher a potência, a cor da luz e o acessório certo.",
    ],
    secoes: [
      { h: "Lâmpadas LED", itens: ["Lâmpadas LED bulbo (E27)", "Lâmpadas de alta potência para galpões", "Lâmpadas tubulares T8", "Lâmpadas dicroicas e PAR", "Luz branca fria, neutra e amarela (quente)"] },
      { h: "Refletores e iluminação externa", itens: ["Refletores LED de várias potências", "Refletores com sensor", "Fotocélulas (relé fotoelétrico) e bases", "Luminárias para poste e área externa", "Arandelas e balizadores"] },
      { h: "Luminárias e iluminação interna", itens: ["Plafons e painéis LED de embutir e de sobrepor", "Spots e trilhos", "Luminárias tubulares e calhas", "Luminárias de emergência", "Sensores de presença"] },
      { h: "LED para marcenaria e decoração", itens: ["Fitas LED 12 V e 127/220 V", "Perfis de alumínio para LED", "Fontes e drivers", "Conectores e acessórios"] },
      { h: "Fotocélula: luz que acende sozinha", p: "A fotocélula, ou relé fotoelétrico, liga a lâmpada quando escurece e desliga quando amanhece. É a solução mais simples para iluminação de muros, fachadas, portões e postes. Veja no nosso guia como ela funciona e como ligar." },
    ],
    chaves: ["led", "iluminacao", "lampada", "lampada led", "refletor", "refletor led", "fotocelula", "rele fotoeletrico", "luminaria", "plafon", "painel led", "spot", "fita led", "perfil led", "luz de emergencia", "arandela", "lampada tubular", "poste"],
    faq: [
      { q: "Onde comprar lâmpada LED e refletor em Telêmaco Borba?", a: "Nas duas lojas da Casa Forte, com lâmpadas LED, refletores, fotocélulas, luminárias, fitas e perfis LED. A Loja 1, na Av. Marechal Floriano Peixoto, 279, é a especialista em iluminação predial." },
      { q: "Vocês vendem fotocélula?", a: "Sim. Temos fotocélulas (relés fotoelétricos) e bases, para acender automaticamente a iluminação de muros, fachadas e postes." },
      { q: "Qual a cor de luz LED ideal?", a: "Luz branca fria (cerca de 6500 K) para áreas de trabalho, garagens e comércio; luz neutra (cerca de 4000 K) para cozinhas e escritórios; luz amarela ou quente (cerca de 3000 K) para quartos e salas." },
    ],
    guias: ["fotocelula-rele-fotoeletrico"],
    extra: { texto: "Preços de fitas LED, perfis e fontes no catálogo online.", href: "https://marceneiro.casafortetem.com.br/", rotulo: "Abrir Catálogo do Marceneiro" },
  },
  {
    slug: "padrao-copel",
    curto: "Padrão Copel",
    h1: "Padrão Copel em Telêmaco Borba: caixas CN e AN e material de entrada",
    title: "Padrão Copel em Telêmaco Borba – Caixa CN e AN, Entrada de Energia | Casa Forte",
    desc: "Caixas padrão Copel CN e AN e material para entrada de energia em Telêmaco Borba: cabos, disjuntores, eletrodutos, haste e cabo de aterramento. Casa Forte.",
    lojas: ["1", "2"],
    esp: "1",
    icone: "caixa",
    intro: [
      "Vai ligar a energia de uma obra nova, aumentar a carga ou trocar o padrão? A Casa Forte tem as caixas padrão Copel nos modelos CN e AN e o material da entrada de energia.",
      "Traga a orientação do seu eletricista, do projeto ou da Copel. A gente separa a lista completa para você sair da loja com tudo.",
    ],
    secoes: [
      { h: "Caixas padrão Copel", itens: ["Caixa padrão Copel CN", "Caixa padrão Copel AN", "Caixas para disjuntor e medição"] },
      { h: "Material para a entrada de energia", itens: ["Cabos 0,6/1 kV para o ramal de entrada", "Disjuntor geral", "Eletrodutos e curvas", "Haste de aterramento, conector e cabo de cobre nu", "Armação secundária, isoladores e roldanas", "Abraçadeiras, fitas e acessórios"] },
      { h: "Antes de comprar", p: "O padrão de entrada segue as normas da concessionária e depende da carga da instalação (monofásica, bifásica ou trifásica). Confirme com o seu eletricista ou com a Copel o tipo de ligação antes da compra; com essa informação, a gente monta a lista." },
    ],
    chaves: ["padrao copel", "copel", "caixa cn", "caixa an", "entrada de energia", "padrao de entrada", "caixa de medidor", "caixa de medicao", "haste de aterramento", "aterramento", "ramal de entrada", "ligacao nova", "poste padrao"],
    faq: [
      { q: "Onde comprar caixa padrão Copel em Telêmaco Borba?", a: "Na Casa Forte, nas duas lojas: Loja 1 (Av. Marechal Floriano Peixoto, 279) e Loja 2 (Rodovia do Papel, 445). Temos caixas padrão Copel CN e AN e o material da entrada de energia." },
      { q: "O que preciso comprar para o padrão de entrada?", a: "Depende do tipo de ligação (monofásica, bifásica ou trifásica) e da carga. Em geral: caixa padrão, disjuntor geral, cabos de entrada, eletrodutos e o kit de aterramento. Traga a orientação do eletricista e montamos a lista." },
    ],
  },
  {
    slug: "paineis-de-automacao",
    curto: "Comando e automação",
    h1: "Painéis de automação, comando e proteção de motores em Telêmaco Borba",
    title: "Painéis de Automação, Contatores e Relés em Telêmaco Borba | Casa Forte",
    desc: "Painéis de automação e comando em Telêmaco Borba: contatores, relés térmicos, disjuntor-motor, botoeiras, sinaleiros, temporizadores, fontes 24 V, bornes e quadros metálicos.",
    lojas: ["2", "1"],
    esp: "2",
    icone: "painel",
    intro: [
      "A Casa Forte trabalha com painéis de automação e com todos os componentes de comando e proteção que vão dentro deles. Atendemos montadores de painel, eletricistas industriais, manutenção de fábricas e empresas.",
      "A linha industrial é a especialidade da Loja 2, na Rodovia do Papel, num ponto estratégico para quem trabalha na indústria da região. Trabalhamos com marcas como Siemens, Schneider Electric, WEG e Steck.",
    ],
    secoes: [
      { h: "Comando e proteção de motores", itens: ["Contatores de potência e auxiliares", "Relés térmicos de sobrecarga", "Disjuntores-motor", "Chaves de partida direta e estrela-triângulo", "Relés de falta de fase e de proteção"] },
      { h: "Sinalização e acionamento", itens: ["Botoeiras liga/desliga e de emergência", "Sinaleiros LED", "Chaves seletoras e comutadoras", "Temporizadores e relés de tempo", "Relés de interface", "Sensores e fins de curso"] },
      { h: "Montagem de painéis", itens: ["Quadros e caixas metálicas de comando", "Trilho DIN e canaletas para painel", "Bornes, terminais e identificação", "Fontes chaveadas 24 V", "Prensa-cabos e ventilação"] },
    ],
    chaves: ["siemens", "schneider", "weg", "steck", "painel", "paineis", "automacao", "painel eletrico", "comando", "contator", "rele", "rele termico", "disjuntor motor", "botoeira", "sinaleiro", "temporizador", "borne", "trilho din", "fonte 24v", "partida", "motor", "quadro de comando", "industria"],
    faq: [
      { q: "Onde comprar contator e relé em Telêmaco Borba?", a: "Na Casa Forte, nas duas lojas. A Loja 2, na Rodovia do Papel, 445, é a especialista na linha industrial de comando e proteção." },
      { q: "Vocês atendem montadores de painel e indústrias?", a: "Sim. Envie a lista de componentes pelo WhatsApp da Loja 2, (42) 3695-0013, ou da Loja 1, (42) 3273-4880." },
    ],
  },
  {
    slug: "eletrica-industrial",
    curto: "Elétrica industrial",
    h1: "Material elétrico industrial em Telêmaco Borba",
    title: "Material Elétrico Industrial em Telêmaco Borba | Casa Forte Loja 2",
    desc: "Material elétrico industrial em Telêmaco Borba: cabos 0,6/1 kV, comando, proteção de motores, tomadas e plugues industriais, eletrocalhas e iluminação para galpões. Casa Forte Loja 2.",
    lojas: ["2", "1"],
    esp: "2",
    icone: "fabrica",
    intro: [
      "Telêmaco Borba é uma cidade industrial, e a Casa Forte 2, a loja de rodovia da Casa Forte, foi pensada para ela. A Loja 2 é focada em material elétrico industrial e ferramentas industriais: materiais elétricos de nível industrial, ferramentas elétricas e manuais das grandes marcas e soluções para manutenção e projetos, com uma gama enorme de itens. Ela também tem toda a linha predial.",
      "A loja fica na Rodovia do Papel, 445, em um ponto estratégico para empresas, prestadores de serviço e parceiros B2B que atendem as indústrias da região dos Campos Gerais.",
    ],
    secoes: [
      { h: "Energia e distribuição", itens: ["Cabos 0,6/1 kV e cabos de controle", "Disjuntores-motor e caixa moldada", "Quadros e painéis metálicos", "Eletrocalhas, perfilados e leitos", "Eletrodutos galvanizados e de alumínio, conduletes"] },
      { h: "Comando e automação", itens: ["Contatores, relés e temporizadores", "Botoeiras e sinaleiros", "Fontes 24 V, bornes e trilhos DIN", "Sensores e fins de curso"] },
      { h: "Conexões industriais", itens: ["Tomadas e plugues industriais 2P+T, 3P+T e 3P+N+T", "Prensa-cabos", "Terminais e conectores de compressão", "Ferramentas de crimpagem"] },
      { h: "Iluminação e manutenção", itens: ["Iluminação para galpões e áreas externas", "Refletores LED", "Ferramentas industriais", "EPIs para a equipe"] },
    ],
    chaves: ["siemens", "schneider", "weg", "steck", "industrial", "industria", "eletrica industrial", "material industrial", "manutencao industrial", "fabrica", "galpao", "tomada industrial", "plugue industrial", "steck", "prensa cabo", "eletrocalha", "rodovia do papel", "loja 2"],
    faq: [
      { q: "Onde comprar material elétrico industrial em Telêmaco Borba?", a: "Na Casa Forte Loja 2, na Rodovia do Papel, 445 (Área 2), especialista em materiais elétricos industriais, ferramentas e soluções para a indústria, com marcas como Siemens, Schneider Electric, WEG e Steck." },
      { q: "Qual o horário da Casa Forte Loja 2?", a: "De segunda a sexta, das 7h às 18h, e aos sábados, das 7h às 13h." },
      { q: "A Loja 2 atende empresas?", a: "Sim. A Loja 2 tem localização estratégica para empresas e parceiros B2B. Envie a lista pelo WhatsApp da Loja 2, (42) 3695-0013." },
    ],
  },
  {
    slug: "weg",
    curto: "Linha WEG",
    h1: "WEG em Telêmaco Borba: comando, proteção e motores WEG sob encomenda",
    title: "WEG em Telêmaco Borba – Contatores, Disjuntor-Motor e Motores WEG | Casa Forte 2",
    desc: "Produtos WEG em Telêmaco Borba na Casa Forte 2, na Rodovia do Papel: contatores, disjuntores-motor, relés térmicos e chaves de partida. Motores e inversores WEG sob encomenda.",
    lojas: ["2", "1"],
    esp: "2",
    icone: "fabrica",
    intro: [
      "Procurando WEG em Telêmaco Borba? A Casa Forte 2, a loja de rodovia da Casa Forte, na Rodovia do Papel, 445, trabalha com a linha WEG de comando e proteção de motores para indústria, manutenção e eletricistas.",
      "Contatores, disjuntores-motor, relés térmicos e chaves de partida WEG ficam na loja, ao lado de Siemens, Schneider Electric e Steck. Motores elétricos e inversores de frequência WEG são trazidos sob encomenda: envie o modelo, a potência e a tensão pelo WhatsApp da Loja 2 e a Casa Forte busca para você.",
    ],
    secoes: [
      { h: "Comando e proteção WEG", itens: ["Contatores de potência e auxiliares", "Disjuntores-motor", "Relés térmicos de sobrecarga", "Chaves de partida direta e estrela-triângulo", "Botoeiras e sinaleiros"] },
      { h: "Motores e inversores WEG sob encomenda", p: "Motores elétricos trifásicos e monofásicos e inversores de frequência WEG sob encomenda. Para orçar, informe a potência (cv ou kW), a tensão, o número de polos e a forma construtiva, ou mande uma foto da placa do motor." },
      { h: "Para completar o painel", itens: ["Cabos 0,6/1 kV e cabos de controle", "Quadros e caixas metálicas de comando", "Bornes, trilhos DIN e fontes 24 V", "Prensa-cabos e terminais", "Disjuntores, DR e DPS"] },
      { h: "Onde fica", p: "Casa Forte 2: Rodovia do Papel (PR-160), 445, Área 2, Telêmaco Borba – PR. Loja de rodovia, com estacionamento e acesso fácil para quem vem de outras cidades dos Campos Gerais. Abre às 7h, de segunda a sábado." },
    ],
    chaves: ["weg", "produtos weg", "motor weg", "motores weg", "inversor weg", "inversor de frequencia", "contator weg", "disjuntor motor", "rele termico", "chave de partida", "estrela triangulo", "motor eletrico", "loja de rodovia", "rodovia do papel", "pr-160", "loja 2"],
    faq: [
      { q: "Onde comprar WEG em Telêmaco Borba?", a: "Na Casa Forte 2, na Rodovia do Papel, 445, em Telêmaco Borba. A loja trabalha com a linha WEG de comando e proteção (contatores, disjuntores-motor, relés térmicos e chaves de partida)." },
      { q: "A Casa Forte vende motor WEG?", a: "Sim, sob encomenda. Motores elétricos e inversores de frequência WEG são encomendados para o cliente. Envie a potência, a tensão e os dados da placa pelo WhatsApp da Loja 2, (42) 3695-0013." },
      { q: "Qual o horário da Casa Forte 2?", a: "De segunda a sexta, das 7h às 18h, e aos sábados, das 7h às 13h." },
    ],
  },
  {
    slug: "ferramentas",
    curto: "Ferramentas",
    h1: "Ferramentas em Telêmaco Borba: Bosch, Makita, DeWalt, Stanley, Gedore, Irwin e mais",
    title: "Ferramentas em Telêmaco Borba – Bosch, Makita, DeWalt, Gedore | Casa Forte",
    desc: "Ferramentas elétricas e manuais em Telêmaco Borba: Bosch, Makita, DeWalt, Stanley, Gedore, Irwin, Tramontina, Worker e Vonder. Furadeiras, parafusadeiras, alicates, chaves e mais.",
    lojas: ["2", "1"],
    esp: "2",
    icone: "chave",
    intro: [
      "Ferramenta boa faz o serviço render. A Casa Forte tem ferramentas para o eletricista, o encanador, o marceneiro e a manutenção: manuais, elétricas, de medição e industriais.",
      "As duas lojas têm ferramentas, e a Loja 2, na Rodovia do Papel, é a especialista: ferramentas elétricas e manuais das grandes marcas, como Bosch, Makita, DeWalt, Stanley, Gedore, Irwin, Tramontina, Worker e Vonder.",
    ],
    secoes: [
      { h: "Ferramentas manuais", itens: ["Alicates universais, de corte, de bico e desencapadores", "Chaves de fenda, Philips, Torx e Allen", "Chaves combinadas, de boca e catraca", "Martelos, marretas e talhadeiras", "Arcos de serra, serrotes e estiletes", "Formões e grampos"] },
      { h: "Ferramentas para eletricista", itens: ["Alicate amperímetro e multímetro", "Testador e detector de tensão", "Passa-fio (guia)", "Alicates crimpadores", "Ferramentas isoladas 1000 V"] },
      { h: "Ferramentas elétricas", itens: ["Furadeiras e parafusadeiras", "Esmerilhadeiras (lixadeiras angulares)", "Serras", "Tupias e plainas", "Baterias e carregadores"] },
      { h: "Acessórios e medição", itens: ["Brocas para madeira, metal e concreto", "Discos de corte e de desbaste", "Serras copo", "Trenas, níveis e esquadros", "Bits e soquetes"] },
    ],
    chaves: ["gedore", "irwin", "dewalt", "tramontina", "vonder", "ferramenta", "ferramentas", "alicate", "chave", "furadeira", "parafusadeira", "esmerilhadeira", "lixadeira", "broca", "serra", "disco de corte", "multimetro", "alicate amperimetro", "trena", "nivel", "passa fio", "ferramenta industrial", "ferramenta isolada"],
    faq: [
      { q: "Onde comprar ferramentas em Telêmaco Borba?", a: "Na Casa Forte, nas duas lojas. A Loja 2, na Rodovia do Papel, 445, é a especialista em ferramentas elétricas e manuais, com marcas como Bosch, Makita, DeWalt, Stanley, Gedore, Irwin, Worker e Vonder." },
      { q: "Vocês têm ferramentas isoladas para eletricista?", a: "Sim. Temos ferramentas para eletricista, incluindo alicates, chaves isoladas, multímetros e alicates amperímetros." },
    ],
  },
  {
    slug: "epi",
    curto: "EPIs",
    h1: "EPIs em Telêmaco Borba: equipamentos de proteção individual",
    title: "EPI em Telêmaco Borba para Empresas e Obras – Luvas, Óculos, Capacete | Casa Forte",
    desc: "EPIs em Telêmaco Borba: luvas, óculos, protetores auriculares, máscaras, capacetes e equipamentos de proteção para obra, eletricista, marcenaria e empresas. Casa Forte.",
    lojas: ["1", "2"],
    icone: "capacete",
    intro: [
      "Segurança no trabalho também se compra na Casa Forte. Temos EPIs para obra, elétrica, marcenaria, manutenção e indústria.",
      "Empresas que compram EPI como material de uso e consumo podem enviar a lista direto para o vendedor.",
    ],
    secoes: [
      { h: "Proteção das mãos", itens: ["Luvas de vaqueta e de raspa", "Luvas nitrílicas e de látex", "Luvas tricotadas pigmentadas", "Luvas anticorte"] },
      { h: "Cabeça, olhos e ouvidos", itens: ["Capacetes e jugulares", "Óculos de proteção incolores e escuros", "Protetores faciais", "Protetores auriculares de inserção e tipo concha"] },
      { h: "Respiração e corpo", itens: ["Máscaras PFF1 e PFF2", "Respiradores", "Aventais", "Capas de chuva"] },
      { h: "EPI certo para cada serviço", p: "Para quem corta e lixa: óculos, protetor auricular e máscara contra poeira. Para obra: capacete, luvas e óculos. Para quem mexe com elétrica: luvas e ferramentas adequadas ao serviço. Empresas podem montar uma lista padrão de reposição e enviar para o vendedor." },
    ],
    chaves: ["epi", "epis", "luva", "luvas", "oculos", "protetor auricular", "abafador", "mascara", "pff2", "capacete", "seguranca do trabalho", "protecao"],
    faq: [
      { q: "Onde comprar EPI em Telêmaco Borba?", a: "Na Casa Forte. Para compras de empresas, envie a lista pelo WhatsApp da loja: Loja 1 (42) 3273-4880 ou Loja 2 (42) 3695-0013." },
    ],
  },
  {
    slug: "miudezas",
    curto: "Parafusos e fixação",
    h1: "Parafusos, buchas, fixação e miudezas em Telêmaco Borba",
    title: "Parafusos, Buchas e Fixação em Telêmaco Borba | Casa Forte",
    desc: "Parafusos em geral em Telêmaco Borba: sextavados, chipboard, drywall, autoatarraxantes, buchas, chumbadores, barras roscadas, porcas, arruelas, abraçadeiras, colas e vedantes.",
    lojas: ["1", "2"],
    icone: "parafuso",
    intro: [
      "Faltou a peça pequena que trava o serviço inteiro? A Casa Forte tem parafusos em geral e miudezas para terminar o trabalho no mesmo dia.",
    ],
    secoes: [
      { h: "Parafusos", itens: ["Parafusos sextavados", "Parafusos chipboard para madeira", "Parafusos para drywall", "Parafusos autoatarraxantes e autobrocantes", "Parafusos para telha", "Parafusos de máquina"] },
      { h: "Buchas e ancoragem", itens: ["Buchas de nylon (S6, S8, S10 e outras)", "Chumbadores e parabolts", "Barras roscadas (vergalhão)", "Porcas, arruelas e travas"] },
      { h: "Qual bucha usar?", p: "O número da bucha de nylon corresponde ao diâmetro da broca em milímetros: bucha 6 com broca de 6 mm, bucha 8 com broca de 8 mm, e assim por diante. Escolha o parafuso indicado para a bucha e, para cargas pesadas ou concreto, prefira chumbadores." },
      { h: "Utilidades", itens: ["Abraçadeiras de nylon (enforca-gato) e metálicas", "Fitas isolantes, adesivas e dupla face", "Silicone, espuma expansiva e vedantes", "Colas e adesivos", "Rebites e pregos"] },
    ],
    chaves: ["miudeza", "miudezas", "parafuso", "parafusos", "bucha", "buchas", "chumbador", "parabolt", "barra roscada", "porca", "arruela", "abracadeira", "enforca gato", "fixacao", "prego", "rebite", "silicone", "espuma expansiva"],
    faq: [
      { q: "Onde comprar parafusos e buchas em Telêmaco Borba?", a: "Na Casa Forte, que tem parafusos em geral, buchas, chumbadores, barras roscadas, abraçadeiras e miudezas." },
    ],
  },
  {
    slug: "hidraulica",
    curto: "Hidráulica",
    h1: "Material hidráulico em Telêmaco Borba",
    title: "Material Hidráulico em Telêmaco Borba – Tubos, Conexões, Registros | Casa Forte",
    desc: "Material hidráulico em Telêmaco Borba: tubos e conexões Tigre e Krona, registros, torneiras, chuveiros Lorenzetti e Zagonel, engates e veda-rosca. Casa Forte.",
    lojas: ["1", "2"],
    esp: "1",
    icone: "torneira",
    intro: [
      "Além da elétrica, a Casa Forte trabalha com hidráulica. Assim você resolve a elétrica e o encanamento da obra ou da reforma em um lugar só.",
    ],
    secoes: [
      { h: "Água fria", itens: ["Tubos e conexões de PVC soldável", "Tubos e conexões roscáveis", "Registros de gaveta e de pressão", "Adaptadores, luvas, joelhos e tês"] },
      { h: "Esgoto", itens: ["Tubos e conexões para esgoto", "Ralos e caixas sifonadas", "Sifões"] },
      { h: "Chuveiros e aquecimento", itens: ["Chuveiros e duchas elétricas Lorenzetti e Zagonel", "Resistências para chuveiro", "Torneiras elétricas"] },
      { h: "Metais e acessórios", itens: ["Torneiras", "Engates flexíveis", "Válvulas e boias", "Mangueiras", "Veda-rosca e adesivo para PVC"] },
      { h: "Soldável ou roscável?", p: "O PVC soldável é colado com adesivo próprio e é o mais usado nas instalações de água fria embutidas. O roscável é unido por rosca com veda-rosca e facilita a desmontagem, sendo comum em ligações aparentes, cavaletes e pontos de manutenção. Traga a medida do tubo (em milímetros ou polegadas) para acertar a conexão." },
    ],
    chaves: ["tigre", "krona", "lorenzetti", "zagonel", "chuveiro", "hidraulica", "cano", "tubo", "conexao", "registro", "torneira", "veda rosca", "encanamento", "agua", "esgoto", "pvc soldavel", "engate", "sifao", "ralo", "boia"],
    faq: [
      { q: "A Casa Forte vende material hidráulico?", a: "Sim, nas duas lojas, com tubos, conexões, registros, torneiras e acessórios de marcas como Tigre e Krona, e chuveiros Lorenzetti e Zagonel." },
    ],
  },
  {
    slug: "marcenaria",
    curto: "Marcenaria",
    h1: "Materiais para marcenaria em Telêmaco Borba",
    title: "Materiais para Marcenaria em Telêmaco Borba – Ferragens e LED | Casa Forte",
    desc: "Ferragens, dobradiças, corrediças, perfis e fitas LED, colas, serras, brocas e fixação para marceneiros em Telêmaco Borba. Preços no Catálogo do Marceneiro.",
    lojas: ["1", "2"],
    esp: "1",
    icone: "serrote",
    intro: [
      "A Casa Forte tem uma linha pensada para o marceneiro: ferragens, iluminação para móveis, colas, serras, brocas, fixação e EPIs.",
      "Os produtos e preços estão no Catálogo do Marceneiro, onde você monta o pedido e envia pelo WhatsApp.",
    ],
    secoes: [
      { h: "Ferragens", itens: ["Dobradiças com pistão (amortecedor)", "Corrediças telescópicas", "Pés e niveladores", "Puxadores e acessórios"] },
      { h: "Iluminação para móveis", itens: ["Perfis de alumínio para LED", "Fitas LED 12 V e 127 V", "Fontes, tomadas, fios e plugues"] },
      { h: "Corte, colagem e fixação", itens: ["Colas e químicos", "Serras e brocas", "Parafusos e fixação", "EPIs para a marcenaria"] },
    ],
    chaves: ["marcenaria", "marceneiro", "dobradica", "corredica", "ferragem", "cola", "moveis", "planejados", "puxador", "pe de plastico"],
    faq: [
      { q: "Onde o marceneiro compra ferragens e LED em Telêmaco Borba?", a: "Na Casa Forte. Os preços estão no Catálogo do Marceneiro: marceneiro.casafortetem.com.br, com pedido direto pelo WhatsApp." },
    ],
    extra: { texto: "108 produtos com preço e pedido direto no WhatsApp.", href: "https://marceneiro.casafortetem.com.br/", rotulo: "Abrir Catálogo do Marceneiro" },
  },
];

export const GUIAS: Guia[] = [
  {
    slug: "qual-bitola-de-fio",
    curto: "Qual bitola de fio usar",
    h1: "Qual bitola de fio usar? Guia rápido para tomada, iluminação e chuveiro",
    title: "Qual Bitola de Fio Usar? Tomada, Iluminação e Chuveiro | Guia Casa Forte",
    desc: "Guia de bitola de fio: 1,5 mm² para iluminação, 2,5 mm² para tomadas e cálculo próprio para chuveiro e ar-condicionado, conforme a NBR 5410. Casa Forte, Telêmaco Borba.",
    resumo: "Pela NBR 5410, circuitos de iluminação usam fio de no mínimo 1,5 mm² e circuitos de tomadas de uso geral usam no mínimo 2,5 mm². Chuveiro, forno, torneira elétrica e ar-condicionado pedem circuito exclusivo, com bitola calculada pela potência e pela distância.",
    secoes: [
      { h: "As seções mínimas da norma", itens: ["Iluminação: 1,5 mm²", "Tomadas de uso geral (TUG): 2,5 mm²", "Sinalização e comando: 0,5 mm²", "Iluminação e tomadas no mesmo circuito: 2,5 mm²"] },
      { h: "Aparelhos de maior potência", p: "Equipamentos acima de 10 A, como chuveiro, forno elétrico, torneira elétrica e ar-condicionado, precisam de tomada ou ponto de uso específico (TUE), com circuito próprio. A bitola depende da potência, da tensão (127 V ou 220 V) e do comprimento do circuito. É comum ver 4 mm² ou 6 mm² em chuveiros, mas quem define é o cálculo do eletricista ou o projeto." },
      { h: "A distância também conta", p: "Quanto mais longe do quadro, maior a queda de tensão. Em circuitos longos, como edículas, portões e galpões, a bitola costuma subir em relação ao mínimo da norma." },
      { h: "Cores e fio terra", p: "Use azul-claro para o neutro e verde ou verde-amarelo para o terra (condutor de proteção), que deve acompanhar os circuitos. As fases podem ser preto, vermelho, branco ou outra cor que não seja azul nem verde." },
      { h: "Na Casa Forte", p: "Temos cabo flexível de 1,5 a 6 mm² e bitolas maiores, em várias cores, por metro ou em rolo. Traga a lista do seu eletricista ou mande pelo WhatsApp." },
    ],
    faq: [
      { q: "Qual fio usar para tomada?", a: "Para tomadas de uso geral, o mínimo da NBR 5410 é 2,5 mm²." },
      { q: "Qual fio usar para iluminação?", a: "O mínimo da NBR 5410 para circuitos de iluminação é 1,5 mm²." },
      { q: "Qual fio usar para chuveiro?", a: "Depende da potência, da tensão e da distância até o quadro; costuma ficar entre 4 mm² e 10 mm². O chuveiro precisa de circuito exclusivo, calculado pelo eletricista." },
    ],
    linhas: ["cabos-eletricos", "disjuntores-e-protecao"],
  },
  {
    slug: "disjuntor-dr-dps",
    curto: "Disjuntor, DR e DPS",
    h1: "Disjuntor, DR e DPS: para que serve cada um e onde usar",
    title: "Disjuntor, DR e DPS: Diferença e Onde Usar | Guia Casa Forte",
    desc: "Entenda a diferença entre disjuntor, DR (diferencial residual) e DPS (protetor de surto), quando cada um é exigido pela NBR 5410 e como escolher. Casa Forte, Telêmaco Borba.",
    resumo: "O disjuntor protege os fios contra sobrecarga e curto-circuito. O DR protege as pessoas contra choque elétrico. O DPS protege os aparelhos contra surtos de tensão, como os causados por raios. Uma instalação segura usa os três.",
    secoes: [
      { h: "Disjuntor", p: "Desarma quando a corrente passa do limite do fio, evitando aquecimento e incêndio. A corrente do disjuntor (10 A, 16 A, 20 A, 25 A, 32 A...) é escolhida de acordo com a bitola do fio e a carga do circuito. A curva B é usada em cargas comuns e a curva C em cargas com partida mais forte, como motores." },
      { h: "DR (interruptor diferencial residual)", p: "Percebe a fuga de corrente para a terra, como quando alguém toma um choque, e desliga o circuito em milissegundos. Pela NBR 5410, o DR de 30 mA é exigido em circuitos que atendem banheiros, cozinhas, lavanderias, áreas de serviço, áreas externas e locais molhados. Pode ser instalado como DR geral ou por circuito." },
      { h: "DPS (dispositivo de proteção contra surtos)", p: "Desvia para o aterramento os picos de tensão que vêm da rede ou de descargas atmosféricas, protegendo televisores, computadores, portões eletrônicos e equipamentos. Precisa de um bom aterramento para funcionar." },
      { h: "Padrões DIN e NEMA", p: "O DIN (europeu) encaixa em trilho e é o padrão das instalações novas. O NEMA (americano) ainda é comum em quadros antigos. Leve uma foto do seu quadro para acertar na compra." },
    ],
    faq: [
      { q: "DR é obrigatório?", a: "Sim, pela NBR 5410 o DR de alta sensibilidade (30 mA) é exigido em circuitos de áreas molhadas e externas, entre outros casos." },
      { q: "O DPS precisa de aterramento?", a: "Sim. O DPS escoa o surto para o aterramento; sem ele, não protege." },
    ],
    linhas: ["disjuntores-e-protecao", "cabos-eletricos"],
  },
  {
    slug: "tipos-de-eletroduto",
    curto: "Tipos de eletroduto",
    h1: "Tipos de eletroduto: corrugado amarelo, laranja, PVC rígido, metálico e alumínio",
    title: "Tipos de Eletroduto: Amarelo, Laranja, PVC, Metálico e Alumínio | Guia Casa Forte",
    desc: "Qual eletroduto usar em parede, laje, piso, área externa e indústria: corrugado amarelo e laranja, PVC rígido, galvanizado, alumínio e PEAD. Guia Casa Forte, Telêmaco Borba.",
    resumo: "Em paredes, use o corrugado amarelo. Em lajes e pisos, o corrugado laranja reforçado. Em instalações aparentes, PVC rígido ou metálico com conduletes. Em indústrias e locais com esforço mecânico, eletroduto galvanizado ou de alumínio. Em redes enterradas, PEAD corrugado.",
    secoes: [
      { h: "Corrugado amarelo (leve)", p: "Flexível, para embutir em paredes de alvenaria e forros. Bitolas comuns: 1/2\" (20 mm), 3/4\" (25 mm) e 1\" (32 mm)." },
      { h: "Corrugado laranja (reforçado)", p: "Mais resistente ao esmagamento, para lajes, contrapisos e pisos, onde recebe o peso do concreto. Ambos seguem a NBR 15465." },
      { h: "PVC rígido", p: "Roscável ou soldável, para instalações aparentes e embutidas que pedem tubo reto. Usado com curvas, luvas e conduletes." },
      { h: "Metálico galvanizado e alumínio", p: "Para instalações aparentes com mais resistência mecânica: galpões, indústrias, garagens, fachadas e casas de máquinas. O alumínio é leve e resiste bem à corrosão." },
      { h: "PEAD e mangueiras de grande diâmetro", p: "Para redes subterrâneas e travessias, como entrada de energia enterrada e alimentação entre prédios." },
      { h: "Não superlote o eletroduto", p: "A NBR 5410 limita a ocupação do eletroduto pelos cabos (por exemplo, 40% da área para três ou mais condutores), para o cabo não esquentar e a passagem ser possível. Na dúvida, suba uma bitola." },
    ],
    faq: [
      { q: "Qual a diferença entre conduíte amarelo e laranja?", a: "O amarelo é leve, para paredes; o laranja é reforçado, para lajes e pisos." },
      { q: "Qual eletroduto usar em área externa?", a: "Em área externa aparente, prefira PVC rígido ou eletroduto metálico/alumínio com conduletes vedados." },
    ],
    linhas: ["eletrodutos-e-conduletes"],
  },
  {
    slug: "fotocelula-rele-fotoeletrico",
    curto: "Como funciona a fotocélula",
    h1: "Fotocélula (relé fotoelétrico): como funciona e como ligar",
    title: "Fotocélula: Como Funciona e Como Ligar o Relé Fotoelétrico | Guia Casa Forte",
    desc: "Como funciona a fotocélula (relé fotoelétrico) que acende a luz ao anoitecer, onde instalar, potência suportada e cores dos fios. Fotocélulas e refletores na Casa Forte, Telêmaco Borba.",
    resumo: "A fotocélula, ou relé fotoelétrico, tem um sensor de luz que liga a lâmpada quando escurece e desliga quando amanhece. É usada em muros, fachadas, portões, postes e refletores. Ela é ligada entre a rede e a lâmpada, como um interruptor automático.",
    secoes: [
      { h: "Como funciona", p: "O sensor mede a luz ambiente. Quando a claridade cai abaixo de um nível, o relé fecha o contato e a lâmpada acende; quando amanhece, o contato abre." },
      { h: "Onde instalar", p: "Com o sensor voltado para o céu, de preferência para o sul, longe da luz da própria lâmpada e de outras luzes que possam enganar o sensor." },
      { h: "Ligação", p: "Normalmente a fotocélula tem três fios: dois de alimentação (fase e neutro) e um de saída para a lâmpada. As cores variam por fabricante; siga o esquema impresso no produto. Confira a tensão (127 V, 220 V ou bivolt) e a potência máxima que ela suporta." },
      { h: "Modelos", p: "Fotocélula com base (para encaixe em braço de poste), fotocélula de sobrepor com fios, e refletores que já vêm com sensor." },
    ],
    faq: [
      { q: "Fotocélula funciona com lâmpada LED?", a: "Sim. Confira a potência máxima e a tensão da fotocélula e da lâmpada." },
      { q: "Por que a fotocélula fica piscando?", a: "Normalmente porque a luz da própria lâmpada está batendo no sensor. Mude a posição da fotocélula." },
    ],
    linhas: ["iluminacao-led"],
  },
];
