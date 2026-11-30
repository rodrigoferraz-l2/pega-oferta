// Catalogo de nichos: cada grupo escolhe os seus, cada oferta e classificada aqui.
// Palavra com "!" no fim so casa a palavra inteira (ex.: "pet!" nao pega "peteca").
// Sem "!", casa o comeco da palavra (ex.: "game" pega "gamer" e "games").

export interface FonteNicho {
  nome: string;
  url: string;
}

export interface Nicho {
  id: string;
  nome: string;
  palavras: string[];
  fontes: FonteNicho[];
  /**
   * Fontes que o nicho liga para garimpar, sem marcar as ofertas delas com este nicho:
   * so o titulo decide. Serve para nicho estreito que aproveita fonte de nicho mais largo
   * (ex.: Cozinha usa Eletroportateis, mas ventilador de la nao entra no grupo de cozinha).
   */
  garimpa?: FonteNicho[];
}

const promobit = (slug: string, nome: string): FonteNicho => ({
  nome: `Promobit · ${nome}`,
  url: `https://www.promobit.com.br/promocoes/${slug}/`,
});

export const NICHOS: Nicho[] = [
  {
    id: "tech",
    nome: "Tech & Informática",
    palavras: [
      "notebook", "pc!", "computador", "monitor", "ssd", "hd!", "placa de video", "placa mae", "processador",
      "ryzen", "intel", "memoria ram", "teclado", "mouse", "webcam", "roteador", "impressora", "fone",
      "headset", "earbud", "caixa de som", "soundbar", "tv!", "smart tv", "televis", "tablet", "ipad",
      "kindle", "smartwatch", "smartband", "apple watch", "carregador", "power bank", "cabo usb",
      "filtro de linha", "alexa", "echo dot", "projetor", "camera", "drone", "pendrive", "cartao de memoria",
      "water cooler", "gabinete", "fonte atx", "nobreak", "airpods", "jbl",
    ],
    fontes: [promobit("informatica", "Informática"), promobit("eletronicos-audio-e-video", "Eletrônicos, Áudio e Vídeo")],
  },
  {
    id: "celulares",
    nome: "Celulares",
    palavras: [
      "celular", "smartphone", "iphone", "galaxy", "motorola", "moto g", "xiaomi", "redmi", "poco!",
      "realme", "capinha", "capa para celular", "pelicula",
    ],
    fontes: [promobit("smartphones-tablets-e-telefones", "Celulares e Tablets")],
  },
  {
    id: "games",
    nome: "Games",
    palavras: [
      "game", "playstation", "ps4!", "ps5!", "xbox", "nintendo", "switch!", "console", "dualsense",
      "controle sem fio", "joystick", "steam", "jogo!", "jogos!",
    ],
    fontes: [promobit("games", "Games e Consoles")],
  },
  {
    id: "casa",
    nome: "Casa & Cozinha",
    palavras: [
      "airfryer", "air fryer", "fritadeira", "cafeteira", "liquidificador", "batedeira", "panela", "frigideira",
      "micro-ondas", "microondas", "geladeira", "refrigerador", "fogao", "cooktop", "forno", "aspirador",
      "robo aspirador", "ventilador", "ar condicionado", "ar-condicionado", "maquina de lavar", "lava e seca",
      "lava-louca", "jogo de cama", "lencol", "toalha", "travesseiro", "edredom", "colchao", "sofa", "cadeira",
      "mesa!", "tapete", "cortina", "luminaria", "faqueiro", "talheres", "pote", "garrafa termica", "chaleira",
      "sanduicheira", "mixer", "purificador", "ferro de passar",
    ],
    fontes: [
      promobit("eletrodomesticos", "Eletrodomésticos"),
      promobit("eletroportateis", "Eletroportáteis"),
      promobit("utensilios-domesticos", "Utensílios Domésticos"),
      promobit("cama-mesa-e-banho", "Cama, Mesa e Banho"),
      promobit("moveis-e-decoracao", "Móveis e Decoração"),
    ],
  },
  {
    // Nicho enxuto para grupo de cozinha/confeitaria (ex.: Bia Diário Gourmet).
    // Fica separado de "casa" para nao puxar sofa, colchao, ventilador etc.
    id: "cozinha",
    nome: "Cozinha & Culinária",
    palavras: [
      // Termos compostos de proposito: palavra solta ("tabua", "waffle", "acetato", "faca") puxa
      // tabua de passar, manta waffle, oculos de acetato, faca tatica. Casos em testes/nichos.test.mts.
      // normalizar() mantem o "-": por isso as variantes "pao-duro", "air-fryer", "saca-rolha".
      // eletroportateis e fogao
      "batedeira", "planetaria", "liquidificador", "mixer", "processador de alimentos", "multiprocessador",
      "mini processador", "air fryer", "air-fryer", "airfryer", "fritadeira", "cafeteira", "moedor de cafe",
      "chaleira", "sanduicheira", "grill!", "panela eletrica", "panela de pressao", "forno eletrico",
      "micro-ondas", "micro ondas", "microondas", "maquina de waffle", "waffleira", "pipoqueira", "espremedor",
      "centrifuga de salada", "centrifuga de alimentos", "centrifuga de frutas", "centrifuga de suco",
      "iogurteira", "maquina de pao", "panificadora", "cuscuzeira", "marmiteira", "fogao", "cooktop",
      "kitchenaid",
      // panelas, formas e mesa
      "panela", "frigideira", "cacarola", "wok!", "assadeira", "forma de bolo", "forma para bolo",
      "forma de silicone", "forma de pudim", "forma para pudim", "forma de cupcake", "forma de aro",
      "forma de pizza", "forma de pao", "forma de gelo", "forma antiaderente", "forma redonda",
      "forma retangular", "forma quadrada", "kit formas", "jogo de formas", "refratario de vidro",
      "refratarios de vidro", "jogo de refratarios", "marinex", "travessa de vidro", "travessa de porcelana",
      "travessa de servir", "travessa oval", "aparelho de jantar", "faqueiro", "le creuset", "brinox", "rochedo",
      // utensilios
      "faca de chef", "faca do chef", "faca de cozinha", "facas de cozinha", "faca para carne", "faca de pao",
      "faca santoku", "jogo de facas", "tabua de corte", "tabua de carne", "tabua de madeira", "tabua de frios",
      "tabua de vidro", "tabua de queijo", "fouet", "batedor de ovos", "espatula de silicone",
      "espatula de confeitar", "espatula culinaria", "espatula para bolo", "pao duro", "pao-duro", "escumadeira",
      "peneira", "ralador", "descascador de legumes", "descascador de batata", "cortador de legumes",
      "abridor de lata", "saca-rolha", "saca rolha", "escorredor de louca", "escorredor de macarrao",
      "rolo de massa", "boleador", "pinca culinaria", "colher medidora", "colheres medidoras",
      "xicara medidora", "copo medidor", "balanca de cozinha", "balanca culinaria", "termometro culinario",
      "termometro para alimentos", "mandoline", "fatiador", "utensilio de cozinha", "utensilios de cozinha",
      "utensilios de silicone", "kit utensilios", "oxo!",
      // confeitaria ("confeit" pega confeitar, confeitaria, confeiteiro)
      "confeit", "bailarina giratoria", "boleira", "suporte para bolo", "cortador de biscoito",
      "cortadores de biscoito", "forminha de papel", "forminhas de papel", "forminha para doce",
      "forminhas para doce", "forminha de cupcake", "forminhas de cupcake", "forminha de silicone",
      "forminhas de silicone", "corante alimenticio", "corante gel", "granulado de chocolate",
      "granulado colorido", "chocolate nobre", "chocolate em barra", "callebaut", "harald", "cacau em po",
      "fondant", "acetato para bolo", "rolo de acetato", "tapete de silicone culinario",
      "tapete de silicone para forno", "tapete culinario", "papel manteiga", "macarico culinario", "wilton",
      // armazenamento
      "pote hermetico", "potes hermeticos", "pote de vidro", "potes de vidro", "potes plasticos",
      "tupperware", "porta tempero", "porta temperos", "organizador de cozinha", "marmita", "garrafa termica",
      // da feat/nicho-cozinha (termos soltos de la viraram compostos: concha, chapa, tigela, avental, pegador)
      "caldeirao", "leiteira", "chapa bifeteira", "chapa para fogao", "grelha!", "torradeira", "sorveteira",
      "extrator de suco", "picador de alimentos", "picador de legumes", "picador de alho",
      "churrasqueira eletrica", "seladora a vacuo", "embaladora a vacuo", "pegador de massa",
      "pegador de salada", "pegador de carne", "pegador de alimentos", "colher de pau", "colher de silicone",
      "jarra medidora", "batedor manual", "pilao", "moedor de pimenta", "moedor de sal", "moedor de carne",
      "afiador de faca", "chaira", "tesoura de cozinha", "luva termica", "pano de prato", "avental de cozinha",
      "porta-tempero", "tigela de vidro", "tigela de inox", "tigela de porcelana", "jogo de tigelas", "saladeira",
      "concha de feijao", "concha de silicone", "concha de inox", "talheres", "panelux", "nutribullet",
    ],
    // fontes vazio de proposito: a oferta herda o nicho da fonte (classificarOfertasPendentes) e cada
    // URL guarda um nicho so. garimpa liga as fontes de "casa" sem trocar o nicho delas.
    fontes: [],
    garimpa: [
      promobit("eletroportateis", "Eletroportáteis"),
      promobit("utensilios-domesticos", "Utensílios Domésticos"),
    ],
  },
  {
    id: "beleza",
    nome: "Beleza & Cuidados",
    palavras: [
      "perfume", "eau de", "colonia", "maquiagem", "batom", "base liquida", "rimel", "mascara de cilios",
      "shampoo", "condicionador", "creme", "hidratante", "protetor solar", "skin care", "serum", "secador",
      "chapinha", "prancha", "escova rotativa", "barbeador", "aparador", "desodorante", "sabonete",
      "escova de dente", "creme dental", "boticario", "natura", "loreal", "nivea",
    ],
    fontes: [promobit("perfumes-e-beleza", "Perfumes e Beleza"), promobit("saude-e-higiene", "Saúde e Higiene")],
  },
  {
    id: "moda",
    nome: "Moda & Acessórios",
    palavras: [
      "camiseta", "camisa", "blusa", "calca", "bermuda", "short", "vestido", "saia", "tenis", "sapato",
      "sandalia", "chinelo", "bota!", "bolsa", "mochila", "carteira", "relogio", "jaqueta", "moletom",
      "casaco", "cueca", "calcinha", "sutia", "meia!", "meias!", "lingerie", "oculos", "bone!", "pijama",
      "nike", "adidas", "puma", "olympikus", "havaianas",
    ],
    fontes: [
      promobit("moda-e-calcados-femininos", "Moda Feminina"),
      promobit("moda-e-calcados-masculinos", "Moda Masculina"),
      promobit("relogios-e-joias", "Relógios e Joias"),
    ],
  },
  {
    id: "fitness",
    nome: "Fitness & Suplementos",
    palavras: [
      "whey", "creatina", "suplemento", "pre-treino", "pre treino", "bcaa", "colageno", "proteina", "barra de proteina",
      "termogenico", "academia", "halter", "anilha", "kettlebell", "elastico de treino", "tapete de yoga",
      "yoga", "bicicleta", "bike!", "corrida", "esteira eletrica", "squeeze", "growth", "max titanium",
      "integralmedica",
    ],
    fontes: [promobit("suplementos-e-fitness", "Suplementos e Fitness"), promobit("esporte-e-lazer", "Esporte e Lazer")],
  },
  {
    id: "bebes",
    nome: "Bebês & Crianças",
    palavras: [
      "bebe", "fralda", "pampers", "huggies", "infantil", "crianca", "brinquedo", "lego", "boneca", "barbie",
      "hot wheels", "carrinho de bebe", "mamadeira", "chupeta", "lenco umedecido", "berco", "cadeirinha",
      "fisher-price", "mega bloks",
    ],
    fontes: [promobit("bebes-e-criancas", "Bebês e Crianças"), promobit("brinquedos-e-hobbies", "Brinquedos")],
  },
  {
    id: "pet",
    nome: "Pet",
    palavras: [
      "pet!", "pets!", "cachorro", "cao!", "caes!", "gato!", "gatos!", "racao", "areia sanitaria", "coleira",
      "peitoral", "petisco", "arranhador", "comedouro", "golden", "premier pet", "pedigree", "whiskas",
    ],
    fontes: [promobit("petshop", "Pet Shop")],
  },
  {
    id: "mercado",
    nome: "Mercado & Bebidas",
    palavras: [
      "biscoito", "bolacha", "cafe!", "capsula", "chocolate", "cerveja", "vinho", "vodka", "whisky", "gin!",
      "refrigerante", "leite", "arroz", "feijao", "azeite", "acucar", "sabao", "lava roupas", "detergente",
      "papel higienico", "amaciante", "nescau", "nescafe", "oreo", "heineken",
    ],
    fontes: [promobit("supermercado-e-delivery", "Supermercado"), promobit("bebidas", "Bebidas")],
  },
  {
    id: "ferramentas",
    nome: "Ferramentas & Reforma",
    palavras: [
      "furadeira", "parafusadeira", "martelete", "serra!", "esmerilhadeira", "ferramenta", "jogo de chaves",
      "lavadora de alta pressao", "wap", "torneira", "chuveiro", "jardim", "mangueira", "bosch", "makita",
      "dewalt", "black+decker", "tramontina",
    ],
    fontes: [promobit("ferramentas-e-jardim", "Ferramentas e Jardim"), promobit("casa-e-construcao", "Casa e Construção")],
  },
  {
    id: "auto",
    nome: "Carro & Moto",
    palavras: ["pneu", "carro", "moto!", "automotivo", "oleo de motor", "capacete", "som automotivo", "calibrador", "aspirador automotivo"],
    fontes: [promobit("pecas-e-acessorios-para-automoveis", "Carro e Moto")],
  },
  {
    id: "livros",
    nome: "Livros",
    palavras: ["livro", "ebook", "e-book", "box!", "hq!", "manga!", "colecao"],
    fontes: [promobit("livros-ebooks-e-ereaders", "Livros e eBooks")],
  },
  {
    id: "viagem",
    nome: "Viagem",
    palavras: ["passagem", "passagens", "hotel", "hospedagem", "viagem", "mala de viagem", "pacote", "voo!", "voos!", "milhas"],
    fontes: [promobit("viagem", "Viagem")],
  },
];

/** Fontes de varios nichos ao mesmo tempo (cada oferta e classificada pelo titulo). */
export const FONTES_GERAIS: FonteNicho[] = [
  { nome: "Pechinchou · Ofertas do Dia", url: "https://www.pechinchou.com.br/" },
];

export const NICHOS_POR_ID = new Map(NICHOS.map((n) => [n.id, n]));

function normalizar(texto: string): string {
  return ` ${texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9+\-]+/g, " ")} `;
}

const PADROES = NICHOS.map((n) => ({
  id: n.id,
  testes: n.palavras.map((p) => {
    const inteira = p.endsWith("!");
    const termo = normalizar(inteira ? p.slice(0, -1) : p).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(inteira ? ` ${termo} ` : ` ${termo}`);
  }),
}));

/** Descobre os nichos de uma oferta pelo titulo (pode ser mais de um). */
export function classificarNichos(titulo: string): string[] {
  const t = normalizar(titulo);
  return PADROES.filter((p) => p.testes.some((re) => re.test(t))).map((p) => p.id);
}

export function lerListaNichos(valor: string | null | undefined): string[] {
  return (valor || "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => NICHOS_POR_ID.has(s));
}
