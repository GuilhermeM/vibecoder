# Vibecoder — Plataforma de Ensino

Uma plataforma interativa que ensina HTML, CSS e JavaScript do zero para pessoas que nunca viram programação. O público-alvo são adolescentes aprendendo a fazer vibecoding.

O aluno avança por cards sequenciais, cada um com 3 painéis lado a lado:

| Painel | Posição | Função |
|--------|---------|--------|
| Explicação | Esquerda | Texto didático, analogias, tabelas, regras |
| Terminal | Centro | Código com syntax highlighting |
| Preview | Direita | Resultado visual renderizado no navegador (estático ou interativo) |

---

## Arquitetura do projeto

```
_VIBE/
├── shared/
│   ├── styles.css              ← CSS compartilhado (layout, cores, componentes)
│   ├── app.js                  ← JS compartilhado (renderCard, navegação, eventos)
│   └── preview-styles.css      ← Classes reutilizáveis para os painéis de preview
│
├── html-module/
│   ├── index.html              ← Módulo HTML (33 cards)
│   └── cards.json              ← Conteúdo dos 33 cards
│
├── css-module/
│   ├── index.html              ← Módulo CSS (44 cards)
│   └── cards.json              ← Conteúdo dos 44 cards
│
├── js-module/
│   ├── index.html              ← Módulo JavaScript (87 cards)
│   └── cards.json              ← Conteúdo dos 87 cards
│
├── liquid-module/
│   ├── index.html              ← Módulo Shopify Liquid (244 cards planejados, 14 implementados)
│   ├── cards.json              ← Conteúdo dos cards
│   ├── mock-store.js           ← Dados mock de loja Shopify (product, cart, customer, etc.)
│   └── liquid-engine.js        ← LiquidJS setup + filtros custom Shopify + renderCard override
│
├── liquid-module-curriculum.md ← Currículo completo do módulo Liquid (244 cards)
├── html-cards-conteudo.md      ← Rascunho de conteúdo dos cards (v1)
├── section.svg                 ← Design original (Figma)
├── Conteúdo - Vibecoder SOP.pdf ← Ementa do curso
├── documentation.md            ← Este arquivo
└── plano-de-execucao.md        ← Plano da refatoração
```

### Como rodar

Os módulos usam `fetch()` para carregar o JSON, então precisam de um server local:

```bash
cd _VIBE && npx serve .
```

- Módulo HTML: `http://localhost:3000/html-module/`
- Módulo CSS: `http://localhost:3000/css-module/`
- Módulo JavaScript: `http://localhost:3000/js-module/`
- Módulo Liquid: `http://localhost:3000/liquid-module/`

---

## Estrutura técnica

- **Arquitetura modular** — CSS, JS e dados separados em `shared/` + módulos
- **Fontes:** Inter (texto) + JetBrains Mono (código) via Google Fonts
- **Layout:** CSS Grid 3 colunas, responsivo (2 col em tablet, 1 col em mobile)
- **Navegação:** botões Voltar/Avançar + teclado (seta direita/espaço avança, seta esquerda volta)
- **Dados:** cards em JSON, carregados via `fetch()` e renderizados por `shared/app.js`
- **CSS Custom Properties:** 60+ variáveis no `:root` para cores, espaçamentos e tokens de design

### Paleta de cores (CSS Custom Properties)

| Variável | Hex | Uso |
|----------|-----|-----|
| `--color-bg` | `#FCFCFC` | Background geral |
| `--color-card` | `#F4F5F5` | Fundo do painel esquerdo |
| `--color-terminal` | `#161B22` | Fundo do código |
| `--color-terminal-border` | `#30363D` | Borda do painel central |
| `--color-terminal-titlebar` | `#1C2128` | Barra com bolinhas |
| `--color-primary` | `#EF2D56` | CTA principal |
| `--color-success` | `#2FBF71` | Barra de progresso |
| `--color-progress-bg` | `#D9D9D9` | Fundo da barra |
| `--color-dark` | `#161B22` | Títulos |
| `--color-text` | `#484F58` | Parágrafos |
| `--color-muted` | `#8B949E` | Labels, timestamps |

### Syntax highlighting (terminal)

| Classe | Variável | Cor | Elemento |
|--------|----------|-----|----------|
| `.tag` | `--syn-tag` | `#FF7B72` | Tags HTML |
| `.attr` | `--syn-attr` | `#79C0FF` | Atributos |
| `.value` | `--syn-value` | `#A5D6FF` | Valores de atributos |
| `.comment` | `--syn-comment` | `#8B949E` | Comentários |
| `.text` | `--syn-text` | `#C9D1D9` | Conteúdo de texto |
| `.result` | `--syn-result` | `#2FBF71` | Destaques de resultado |
| `.sel` | `--syn-selector` | `#FF7B72` | Seletores CSS |
| `.prop` | `--syn-property` | `#79C0FF` | Propriedades CSS |
| `.val` | `--syn-css-value` | `#A5D6FF` | Valores CSS |
| `.punc` | `--syn-punctuation` | `#C9D1D9` | Pontuação |
| `.unit` | `--syn-unit` | `#FFA657` | Unidades CSS |

### Syntax highlighting (JavaScript)

| Classe | Variável | Cor | Elemento |
|--------|----------|-----|----------|
| `.keyword` | `--syn-keyword` | `#FF7B72` | `let`, `const`, `if`, `else`, `for`, `function`, `return`, `async`, `await` |
| `.func` | `--syn-function` | `#D2A8FF` | Nomes de funções e métodos |
| `.str` | `--syn-string` | `#A5D6FF` | Strings entre aspas |
| `.num` | `--syn-number` | `#FFA657` | Números |
| `.bool` | `--syn-boolean` | `#FFA657` | `true`, `false`, `null`, `undefined` |
| `.op` | `--syn-operator` | `#FF7B72` | `=`, `===`, `!==`, `+`, `-`, `>`, `&&`, `||` |
| `.dom` | `--syn-dom` | `#79C0FF` | `document`, `window`, `console`, `localStorage` |
| `.method` | `--syn-method` | `#D2A8FF` | `.querySelector`, `.addEventListener`, `.log` |
| `.param` | `--syn-param` | `#FFA657` | Parâmetros de funções |

### Callouts (caixas de destaque na explicação)

| Classe | Cor borda | Fundo | Uso |
|--------|-----------|-------|-----|
| `.analogy` | `#2FBF71` | `#E8F5E9` | Analogias do mundo real |
| `.tip` | `#FFBD2E` | `#FFF3E0` | Dicas práticas |
| `.rule` | `#EF2D56` | `#FFEBEE` | Regras importantes |
| `.try-it` | `#42A5F5` | `#E3F2FD` | Exercícios práticos |

---

## Módulo HTML (33 cards)

### Bloco 1 — Introdução (cards 1-2)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 1 | O que é HTML? | 2 min | — |
| 2 | Analogia: site = casa | 2 min | — |

### Bloco 2 — Tags (cards 3-8)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 3 | O que são Tags? | 2 min | — |
| 4 | Abrindo e fechando tags | 3 min | 2 min |
| 5 | Regra de ouro: sempre feche! | 2 min | — |
| 6 | Tags que não precisam fechar | 2 min | 1 min |
| 7 | Tags dentro de tags (aninhamento) | 2 min | 2 min |
| 8 | Comentários em HTML | 2 min | 1 min |

### Bloco 3 — Estrutura do arquivo (cards 9-14)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 9 | O arquivo index.html | 2 min | — |
| 10 | As 4 partes do HTML | 3 min | 3 min |
| 11 | head: meta charset | 2 min | 1 min |
| 12 | head: meta viewport | 2 min | — |
| 13 | head: title | 2 min | 1 min |
| 14 | head: link e script | 2 min | 1 min |

### Bloco 4 — Textos (cards 15-17)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 15 | Títulos: h1 a h6 | 3 min | 2 min |
| 16 | Parágrafos: a tag p | 2 min | 2 min |
| 17 | Span: texto inline | 2 min | 2 min |

### Bloco 5 — Links e imagens (cards 18-19)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 18 | Links: a tag a | 3 min | 3 min |
| 19 | Imagens: a tag img | 3 min | 3 min |

### Bloco 6 — Containers (cards 20-21)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 20 | div: a caixa genérica | 3 min | 2 min |
| 21 | Tags semânticas: header, nav, main, section, footer | 3 min | 3 min |

### Bloco 7 — Formulários (cards 22-25)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 22 | Botão: a tag button | 2 min | 2 min |
| 23 | Formulários: form, label e input | 4 min | 4 min |
| 24 | Select: dropdown | 2 min | 2 min |
| 25 | Textarea: campo grande | 2 min | 1 min |

### Bloco 8 — Listas e tabelas (cards 26-28)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 26 | Listas sem ordem: ul e li | 2 min | 2 min |
| 27 | Listas com ordem: ol e li | 2 min | 2 min |
| 28 | Tabelas: table, tr, th, td | 3 min | 3 min |

### Bloco 9 — Embed (card 29)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 29 | Iframe e SVG | 2 min | 2 min |

### Bloco 10 — Atributos (cards 30-32)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 30 | Atributos: id | 2 min | 2 min |
| 31 | Atributos: class | 2 min | 2 min |
| 32 | Atributos: placeholder, name, value | 2 min | 2 min |

### Bloco 11 — Projeto final (card 33)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 33 | Projeto: monte sua página! | 3 min | 12 min |

---

## Módulo CSS (44 cards)

| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 1 | O que é CSS? | ~1 min | — |
| 2 | Como conectar CSS ao HTML | ~2 min | ~2 min |
| 3 | Seletor, propriedade e valor | ~2 min | ~2 min |
| 4-6 | Seletores (tag, classe, ID) | ~2 min cada | ~2 min cada |
| 7 | Combinando seletores | ~2 min | ~2 min |
| 8 | Cascata: quem ganha? | ~2 min | — |
| 9-10 | Cores e backgrounds | ~2 min cada | ~2 min cada |
| 11-15 | Tipografia (size, weight, family, align, extras) | ~2 min cada | ~1-2 min cada |
| 16 | Unidades (px, rem, %, vh) | ~3 min | ~2 min |
| 17-24 | Box Model (padding, margin, width, border, radius, shadow, bg) | ~2-3 min cada | ~2 min cada |
| 25-28 | Pseudo-classes e pseudo-elements | ~2 min cada | ~2 min cada |
| 29-31 | Animações (transition, transform, keyframes) | ~2-3 min cada | ~2-3 min cada |
| 32-34 | Position (intro, relative/absolute, fixed/sticky) | ~2-3 min cada | ~2-3 min cada |
| 35-40 | Flexbox | ~2-3 min cada | ~2-3 min cada |
| 41 | CSS Grid | ~3 min | ~3 min |
| 42 | Media queries | ~3 min | ~3 min |
| 43 | Reset CSS | ~2 min | ~1 min |
| 44 | Projeto: estilize sua página! | ~3 min | ~12 min |

---

## Módulo JavaScript (87 cards)

### Bloco 1 — O que é JavaScript? (cards 1-3)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 1 | O que é JavaScript? | ~2 min | — |
| 2 | Onde o JS roda? | ~2 min | — |
| 3 | Seu primeiro código: console.log | ~2 min | ~2 min |

### Bloco 2 — Variáveis (cards 4-10)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 4 | O que são variáveis? | ~2 min | — |
| 5 | let: criando sua primeira variável | ~2 min | ~2 min |
| 6 | const: valor que não muda | ~2 min | ~2 min |
| 7 | Tipos: string (texto) | ~2 min | ~2 min |
| 8 | Tipos: number (números) | ~2 min | ~2 min |
| 9 | Tipos: boolean (verdadeiro/falso) | ~2 min | ~1 min |
| 10 | Exemplo prático: variáveis no dia a dia | ~2 min | ~3 min |

### Bloco 3 — Operadores (cards 11-14)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 11 | Operadores matemáticos | ~2 min | ~2 min |
| 12 | Operadores de comparação | ~2 min | ~2 min |
| 13 | Operadores lógicos | ~2 min | ~2 min |
| 14 | Exemplo prático: calculadora simples | ~2 min | ~3 min |

### Bloco 4 — Estruturas de decisão (cards 15-20)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 15 | if: se isso for verdade, faça aquilo | ~2 min | ~2 min |
| 16 | else: o plano B | ~2 min | ~2 min |
| 17 | else if: múltiplas opções | ~2 min | ~2 min |
| 18 | Exemplo prático: verificador de idade | ~2 min | ~3 min |
| 19 | switch: quando tem muitas opções | ~2 min | ~2 min |
| 20 | Exemplo prático: tradutor de dia da semana | ~2 min | ~3 min |

### Bloco 5 — Funções (cards 21-28)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 21 | O que são funções? | ~2 min | — |
| 22 | Criando uma função | ~2 min | ~2 min |
| 23 | Parâmetros: enviando dados pra função | ~3 min | ~2 min |
| 24 | return: a função devolvendo um resultado | ~3 min | ~2 min |
| 25 | Arrow function: atalho moderno | ~2 min | ~2 min |
| 26 | Exemplo prático: funções do dia a dia | ~2 min | ~3 min |
| 27 | Callbacks: função dentro de função | ~3 min | ~2 min |
| 28 | Exemplo prático: timer com callback | ~2 min | ~3 min |

### Bloco 6 — Arrays (cards 29-36)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 29 | O que são arrays? | ~2 min | ~1 min |
| 30 | Acessando itens do array | ~2 min | ~2 min |
| 31 | Adicionando e removendo itens | ~2 min | ~2 min |
| 32 | for: repetindo com contagem | ~3 min | ~2 min |
| 33 | forEach: para cada item, faça algo | ~2 min | ~2 min |
| 34 | map: transformar cada item | ~3 min | ~2 min |
| 35 | filter: filtrar itens | ~2 min | ~2 min |
| 36 | Exemplo prático: lista de tarefas (dados) | ~2 min | ~3 min |

### Bloco 7 — Objetos (cards 37-42)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 37 | O que são objetos? | ~2 min | ~1 min |
| 38 | Acessando propriedades | ~2 min | ~2 min |
| 39 | Alterando e adicionando propriedades | ~2 min | ~2 min |
| 40 | Objetos dentro de arrays | ~3 min | ~2 min |
| 41 | Desestruturação: atalho elegante | ~2 min | ~2 min |
| 42 | JSON: a linguagem universal de dados | ~3 min | ~2 min |

### Bloco 8 — O DOM (cards 43-50)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 43 | O que é o DOM? | ~2 min | — |
| 44 | Inspecionando elementos (DevTools) | ~2 min | ~2 min |
| 45 | querySelector: encontrando 1 elemento | ~2 min | ~2 min |
| 46 | querySelectorAll: encontrando vários | ~2 min | ~2 min |
| 47 | getElementById: busca por ID | ~2 min | ~1 min |
| 48 | textContent e innerHTML | ~2 min | ~2 min |
| 49 | Mudando estilos com JS | ~2 min | ~2 min |
| 50 | Exemplo prático: modo escuro com JS | ~2 min | ~3 min |

### Bloco 9 — Criando e removendo elementos (cards 51-54)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 51 | createElement: criando elementos do zero | ~3 min | ~2 min |
| 52 | appendChild: colocando na página | ~2 min | ~2 min |
| 53 | remove: tirando da página | ~2 min | ~1 min |
| 54 | setAttribute e getAttribute | ~2 min | ~2 min |

### Bloco 10 — Eventos (cards 55-62)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 55 | O que são eventos? | ~2 min | — |
| 56 | addEventListener: escutando eventos | ~3 min | ~2 min |
| 57 | Evento de clique (click) | ~2 min | ~2 min |
| 58 | Evento de formulário (submit) | ~3 min | ~3 min |
| 59 | Eventos de input (input, change) | ~2 min | ~2 min |
| 60 | Evento de teclado (keydown) | ~2 min | ~2 min |
| 61 | event.target: quem disparou o evento? | ~2 min | ~2 min |
| 62 | Exemplo prático: formulário de cadastro interativo | ~3 min | ~4 min |

### Bloco 11 — Projeto To-do List (cards 63-66)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 63 | Projeto To-do: HTML + CSS base | ~2 min | ~3 min |
| 64 | Projeto To-do: adicionar tarefa | ~3 min | ~4 min |
| 65 | Projeto To-do: marcar como feita | ~2 min | ~3 min |
| 66 | Projeto To-do: remover tarefa | ~2 min | ~3 min |

### Bloco 12 — Armazenamento local (cards 67-70)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 67 | localStorage: salvar dados no navegador | ~3 min | ~2 min |
| 68 | Salvando objetos no localStorage | ~2 min | ~2 min |
| 69 | sessionStorage: dados temporários | ~2 min | ~1 min |
| 70 | Exemplo prático: To-do que salva dados | ~2 min | ~4 min |

### Bloco 13 — Temporizadores (cards 71-73)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 71 | setTimeout: faça depois de X tempo | ~2 min | ~2 min |
| 72 | setInterval: repita a cada X tempo | ~2 min | ~2 min |
| 73 | Exemplo prático: cronômetro | ~2 min | ~3 min |

### Bloco 14 — Async/API (cards 74-86)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 74 | O que é código assíncrono? | ~2 min | — |
| 75 | O que é uma API? | ~2 min | — |
| 76 | JSON: o formato da internet | ~2 min | ~1 min |
| 77 | Sua primeira requisição: fetch | ~2 min | ~2 min |
| 78 | O que é uma Promise? | ~2 min | ~1 min |
| 79 | Lendo a resposta: res.json() | ~2 min | ~2 min |
| 80 | async/await: jeito moderno de esperar | ~3 min | ~2 min |
| 81 | try/catch: lidando com erros | ~2 min | ~2 min |
| 82 | Exemplo prático: buscador de CEP | ~3 min | ~4 min |
| 83 | Métodos HTTP: GET, POST, PUT, DELETE | ~2 min | — |
| 84 | Enviando dados com POST | ~2 min | ~2 min |
| 85 | Headers e Content-Type | ~2 min | ~1 min |
| 86 | Exemplo prático: formulário com API | ~3 min | ~4 min |

### Bloco 15 — Projeto final (card 87)
| # | Título | Leitura | Prática |
|---|--------|---------|---------|
| 87 | Projeto final: app completo! | ~3 min | ~15 min |

### Previews interativos (módulo JavaScript)

O módulo JS possui **28 cards com previews interativos** — o aluno interage diretamente no painel de preview ao invés de ver um screenshot estático.

#### Arquitetura: sistema `data-action`

Os previews são injetados via `innerHTML`, o que impede o uso de handlers inline (`onclick="..."`) com código complexo — as aspas escapadas quebram os limites dos atributos HTML. Para resolver isso, o módulo usa um **sistema de delegação por data-attributes**:

1. O HTML do preview usa atributos como `data-action="handler-name"`, `data-oninput`, `data-onkeydown`, `data-onsubmit`, `data-onchange`
2. Após o `innerHTML` ser injetado, `initPreviewInteractions()` em `shared/app.js` percorre os elementos e conecta os handlers via `addEventListener`
3. Os handlers ficam registrados no objeto `PREVIEW_ACTIONS` (36 handlers no total)

**Funções adicionadas ao `shared/app.js`:**

| Função | Responsabilidade |
|--------|-----------------|
| `initPreviewInteractions()` | Após render, conecta `data-action` → `click`, `data-oninput` → `input`, etc. Também inicializa estado de cards específicos (ex: card 47 textContent) |
| `cleanupIntervals()` | Chamada antes de cada troca de card — limpa `setInterval`/`setTimeout` ativos para evitar memory leaks |
| `PREVIEW_ACTIONS` | Objeto-registro com 36 handlers nomeados (ex: `'qs-titulo'`, `'dark-toggle'`, `'ls-set'`) |
| Guard de teclado | `handleKeyboardNavigation()` ignora atalhos quando o foco está em `INPUT`/`TEXTAREA`/`SELECT` dentro do preview |

**Dois sistemas coexistem:**

| Sistema | Cards | Descrição |
|---------|-------|-----------|
| `data-action` + `PREVIEW_ACTIONS` | 20 cards (44–60, 66–67, 70–71) | Handlers registrados em `app.js`, conectados pós-render |
| Inline `onclick` (IIFE) | 8 cards (61, 63, 64, 65, 72, 81, 85, 86) | Cards pré-existentes com handlers simples que funcionam inline |

#### Tabela de cards interativos

| Card | Título | Interatividade | Sistema |
|------|--------|----------------|---------|
| 44 | querySelector | Clique em seletores para destacar elementos | `data-action` |
| 45 | querySelectorAll | Botão executa `forEach` com animação sequencial | `data-action` |
| 46 | getElementById | Botões alternam entre `getElementById` e `querySelector` | `data-action` |
| 47 | textContent/innerHTML | Input editável mostra diferença em tempo real | `data-oninput` |
| 48 | classList | Botões `add`, `remove`, `toggle` modificam o título | `data-action` |
| 49 | modo escuro | Toggle dark/light mode com `dataset.dark` para estado | `data-action` |
| 50 | createElement | Botão cria elemento na "memória", outro move para "página" | `data-action` |
| 51 | appendChild | Botão adiciona `<li>` um a um com fade-in | `data-action` |
| 52 | remove | Botão remove elemento com fade-out + resetar | `data-action` |
| 53 | setAttribute | Botões `getAttribute`, `setAttribute`, `removeAttribute` | `data-action` |
| 55 | addEventListener | Cada clique registra log num console simulado | `data-action` |
| 56 | click event | Toggle Ligar/Desligar com estado visual | `data-action` |
| 57 | submit event | Formulário com `preventDefault` mostra saudação ou erro | `data-onsubmit` |
| 58 | input/change | Input com preview em tempo real + indicadores de evento | `data-oninput` + `data-onchange` |
| 59 | keydown | Log de cada tecla pressionada (Enter/Escape especiais) | `data-onkeydown` |
| 60 | event.target | Lista com delegação — clique destaca o item | `data-action` |
| 61 | formulário cadastro | Validação em tempo real de nome e email | inline `onclick` |
| 63 | To-do: adicionar | Input + botão adiciona tarefas à lista | inline `onclick` |
| 64 | To-do: marcar feita | Clique no item faz toggle de strikethrough | inline `onclick` |
| 65 | To-do: remover | Botão X remove tarefa da lista | inline `onclick` |
| 66 | localStorage | Botões `setItem`, `getItem`, `removeItem` com localStorage real | `data-action` |
| 67 | objetos localStorage | Input + salvar/carregar tarefas com `JSON.stringify/parse` | `data-action` |
| 70 | setTimeout | Botão dispara ação após 2s + `clearTimeout` para cancelar | `data-action` |
| 71 | setInterval | Iniciar/Parar contador que incrementa a cada 1s | `data-action` |
| 72 | cronômetro | Cronômetro funcional com Iniciar/Pausar/Resetar | inline `onclick` |
| 81 | buscador de CEP | Input + fetch real à API ViaCEP | inline `onclick` |
| 85 | formulário com API | POST real ao JSONPlaceholder | inline `onclick` |
| 86 | projeto final | Busca de livros na Open Library API | inline `onclick` |

#### Convenções

- **IDs:** `prev{N}-{elemento}` (ex: `prev44-titulo`, `prev56-btn`) — evita colisões com o DOM principal
- **Estado global:** `window._prev{N}{var}` (ex: `window._prev55c`, `window._prev71id`) — limpo em `initPreviewInteractions()`
- **Timers:** referências guardadas em `_activeIntervals[]` e `window._prev{N}id` — limpas por `cleanupIntervals()` a cada troca de card

---

## Estimativa de tempo

### Módulo HTML
| Métrica | Tempo |
|---------|-------|
| Leitura total | ~76 min |
| Prática total | ~62 min |
| **Total bruto** | **~2h18min** |
| **Com pausas e releituras (+30%)** | **~3h** |

### Módulo JavaScript
| Métrica | Tempo |
|---------|-------|
| Leitura total | ~192 min |
| Prática total | ~168 min |
| **Total bruto** | **~6h** |
| **Com pausas e releituras (+30%)** | **~7h45min** |

### Por perfil de aluno

| Perfil | HTML | CSS | JavaScript |
|--------|------|-----|------------|
| Focado e rápido | ~2h | ~3h | ~5h30 |
| Normal (releituras, experimentação) | ~3h | ~4h | ~7h45 |
| Com mais dificuldade | ~3h30-4h | ~5h | ~9-10h |

---

## Ementa coberta (do PDF)

### Estrutura & Tags
`html`, `head`, `body`, `meta`, `title`, `link`, `script` — Cards HTML 9-14

### Elementos
`div`, `section`, `header`, `footer`, `nav`, `main` — Cards HTML 20-21
`h1-h6`, `p`, `span` — Cards HTML 15-17
`a`, `img` — Cards HTML 18-19
`button`, `form`, `input`, `label` — Cards HTML 22-23
`select`, `textarea` — Cards HTML 24-25
`ul`, `ol`, `li` — Cards HTML 26-27
`table`, `tr`, `td`, `th` — Card HTML 28
`iframe`, `svg` — Card HTML 29

### Atributos
`id`, `class` — Cards HTML 30-31
`src`, `href`, `placeholder`, `type`, `name`, `value` — Cards HTML 18-19, 23, 32

### CSS
Seletores, propriedades, valores — Cards CSS 3-8
Cores, tipografia — Cards CSS 9-15
Unidades — Card CSS 16
Box model — Cards CSS 17-24
Pseudo-classes/elements — Cards CSS 25-28
Animações — Cards CSS 29-31
Position — Cards CSS 32-34
Flexbox — Cards CSS 35-40
Grid — Card CSS 41
Media queries — Card CSS 42

---

## Próximos módulos (pendentes)

Baseado na ementa do PDF, os próximos módulos a criar seguindo a mesma estrutura:

1. ~~**JavaScript** — Variáveis, funções, DOM, eventos, APIs~~ ✅ Completo (87 cards, 28 com preview interativo)
2. **Vibecoding** — Como pedir código pra IA, estrutura de projetos, deploy
3. **Testes AB** — Conceito, tracking, estrutura
4. **Projetos** — Landing page, scraping, plugins
