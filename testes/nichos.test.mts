import { test } from "node:test";
import assert from "node:assert/strict";
import { NICHOS, NICHOS_POR_ID, classificarNichos, nichosParaLigarFontes } from "../src/lib/nichos.ts";

const DEVEM_ENTRAR = [
  "Batedeira Planetária Mondial 700W 4L",
  "Kit 24 Bicos de Confeitar Inox + Saco de Confeitar",
  "Forma de Bolo Antiaderente 25cm Tramontina",
  "Jogo de Facas Tramontina 6 peças",
  "Balança de Cozinha Digital 10kg",
  "Fritadeira Air Fryer Philco 4L",
  "Chocolate Nobre Harald Melken 1kg",
  "Kit 5 Potes Herméticos de Vidro",
  // revisao: itens de cozinha que ficavam de fora
  "Pão-duro de Silicone",
  "Air-Fryer Mondial 4L",
  "Forno Micro Ondas Electrolux 20L",
  "Marmiteira Térmica Elétrica",
  "Cuscuzeira Alumínio 18cm",
  "Panificadora Britânia Multi Pane",
  "Escorredor de Louça Inox",
  "Abridor de Latas Inox",
  "Saca-Rolhas Profissional",
  "Cortador de Legumes Multifuncional",
  "Aparelho de Jantar 20 Peças",
  "Kit Confeiteiro 50 Peças",
  "Forma de Pizza Antiaderente 35cm",
  "Forma Antiaderente Tramontina Retangular",
  "Mini Processador Philco",
  "Conjunto de Potes Plásticos Tupperware",
  "Fogão 4 Bocas Atlas",
  "Garrafa Térmica 1L",
  "Faqueiro Inox 24 Peças",
  "Tábua de Carne de Madeira",
  "Máquina de Waffle Elétrica",
  "Granulado de Chocolate 500g",
  "Rolo de Acetato para Bolo 10cm",
  "Faca de Cozinha Santoku",
  "Centrífuga de Salada",
];

const NAO_DEVEM_ENTRAR = [
  "Sofá Retrátil 3 Lugares",
  "Ventilador de Mesa Arno 40cm",
  "Colchão Casal Molas Ensacadas",
  "Processador Ryzen 5 5600",
  "Forma de pagamento PIX desconto",
  "Aspirador Robô Wap",
  // revisao: falsos positivos reais
  "Tábua de Passar Roupa Mor",
  "Manta Waffle Casal",
  "Roupão Waffle Algodão",
  "Máquina de Cortar Cabelo Oster Classic 76",
  "Granulado Sanitário Pipicat para Gatos",
  "Óculos de Sol Ray-Ban Acetato",
  "Faca Tática Canivete Camping",
  "Centrífuga de Roupas Mueller",
  "Espátula para Massa Corrida 10cm",
  "Alicate Descascador de Fios",
  "Tijolo Refratário 6cm",
  "Forminhas de Areia Praia Infantil",
  "Tapete de Silicone Antiderrapante para Banheiro",
  "Travessa Rack de Teto Universal",
];

test("cozinha: produtos de cozinha e confeitaria entram", () => {
  for (const t of DEVEM_ENTRAR) assert.ok(classificarNichos(t).includes("cozinha"), t);
});

test("cozinha: casa em geral e tech ficam de fora", () => {
  for (const t of NAO_DEVEM_ENTRAR) assert.ok(!classificarNichos(t).includes("cozinha"), t);
});

test("nenhuma URL de fonte e compartilhada entre dois nichos", () => {
  // A oferta herda o nicho da fonte (grupos.ts › classificarOfertasPendentes).
  // URL repetida faria o ultimo nicho "roubar" a fonte do outro.
  const urls = NICHOS.flatMap((n) => n.fontes.map((f) => f.url));
  assert.equal(new Set(urls).size, urls.length);
});

test("cozinha existe e nao tem fonte propria", () => {
  assert.equal(NICHOS_POR_ID.get("cozinha")?.fontes.length, 0);
});

test("nichosParaLigarFontes: cozinha liga as fontes de casa", () => {
  assert.deepEqual(nichosParaLigarFontes(["cozinha"]), ["casa"]);
});

test("nichosParaLigarFontes: sem duplicar quando casa tambem foi escolhido", () => {
  assert.deepEqual(nichosParaLigarFontes(["cozinha", "casa"]), ["casa"]);
});

test("nichosParaLigarFontes: nicho normal passa direto e id invalido some", () => {
  assert.deepEqual(nichosParaLigarFontes(["pet", "xyz"]), ["pet"]);
});
