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
];

const NAO_DEVEM_ENTRAR = [
  "Sofá Retrátil 3 Lugares",
  "Ventilador de Mesa Arno 40cm",
  "Colchão Casal Molas Ensacadas",
  "Processador Ryzen 5 5600",
  "Forma de pagamento PIX desconto",
  "Aspirador Robô Wap",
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
