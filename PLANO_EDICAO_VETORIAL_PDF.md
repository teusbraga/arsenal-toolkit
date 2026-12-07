# Plano de Implementação: Edição Vetorial Fiel de Texto em PDF (Preservando a Fonte Original)

> **Backpack Tools** · Módulo: Editor de PDF (`pdf-edit.view.ts` + `pdf.service.ts`)  
> **Ambiente:** 100% Client-Side / Web / PWA (Desktop & Mobile)  
> **Status:** Especificação pronta para execução

---

## 0. Preparação (Graphify)

Este projeto ainda **não possui** o grafo `graphify-out/` gerado.  
Ao abrir a nova conversa no workspace do **BP Tools**, execute primeiro no chat:

```text
/graphify
```

*(Opcional: para também gerar a wiki navegável de comunidades do código, use `/graphify . --wiki`.)*  
Isso criará `graphify-out/` com o mapa completo de dependências entre `pdf-edit.view.ts`, `pdf.service.ts` e o restante do app.

---

## 1. Problema Atual

Atualmente, [`PdfService.applyEdits`](src/features/pdf/pdf.service.ts) realiza um "remendo visual":
1. Desenha um retângulo (`page.drawRectangle`) com a cor amostrada do fundo para cobrir o texto antigo.
2. Desenha o texto novo por cima (`page.drawText`) usando apenas uma das 3 fontes padrão do PDF (`StandardFonts.Helvetica`, `TimesRoman` ou `Courier`).

**Consequências:**
- PDFs com fontes proprietárias ou embutidas em subset (ex.: `LatamSans-Regular`, `Calibri`, `Roboto`, etc., codificadas como `Type0 / Identity-H`) perdem a tipografia original.
- O texto antigo continua existindo oculto por baixo do retângulo no stream do PDF.

---

## 2. Objetivo

Implementar um **Motor de Substituição Vetorial Direta** em TypeScript (usando o próprio `pdf-lib`, 100% no navegador, sem backend ou Python), capaz de:
- Substituir textos nativos editados diretamente no *content stream* da página.
- Reutilizar a **mesma fonte embutida** do PDF original, mantendo tamanho, peso, cor, alinhamento e kerning idênticos.
- Remover o texto antigo de verdade do stream do PDF.
- Manter um **fallback automático e seguro** para o método atual (retângulo + `drawText`) quando a edição não puder ser feita diretamente no stream.

---

## 3. Como Funciona a Técnica (Passo a Passo)

### Etapa A — Leitura das Fontes da Página e `/ToUnicode` CMap
Para cada página modificada via `PDFDocument.load(buffer.slice(0))`:
1. Acessar o dicionário de fontes da página: `page.node.Resources()?.lookup(PDFName.of('Font'))`.
2. Para cada entrada de fonte (`/F1`, `/F2`, etc.):
   - Verificar o `/Subtype` (`Type0` / `TrueType` / `Type1`) e `/Encoding` (`Identity-H`, `WinAnsiEncoding`, etc.).
   - Se houver `/ToUnicode`, decodificar o stream usando `decodePDFRawStream` (já disponível internamente no `pdf-lib`).
   - Fazer o parse das seções `beginbfchar ... endbfchar` e `beginbfrange ... endbfrange` para construir dois mapas:
     - `cidToUnicode`: para ler/confirmar o texto presente no stream.
     - `unicodeToCid`: para converter o novo texto digitado pelo usuário de volta nos códigos de glifo (CIDs) daquela fonte subset.

### Etapa B — Decodificação e Localização no Content Stream
1. Obter os streams de conteúdo da página (`page.node.Contents()` — pode ser um único `PDFRawStream` ou um `PDFArray` de streams).
2. Decodificar os bytes com `decodePDFRawStream(stream).decode()` para string/Uint8Array.
3. Percorrer os blocos de texto (`BT ... ET`) rastreando:
   - Fonte ativa (`Tf`, ex.: `/F1 8.025 Tf`).
   - Matriz/posição de texto (`Tm`, `Td`, `TD`, `T*`) para cruzar com as coordenadas da `NativeTextLine` editada na UI.
   - Operadores de desenho de texto: `Tj` (string simples) e `TJ` (array com ajustes de kerning, ex.: `[(\x00\x15)-37.38 (\x00\x16)...] TJ`).

### Etapa C — Substituição Cirúrgica no Stream
Quando uma `NativeTextLine` existente teve seu texto alterado:
1. Verificar qual fonte (`Tf`) e quais operadores `Tj`/`TJ` correspondem ao texto original (validando texto + posição aproximada `(x, y)`).
2. Conferir se **todos os caracteres** do novo texto existem no `unicodeToCid` daquela fonte (ou na codificação `WinAnsi` se for fonte simples).
3. **Se todos os caracteres existirem no subset:**
   - Recodificar o novo texto usando os CIDs da fonte original (preservando o formato de 2 bytes big-endian `<XXXX>` ou `(...)` usado no operador original e preservando o espaçamento/kerning padrão entre glifos).
   - Substituir o operador `Tj`/`TJ` no content stream.
   - Recompactar o stream com `pdf.context.flateStream(...)` e atualizar a referência na página (`PDFPage.node`).
   - **Não** gerar retângulo de máscara nem `drawText` para esse item.
4. **Se algum caractere NÃO existir no subset** (ex.: usuário digitou uma letra/símbolo que nunca apareceu no PDF original) ou se for um texto novo inserido em área vazia:
   - Acionar o **fallback atual** (retângulo da cor amostrada pelo conta-gotas + `page.drawText`), garantindo que a edição nunca falhe.

---

## 4. Pontos de Integração no Código

1. **Novo serviço modular (recomendado):** `src/features/pdf/pdf-vector-patch.service.ts`
   - Parser de `/ToUnicode` CMap (`beginbfchar` / `beginbfrange`).
   - Decodificador e localizador de operadores `BT ... ET` (`Tf`, `Tm`, `Td`, `Tj`, `TJ`).
   - Aplicador de patch no content stream com recompactação `flateStream`.
2. **`src/features/pdf/pdf-edit.view.ts`:**
   - Na interface `NativeTextLine` e no momento de gerar `editsForService`, enviar também os metadados originais da linha editada (`originalText`, `x`, `y`, `fontSize`) quando um texto nativo for modificado, para que o serviço tente primeiro o patch vetorial direto.
3. **`src/features/pdf/pdf.service.ts`:**
   - Em `applyEdits`, processar primeiro os patches vetoriais diretos na página; os itens que retornarem `patched: false` (fallback) seguem pelo fluxo atual de `drawRectangle` + `drawText`.

---

## 5. Regras Obrigatórias e Cuidados Técnicos

- **Regra do `GEMINI.md` (Detached ArrayBuffer):** Sempre usar `buffer.slice(0)` antes de passar qualquer `ArrayBuffer` para `pdfjsLib` ou `PDFDocument.load`.
- **Compatibilidade Mobile / iOS Safari:** Evitar APIs experimentais recentes de JS (como `Map.prototype.getOrInsertComputed`, já corrigido no commit `72e1e57`). Usar apenas estruturas padrão ES2020/TS.
- **Preservação de Streams binários:** Em PDFs com fontes `Identity-H` em notação literal `(...)` em vez de hex `<...>`, bytes como `\x00`, `\x0a` (`\n`), `\x0d` (`\r`), `\(`, `\)`, `\\` precisam de escape adequado ou conversão segura para string hexadecimal `<00130015...>`, que é 100% válida pela especificação PDF em qualquer operador `Tj`/`TJ` e elimina problemas com bytes binários/newlines.

---

## 6. Critérios de Validação

1. `npm run build` (`tsc && vite build`) passando sem erros.
2. Teste prático no navegador com um PDF que possua fonte embutida subset (`Type0 / Identity-H`), alterando uma data ou valor usando apenas dígitos/letras já presentes no documento:
   - Visualmente, a fonte do texto alterado deve ser **idêntica** à original.
   - Ao selecionar/copiar o texto no PDF salvo (ou extrair via `pdfjs`), apenas o texto novo deve existir (sem o texto antigo oculto por baixo).
3. Teste de fallback: alterar um texto inserindo um caractere inédito no PDF (ex.: `@` ou `§` inexistente no subset) e confirmar que o editor aplica o fallback sem erro.
