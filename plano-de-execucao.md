# Plano de Execução — Refatoração Clean Code

## Visão Geral

Ambos os arquivos (`index4.html` e `css.html`) seguem o mesmo padrão: um arquivo monolítico com CSS + HTML + JS + dados inline. A refatoração vai extrair uma **arquitetura compartilhada** e separar o conteúdo em JSON editável.

### Estrutura final do projeto

```
_VIBE/
├── shared/
│   ├── styles.css              ← CSS compartilhado (layout, cores, componentes)
│   ├── app.js                  ← JS compartilhado (renderCard, navegação, eventos)
│   └── preview-styles.css      ← Estilos reutilizáveis para os painéis de preview
│
├── html-module/
│   ├── index.html              ← HTML limpo (estrutura DOM apenas)
│   ├── cards.json              ← Conteúdo dos 33 cards de HTML
│   └── styles.css              ← Overrides específicos do módulo HTML (se houver)
│
├── css-module/
│   ├── index.html              ← HTML limpo (estrutura DOM apenas)
│   ├── cards.json              ← Conteúdo dos 44 cards de CSS
│   └── styles.css              ← Overrides específicos do módulo CSS (se houver)
│
├── index4.html                 ← mantido como backup (não alterar)
├── css.html                    ← mantido como backup (não alterar)
└── documentation.md
```

---

## PARTE 1 — Refatorar `index4.html`

### 1.1 Extrair CSS para arquivo separado

**Arquivo:** `shared/styles.css`

- [ ] Mover todas as regras CSS (linhas 10-207 do index4.html) para `shared/styles.css`
- [ ] Criar CSS Custom Properties (variáveis) no `:root` para eliminar magic numbers:
  ```css
  :root {
    /* Cores */
    --color-primary: #EF2D56;
    --color-success: #2FBF71;
    --color-dark: #161B22;
    --color-text: #484F58;
    --color-muted: #8B949E;
    --color-bg: #FCFCFC;
    --color-card: #F4F5F5;
    --color-terminal: #161B22;
    --color-terminal-border: #30363D;
    --color-terminal-titlebar: #1C2128;
    --color-progress-bg: #D9D9D9;
    --color-code-bg: #e0e3e6;

    /* Syntax highlighting */
    --syn-tag: #FF7B72;
    --syn-attr: #79C0FF;
    --syn-value: #A5D6FF;
    --syn-comment: #8B949E;
    --syn-text: #C9D1D9;
    --syn-result: #2FBF71;

    /* Callouts */
    --callout-analogy: #2FBF71;
    --callout-analogy-bg: #E8F5E9;
    --callout-tip: #FFBD2E;
    --callout-tip-bg: #FFF3E0;
    --callout-rule: #EF2D56;
    --callout-rule-bg: #FFEBEE;
    --callout-try: #42A5F5;
    --callout-try-bg: #E3F2FD;

    /* Spacing */
    --space-xs: 4px;
    --space-sm: 8px;
    --space-md: 12px;
    --space-lg: 16px;
    --space-xl: 20px;
    --space-2xl: 28px;

    /* Border radius */
    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 10px;
  }
  ```
- [ ] Substituir todos os valores hardcoded pelas variáveis
- [ ] Unificar sistema de syntax highlighting (atualmente duplicado entre `.mini-code` e `.terminal-body`)

### 1.2 Extrair conteúdo dos cards para JSON

**Arquivo:** `html-module/cards.json`

- [ ] Converter o array `cards` (linhas 232-1551) para arquivo JSON
- [ ] Estrutura de cada card:
  ```json
  {
    "id": 1,
    "title": "O que é HTML?",
    "read": "~2 min",
    "practice": "",
    "filename": "conceito.txt",
    "explanation": "<h2>O que é HTML?</h2>...",
    "code": "<span class=\"tag\">...</span>...",
    "preview": "<div>...</div>"
  }
  ```
- [ ] Validar que o JSON está bem formatado e sem caracteres escapados quebrados

### 1.3 Extrair JavaScript para arquivo separado

**Arquivo:** `shared/app.js`

- [ ] Mover lógica de renderização e navegação para `shared/app.js`
- [ ] Refatorar o código seguindo clean code:
  ```javascript
  // Antes (minificado, sem clareza):
  // function nextCard(){if(currentCard<cards.length-1)renderCard(++currentCard)}

  // Depois (legível, nomes claros):
  const SELECTORS = {
    progressFill: 'progressFill',
    progressText: 'progressText',
    stepLabel: 'stepLabel',
    explanation: 'explanation',
    terminalBody: 'terminalBody',
    terminalFile: 'terminalFile',
    previewBody: 'previewBody',
    readTime: 'readTime',
    practiceTime: 'practiceTime',
    btnBack: 'btnBack',
    btnNext: 'btnNext',
    contentArea: 'contentArea',
  };

  let currentCard = 0;
  let cards = [];

  async function loadCards(jsonPath) {
    const response = await fetch(jsonPath);
    cards = await response.json();
    renderCard(0);
  }

  function renderCard(index) {
    const card = cards[index];
    const totalCards = cards.length;
    const progressPercent = ((index + 1) / totalCards) * 100;

    updateProgressBar(progressPercent, index + 1, totalCards);
    updateContent(card);
    updateNavigation(index, totalCards);
    triggerFadeAnimation();
  }

  function updateProgressBar(percent, current, total) { ... }
  function updateContent(card) { ... }
  function updateNavigation(index, total) { ... }
  function triggerFadeAnimation() { ... }

  function nextCard() {
    if (currentCard < cards.length - 1) {
      currentCard++;
      renderCard(currentCard);
    }
  }

  function prevCard() {
    if (currentCard > 0) {
      currentCard--;
      renderCard(currentCard);
    }
  }

  function handleKeyboardNavigation(event) {
    if (event.key === 'ArrowRight' || event.key === ' ') nextCard();
    if (event.key === 'ArrowLeft') prevCard();
  }

  document.addEventListener('keydown', handleKeyboardNavigation);
  ```
- [ ] Extrair constantes para IDs dos elementos DOM
- [ ] Separar `renderCard()` em funções menores (Single Responsibility)
- [ ] Adicionar validação básica no `renderCard()` (index bounds check)

### 1.4 Criar HTML limpo

**Arquivo:** `html-module/index.html`

- [ ] HTML apenas com estrutura DOM (sem `<style>` nem `<script>` inline)
- [ ] Linkar CSS: `<link rel="stylesheet" href="../shared/styles.css">`
- [ ] Linkar JS: `<script src="../shared/app.js"></script>`
- [ ] Chamar `loadCards('./cards.json')` no final
- [ ] Manter título e meta tags corretos para o módulo HTML

### 1.5 Criar estilos de preview reutilizáveis

**Arquivo:** `shared/preview-styles.css`

- [ ] Extrair padrões repetidos de inline styles dos previews para classes CSS:
  ```css
  /* Ao invés de style="font-size:18px;font-weight:600;margin-bottom:4px;" em cada card */
  .preview-title { font-size: 18px; font-weight: 600; margin-bottom: 4px; }
  .preview-text { font-size: 13px; color: #484F58; }
  .preview-link { color: #42A5F5; text-decoration: underline; }
  .preview-table { width: 100%; border-collapse: collapse; font-size: 12px; }
  /* etc. */
  ```
- [ ] Atualizar o HTML dos previews nos cards para usar essas classes
- [ ] Nota: isso reduz o tamanho do JSON significativamente

### 1.6 Testar

- [ ] Abrir `html-module/index.html` no navegador
- [ ] Verificar que todos os 33 cards renderizam corretamente
- [ ] Testar navegação (botões + teclado)
- [ ] Testar responsividade (desktop, tablet, mobile)
- [ ] Comparar visual com o `index4.html` original — deve ser idêntico

---

## PARTE 2 — Refatorar `css.html`

### 2.1 Extrair conteúdo dos cards para JSON

**Arquivo:** `css-module/cards.json`

- [ ] Converter o array `cards` (44 cards) para arquivo JSON
- [ ] Mesma estrutura usada na Parte 1
- [ ] Unificar classes de syntax highlighting (css.html usa `.sel`, `.prop`, `.val`, `.punc` no terminal + `.t`, `.a`, `.v`, `.c` no mini-code — consolidar em um único sistema)

### 2.2 Criar HTML limpo

**Arquivo:** `css-module/index.html`

- [ ] HTML apenas com estrutura DOM
- [ ] Reutilizar os mesmos `shared/styles.css` e `shared/app.js`
- [ ] Título e meta tags específicos do módulo CSS
- [ ] Chamar `loadCards('./cards.json')` no final

### 2.3 Adicionar estilos específicos de CSS se necessário

**Arquivo:** `css-module/styles.css`

- [ ] Verificar se css.html tem classes extras que não existem no index4.html
- [ ] Adicionar classes de syntax highlighting para CSS (`.sel`, `.prop`, `.val`, `.punc`, `.unit`) no `shared/styles.css` caso não existam
- [ ] Se houver diferenças de layout/estilo, criar override local

### 2.4 Limpar previews do módulo CSS

- [ ] Aplicar as mesmas classes de `shared/preview-styles.css` nos previews
- [ ] Substituir inline styles repetidos por classes
- [ ] Verificar que demonstrações visuais de CSS nos previews continuam funcionando (esses cards mostram efeitos CSS, então os inline styles de demonstração devem permanecer)

### 2.5 Testar

- [ ] Abrir `css-module/index.html` no navegador
- [ ] Verificar que todos os 44 cards renderizam corretamente
- [ ] Testar navegação (botões + teclado)
- [ ] Testar responsividade
- [ ] Comparar visual com o `css.html` original — deve ser idêntico

---

## Checklist de Clean Code

Aplicar em ambas as partes:

- [ ] **Nomes descritivos** — variáveis e funções com nomes que explicam o que fazem
- [ ] **Funções pequenas** — cada função faz uma coisa só (Single Responsibility)
- [ ] **Sem magic numbers** — todos os valores em CSS Custom Properties
- [ ] **DRY** — código compartilhado em `shared/`, sem duplicação entre módulos
- [ ] **Sem abreviações crípticas** — renomear `.t`, `.a`, `.v` para `.code-tag`, `.code-attr`, `.code-value`
- [ ] **Constantes nomeadas** — IDs de DOM em objeto `SELECTORS`
- [ ] **Separação de responsabilidades** — HTML (estrutura), CSS (estilo), JS (comportamento), JSON (dados)
- [ ] **Código formatado** — indentação consistente, sem linhas compactadas

---

## Ordem de execução

1. **Parte 1 primeiro** — porque cria a infraestrutura compartilhada (`shared/`)
2. **Parte 2 depois** — reutiliza tudo que foi criado na Parte 1
3. Arquivos originais (`index4.html`, `css.html`) ficam intactos como backup

---

## Estimativa

| Etapa | Complexidade |
|-------|-------------|
| Parte 1.1 - Extrair CSS | Média |
| Parte 1.2 - Extrair JSON | Alta (33 cards, escape de strings) |
| Parte 1.3 - Extrair JS | Média |
| Parte 1.4 - HTML limpo | Baixa |
| Parte 1.5 - Preview styles | Alta (identificar padrões repetidos) |
| Parte 1.6 - Testes | Baixa |
| Parte 2.1 - JSON do CSS | Alta (44 cards) |
| Parte 2.2 - HTML limpo | Baixa (reutiliza shared/) |
| Parte 2.3 - Estilos extras | Baixa |
| Parte 2.4 - Limpar previews | Média |
| Parte 2.5 - Testes | Baixa |
