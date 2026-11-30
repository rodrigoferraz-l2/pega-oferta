# Grupo de Ofertas "Bia Diário Gourmet" — Plano de Implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Colocar no ar um grupo de ofertas no WhatsApp com a curadoria da @biadiariogourmet (cozinha e confeitaria, Recife), rodando sozinho no pega-oferta com links de afiliado.

**Architecture:** Fork do `matheusmongarde/pega-oferta` com um nicho novo, "Cozinha & Culinária" (`id: "cozinha"`), que classifica as ofertas só pelo título e pega emprestadas as fontes do nicho `casa`. O sistema roda numa VPS (pm2 + Caddy) com um número de WhatsApp dedicado. O grupo filtra só o nicho `cozinha` e começa em modo teste.

**Tech Stack:** Next.js 15, Node 22.5+ (`node:sqlite`, `node:test` com `--experimental-strip-types`), Baileys (WhatsApp por QR), pm2, Caddy.

---

## Nota de execução (30/11)

A Parte A foi executada e depois juntada com a branch `feat/nicho-cozinha` do Rodrigo, que já existia no fork. Resultado na branch `nicho-cozinha`:
- **A2 foi substituída pelo desenho da `feat/nicho-cozinha`:** o campo `garimpa` no nicho, com o loop correspondente em `ligarFontesDosNichos`. Ele liga só Eletroportáteis e Utensílios Domésticos e não troca o nicho delas. Saíram `fontesDe` e `nichosParaLigarFontes`, e a linha 293 de `grupos.ts` voltou a ser a do upstream.
- O nicho se chama "Cozinha & Culinária" e tem cor na tela de Fontes.
- A lista de palavras junta as duas versões. Os termos soltos viraram compostos, e cada caso está em `testes/nichos.test.mts`.

## Estado atual (ponto de partida)

- O repositório foi clonado e `src/lib/nichos.ts` já tem o nicho `cozinha`, que é o conteúdo do `nicho-cozinha.patch`. Ainda não foi commitado.
- O nicho `cozinha` tem `fontes: []` **de propósito**. A oferta herda o nicho da fonte (`src/lib/grupos.ts`, `classificarOfertasPendentes`, linhas ~341-357), e cada URL de fonte guarda um nicho só (`ligarFontesDosNichos`, linhas ~313-338). Se as fontes de Eletroportáteis fossem reaproveitadas, todo ventilador que viesse dali seria marcado como `cozinha`.
- **Furo que este plano fecha (Tarefa A2):** ao salvar um grupo com o nicho `cozinha`, `src/lib/grupos.ts:293` chama `ligarFontesDosNichos(["cozinha"])`, que não liga nada porque `fontes` está vazio. O grupo ficaria sem ofertas novas se as fontes de `casa` estiverem desligadas.

## Decisões em aberto (resolver antes da Parte B)

| # | Decisão | Opções | Padrão sugerido |
|---|---------|--------|-----------------|
| D1 | De quem são as contas de afiliado | **Decidido (30/11): do Rodrigo** | — |
| D2 | Número do WhatsApp que dispara | **Decidido (30/11): chip novo dedicado (eSIM pré-pago)**, nem o pessoal nem o Business atual | Segunda conta no WhatsApp comum do iPhone, ou Android reserva sempre no Wi-Fi |
| D3 | Onde roda | PC do Rodrigo / VPS | VPS (o WhatsApp precisa de máquina ligada 24h) |
| D4 | Nome do grupo | 10 opções enviadas em 30/11 | aguardando escolha |

## Mapa de arquivos

| Arquivo | Ação | Responsabilidade |
|---|---|---|
| `src/lib/nichos.ts` | Modificar | Nicho `cozinha`, campo `fontesDe` e função pura `nichosParaLigarFontes` |
| `src/lib/grupos.ts:3,293` | Modificar | Ligar as fontes emprestadas ao salvar o nicho do grupo |
| `testes/nichos.test.mts` | Criar | Testes do nicho (`.mts` fica fora do `include` do tsconfig, então o import com `.ts` não quebra o `typecheck`) |
| `package.json` | Modificar | Script `npm test` |

---

## Parte A — Código (TDD)

### Tarefa A1: Fixar o comportamento do nicho `cozinha` em testes

**Files:**
- Create: `testes/nichos.test.mts`
- Modify: `package.json` (bloco `scripts`)

- [ ] **Step 1: Criar a branch**

```bash
cd pega-oferta
git checkout -b nicho-cozinha
```

- [ ] **Step 2: Escrever os testes**

`testes/nichos.test.mts`:

```ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { NICHOS, NICHOS_POR_ID, classificarNichos } from "../src/lib/nichos.ts";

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
```

- [ ] **Step 3: Adicionar o script de teste**

Em `package.json`, dentro de `"scripts"`, depois de `"typecheck"`:

```json
    "typecheck": "tsc --noEmit",
    "test": "node --experimental-strip-types --test testes/*.test.mts"
```

- [ ] **Step 4: Rodar**

Run: `npm test`
Expected: `# pass 4` e `# fail 0`. O nicho já está no working tree, então aqui o teste trava o comportamento, e não é o ciclo vermelho → verde. Para conferir que o teste morde de verdade: troque temporariamente `fontes: []` por `fontes: [promobit("eletroportateis", "Eletroportáteis")]`, rode e confirme que o teste 3 falha. Depois desfaça.

- [ ] **Step 5: Commit**

```bash
git add src/lib/nichos.ts testes/nichos.test.mts package.json
git commit -m "feat(nichos): nicho Cozinha & Culinária classificado so pelo titulo"
```

### Tarefa A2: Nicho `cozinha` liga as fontes de `casa` sem roubar o nicho delas

**Files:**
- Modify: `src/lib/nichos.ts` (interface `Nicho`, bloco `cozinha` e nova função no fim do arquivo)
- Modify: `src/lib/grupos.ts:3` (import) e `src/lib/grupos.ts:293`
- Test: `testes/nichos.test.mts`

- [ ] **Step 1: Escrever o teste que falha**

Acrescentar em `testes/nichos.test.mts`. Ajuste o import da linha 3 para incluir `nichosParaLigarFontes`:

```ts
import { NICHOS, NICHOS_POR_ID, classificarNichos, nichosParaLigarFontes } from "../src/lib/nichos.ts";
```

E no fim do arquivo:

```ts
test("nichosParaLigarFontes: cozinha liga as fontes de casa", () => {
  assert.deepEqual(nichosParaLigarFontes(["cozinha"]), ["casa"]);
});

test("nichosParaLigarFontes: sem duplicar quando casa tambem foi escolhido", () => {
  assert.deepEqual(nichosParaLigarFontes(["cozinha", "casa"]), ["casa"]);
});

test("nichosParaLigarFontes: nicho normal passa direto e id invalido some", () => {
  assert.deepEqual(nichosParaLigarFontes(["pet", "xyz"]), ["pet"]);
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npm test`
Expected: FAIL com `SyntaxError: The requested module '../src/lib/nichos.ts' does not provide an export named 'nichosParaLigarFontes'`.

- [ ] **Step 3: Implementar em `src/lib/nichos.ts`**

Na interface `Nicho`, depois de `fontes: FonteNicho[];`:

```ts
  /** Usa as fontes de outro nicho (sem trocar o nicho delas). Ex.: cozinha -> casa. */
  fontesDe?: string;
```

No bloco `cozinha`, logo abaixo de `fontes: [],`:

```ts
    fontesDe: "casa",
```

No fim do arquivo:

```ts
/** Quais nichos precisam ter as fontes ligadas para um grupo com estes nichos. */
export function nichosParaLigarFontes(ids: string[]): string[] {
  const saida = new Set<string>();
  for (const id of ids) {
    const nicho = NICHOS_POR_ID.get(id);
    if (!nicho) continue;
    saida.add(nicho.fontesDe && NICHOS_POR_ID.has(nicho.fontesDe) ? nicho.fontesDe : id);
  }
  return Array.from(saida);
}
```

- [ ] **Step 4: Usar em `src/lib/grupos.ts`**

Linha 3:

```ts
import { FONTES_GERAIS, NICHOS, NICHOS_POR_ID, classificarNichos, lerListaNichos, nichosParaLigarFontes } from "./nichos";
```

Linha 293:

```ts
  if (parcial.nichos !== undefined) ligarFontesDosNichos(nichosParaLigarFontes(novo.nichos));
```

Não mexa na linha 126 (`ligarFontesDosNichos(NICHOS.map(...))`): como `cozinha` tem `fontes: []`, ela é um no-op para esse nicho.

- [ ] **Step 5: Rodar testes e typecheck**

```bash
npm test
npm install && npm run typecheck
```

Expected: `# pass 7`, `# fail 0`, e o `tsc` sem erros.

- [ ] **Step 6: Commit**

```bash
git add src/lib/nichos.ts src/lib/grupos.ts testes/nichos.test.mts
git commit -m "feat(grupos): nicho cozinha liga as fontes de casa sem trocar o nicho delas"
```

### Tarefa A3: Publicar o fork

- [ ] **Step 1:** Criar o fork `rodrigoferraz-l2/pega-oferta` no GitHub. **Pedir confirmação ao Rodrigo antes**, porque publica código.
- [ ] **Step 2:**

```bash
git remote add fork https://github.com/rodrigoferraz-l2/pega-oferta.git
git push -u fork nicho-cozinha
```

- [ ] **Step 3:** Pra receber as correções do autor depois: `git remote add upstream https://github.com/matheusmongarde/pega-oferta.git`, depois `git fetch upstream && git merge upstream/main` e `npm test` antes de cada deploy.

---

## Parte B — Operação (checklist com verificação)

Pré-requisito: D1 a D4 decididas. Cada tarefa termina com uma verificação objetiva.

### Tarefa B1: Subir na VPS

- [ ] Ubuntu 22.04+ com 1 GB de RAM ou mais. Instalar o Node 22 LTS (`node -v` ≥ 22.5).
- [ ] Rodar `git clone -b nicho-cozinha https://github.com/rodrigoferraz-l2/pega-oferta.git && cd pega-oferta && ./instalar.sh`
- [ ] Rodar `cp .env.example .env` e colocar o domínio em `NEXT_PUBLIC_APP_URL` (ex.: `https://ofertas.<dominio>`)
- [ ] Rodar `npm i -g pm2 && pm2 start "npm run producao" --name pega-oferta && pm2 save && pm2 startup`
- [ ] Configurar o Caddy (`/etc/caddy/Caddyfile`): `ofertas.<dominio> { reverse_proxy 127.0.0.1:3000 }`
- [ ] Rodar `sudo ufw deny 3000`
- [ ] **Verificar:** a URL HTTPS abre a tela de login, e `curl -I http://<ip>:3000` de fora falha.

### Tarefa B2: Conta e WhatsApp

- [ ] Em `/instalar`, criar a conta do painel com senha forte (vai pro gerenciador de senhas).
- [ ] Conectar o número de D2 pelo QR code.
- [ ] Criar o grupo do WhatsApp com o nome de D4, com o número dedicado como admin e a Bia como admin. Descrição: o que o grupo é, a frequência de ofertas e "links com comissão, sem custo pra você".
- [ ] **Verificar:** em Conexões, o número aparece como conectado e o grupo aparece em Meus Grupos.

### Tarefa B3: Contas de afiliado (D1)

- [ ] **Mercado Livre:** colar o link longo do Gerador de Links (precisa de `matt_word=` **e** `matt_tool=`).
- [ ] **Amazon:** tag `xxxx-20`.
- [ ] **Shopee:** AppID + Secret da Open API.
- [ ] **Verificar:** colar um link qualquer de cada loja no extrator ou na troca de link e confirmar que ele sai com a tag certa. Nenhuma oferta pode aparecer com o motivo "Link sem a sua tag de afiliado".

### Tarefa B4: Marca "Bia Diário Gourmet"

- [ ] **Nicho:** só `Cozinha & Culinária`.
- [ ] **Palavras bloqueadas:** `ventilador, aspirador, colchao, sofa, ferramenta, furadeira, ar condicionado, audio, behringer, mesa de som, parede, textura, tatica, canivete`. As 6 últimas cobrem falsos positivos conhecidos de "mixer" (mixer de áudio) e "rolo de massa" (rolo de textura para parede), que a revisão aceitou manter no nicho porque os termos compostos perderiam muitos produtos bons.
- [ ] **Modelo de mensagem:**

```
🍰 *{{titulo}}*

{{bloco_preco}}
{{bloco_cupom}}
🛒 {{loja}}: {{link}}

_Achadinho da {{marca}}_
```

- [ ] **Verificar:** a prévia em balão mostra o rodapé com "Bia Diário Gourmet" e o preço formatado.

### Tarefa B5: Fontes

- [ ] Ler e aceitar os termos das fontes de terceiros.
- [ ] Ligar Promobit Eletroportáteis, Utensílios Domésticos (nicho `casa`) e Pechinchou.
- [ ] Salvar o grupo com `cozinha` liga sozinho Eletroportáteis e Utensílios (via `garimpa`), sem trocar o nicho delas. Se uma delas for desligada à mão, o próximo save do grupo religa.
- [ ] **Monitor de Preço:** cadastrar os 10 itens que a Bia usa de verdade nas receitas (batedeira, formas, bicos, balança, chocolate) com o preço-alvo. Isso é a curadoria autêntica dela.
- [ ] **Espelho (opcional):** só grupos de cozinha que permitam.
- [ ] **Verificar:** em Ofertas, depois de "Sincronizar agora", aparecem ofertas novas, e as de cozinha estão marcadas com o nicho `cozinha`.

### Tarefa B6: Configurar o grupo em modo teste (48h)

- [ ] **Configurar o grupo:** nicho `Cozinha & Culinária`, desconto mínimo de 20%, lojas Mercado Livre, Amazon e Shopee, preço mínimo de R$ 15.
- [ ] **Ritmo:** 1 oferta a cada 45 min, janela das 08:00 às 22:00 (cerca de 18 por dia). O artigo de referência mostra que excesso de ofertas é o que mais faz gente sair.
- [ ] Deixar o **modo teste LIGADO** e o envio automático **Ligado**.
- [ ] Depois de 48h, revisar a Esteira:
  - Em **Enviadas (simuladas)**, contar os falsos positivos (oferta fora do tema). Cada um vira palavra bloqueada (B4) ou um caso em `NAO_DEVEM_ENTRAR` com ajuste em `nichos.ts` (volta para a Parte A com TDD).
  - Em **Não combinaram**, contar as ofertas boas barradas. Cada uma vira palavra nova + caso em `DEVEM_ENTRAR`.
- [ ] **Verificar:** menos de 1 em cada 10 ofertas simuladas fora do tema, e pelo menos 10 ofertas boas por dia na fila.

### Tarefa B7: Ir pro ar

- [ ] Desligar o modo teste.
- [ ] A Bia anuncia nos stories, coloca o link na bio e fixa um post: "grupo de achadinhos de cozinha que eu uso".
- [ ] Ligar os **Pedidos VIP** pra quem pedir produto no privado.
- [ ] **Verificar:** a primeira oferta real chega no grupo com link de afiliado funcionando (clicar e checar a tag na URL final).

### Tarefa B8: Crescimento e conta (a partir da semana 2)

O perfil tem cerca de 50 seguidores, então o crescimento vem de tráfego pago: anúncio no Meta, landing page e depois o link do grupo.

- [ ] Montar uma landing page simples (1 tela, foto da Bia, 3 exemplos de achadinho, botão do grupo).
- [ ] Rodar um teste de anúncio com orçamento pequeno e fixo, segmentado em Recife/PE e com interesse em confeitaria e receitas.
- [ ] Conta semanal, igual à do artigo de referência:
  - comissão por membro por mês = comissão do mês ÷ membros
  - custo por membro que fica = custo por lead ÷ taxa de quem fica
  - payback em meses = custo por membro que fica ÷ comissão por membro por mês
  - descontar uns 13% da comissão por cancelamento e devolução, e lembrar que a comissão cai 1 a 2 meses depois da venda
- [ ] **Regra de escala:** só aumentar o orçamento se o payback for de 3 meses ou menos.

---

## Fora de escopo (YAGNI)

- Telegram e vitrine pública: dá pra ligar depois, sem código.
- Dashboard próprio de métricas: usar o painel do pega-oferta mais os relatórios de afiliado até o grupo passar de uns 1.000 membros.
- Segundo número de WhatsApp: só quando o grupo lotar (aí entra o link redirecionador).
