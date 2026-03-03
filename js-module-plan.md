# Plano de Execução — Módulo JavaScript (js-module)

> **Autor:** Tech Lead
> **Data:** 2026-02-28
> **Status:** Aguardando aprovação
> **Executor:** IA Senior (próximo chat)

---

## Visão geral

O módulo JavaScript é o terceiro da plataforma Vibecoder. Diferente de HTML (33 cards) e CSS (44 cards), JavaScript é uma linguagem de programação completa — exige ensinar **lógica**, **pensamento computacional** e **abstração**, não apenas sintaxe.

**Decisões de design:**
- **80 cards** (quase o dobro do CSS) — JavaScript exige mais granularidade
- Cada conceito novo é isolado em seu próprio card
- Depois de cada conceito, um card de **exemplo prático** mostra o uso real
- Analogias do mundo real em TODOS os cards conceituais
- O preview mostra o resultado visual (DOM manipulado) sempre que possível
- O terminal mostra código JS com syntax highlighting próprio

---

## Estrutura de arquivos a criar

```
js-module/
├── index.html              ← Cópia adaptada do html-module/index.html
└── cards.json              ← 80 cards no formato padrão
```

### Schema do card (idêntico aos outros módulos)

```json
{
  "title":       "string",
  "read":        "string",     // "~N min"
  "practice":    "string",     // "~N min pratica" ou ""
  "filename":    "string",     // "script.js", "app.js", "conceito.txt", etc.
  "explanation": "string",     // HTML com h2, h3, p, ul, table, .analogy, .tip, .rule, .try-it, .mini-code
  "code":        "string",     // HTML com syntax highlighting via spans
  "preview":     "string"      // HTML renderizado no painel de preview
}
```

### Novas classes de syntax highlighting para JS

Adicionar ao `shared/styles.css` (junto das existentes para HTML e CSS):

| Classe | Variável CSS | Cor sugerida | Elemento JS |
|--------|-------------|--------------|-------------|
| `.keyword` | `--syn-keyword` | `#FF7B72` | `let`, `const`, `var`, `if`, `else`, `for`, `function`, `return`, `new`, `typeof`, `async`, `await` |
| `.func` | `--syn-function` | `#D2A8FF` | Nomes de funções e métodos |
| `.str` | `--syn-string` | `#A5D6FF` | Strings entre aspas |
| `.num` | `--syn-number` | `#FFA657` | Números |
| `.bool` | `--syn-boolean` | `#FFA657` | `true`, `false`, `null`, `undefined` |
| `.op` | `--syn-operator` | `#FF7B72` | `=`, `===`, `!==`, `+`, `-`, `>`, `<`, `&&`, `||` |
| `.dom` | `--syn-dom` | `#79C0FF` | `document`, `window`, `console`, `localStorage` |
| `.method` | `--syn-method` | `#D2A8FF` | `.querySelector`, `.addEventListener`, `.log` |
| `.param` | `--syn-param` | `#FFA657` | Parâmetros de funções |
| `.comment` | `--syn-comment` | `#8B949E` | Comentários (já existe) |
| `.text` | `--syn-text` | `#C9D1D9` | Texto genérico (já existe) |
| `.punc` | `--syn-punctuation` | `#C9D1D9` | `{`, `}`, `(`, `)`, `;` (já existe) |
| `.result` | `--syn-result` | `#2FBF71` | Output/resultado no console (já existe) |

### Alterações no `shared/app.js`

**Nenhuma alteração necessária.** O `app.js` é genérico — renderiza qualquer JSON com o schema de 6 campos. Basta o `index.html` do js-module apontar para `js-module/cards.json`.

### Alteração no `js-module/index.html`

Copiar `html-module/index.html` e alterar apenas:
- Título: "Vibecoder — JavaScript"
- Caminho do JSON: `loadCards('cards.json')`
- Manter referência ao `../shared/app.js` e `../shared/styles.css`

---

## Mapa completo dos 80 cards

### Bloco 1 — O que é JavaScript? (cards 1-3)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 1 | O que é JavaScript? | ~2 min | — | conceito.txt | JS = a linguagem que faz a página ter comportamento. HTML = estrutura, CSS = visual, JS = ação. |
| 2 | Onde o JS roda? | ~2 min | — | conceito.txt | Navegador (DevTools > Console), Node.js. Mostrar que o console é o "playground". |
| 3 | Seu primeiro código: console.log | ~2 min | ~2 min | primeiro.js | `console.log("Olá mundo!")`. Preview: simulação de console com output. |

**Analogia card 1:** "HTML é o esqueleto, CSS é a roupa, JavaScript é o cérebro — é ele que faz as coisas acontecerem quando você clica, digita ou arrasta."

**Analogia card 2:** "O console é como um rascunho — você escreve, aperta Enter e vê o resultado na hora. Tipo uma calculadora, mas pra código."

---

### Bloco 2 — Variáveis (cards 4-10)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 4 | O que são variáveis? | ~2 min | — | conceito.txt | Variável = caixa com etiqueta que guarda um valor. |
| 5 | let: criando sua primeira variável | ~2 min | ~2 min | variaveis.js | `let nome = "Maria"`. Mostrar que pode mudar o valor depois. |
| 6 | const: valor que não muda | ~2 min | ~2 min | variaveis.js | `const PI = 3.14`. Diferença para let. Regra: use const por padrão. |
| 7 | Tipos: string (texto) | ~2 min | ~2 min | tipos.js | Strings com aspas. Template literals com crase e `${}`. |
| 8 | Tipos: number (números) | ~2 min | ~2 min | tipos.js | Inteiros e decimais. Operações matemáticas (+, -, *, /). |
| 9 | Tipos: boolean (verdadeiro/falso) | ~2 min | ~1 min | tipos.js | `true`/`false`. Onde aparecem: condições, estados on/off. |
| 10 | Exemplo prático: variáveis no dia a dia | ~2 min | ~3 min | exemplo-variaveis.js | Montar um mini perfil: `const nome`, `let idade`, `const bio`. Template literal concatenando tudo. Preview: card de perfil montado com JS. |

**Analogia card 4:** "Variável é uma caixa de sapato. Você escreve na tampa o que tem dentro ('nome', 'idade'). Dentro da caixa, está o valor ('Maria', 17). `let` = pode trocar o que está dentro. `const` = lacrou a caixa, não troca mais."

**Regra card 6:** "Use `const` pra tudo. Só use `let` quando precisar mudar o valor depois. Nunca use `var` — é antigo e causa bugs."

---

### Bloco 3 — Operadores (cards 11-14)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 11 | Operadores matemáticos | ~2 min | ~2 min | operadores.js | `+`, `-`, `*`, `/`, `%` (resto). Mostrar que `+` com strings concatena. |
| 12 | Operadores de comparação | ~2 min | ~2 min | operadores.js | `===`, `!==`, `>`, `<`, `>=`, `<=`. Sempre retornam boolean. |
| 13 | Operadores lógicos | ~2 min | ~2 min | operadores.js | `&&` (E), `||` (OU), `!` (NÃO). Tabela verdade simplificada. |
| 14 | Exemplo prático: calculadora simples | ~2 min | ~3 min | calculadora.js | Variáveis + operadores juntos. Preview: resultado de cálculos exibidos na tela. |

**Analogia card 12:** "Comparação é como perguntar: '5 é maior que 3?' — o JS responde `true` ou `false`. É assim que o código toma decisões."

**Regra card 12:** "Sempre use `===` (3 iguais). O `==` (2 iguais) faz conversões estranhas e causa bugs. Ex: `0 == ""` é `true` (???), mas `0 === ""` é `false` (correto)."

---

### Bloco 4 — Estruturas de decisão (cards 15-20)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 15 | if: se isso for verdade, faça aquilo | ~2 min | ~2 min | decisao.js | `if (condição) { }`. Só executa se a condição for `true`. |
| 16 | else: o plano B | ~2 min | ~2 min | decisao.js | `if/else`. Dois caminhos possíveis. |
| 17 | else if: múltiplas opções | ~2 min | ~2 min | decisao.js | Encadeamento de condições. Ordem importa — para no primeiro `true`. |
| 18 | Exemplo prático: verificador de idade | ~2 min | ~3 min | verificador.js | Input de idade → mensagem diferente. Preview: formulário com feedback. |
| 19 | switch: quando tem muitas opções | ~2 min | ~2 min | decisao.js | `switch/case/break/default`. Quando usar vs if/else. |
| 20 | Exemplo prático: tradutor de dia da semana | ~2 min | ~3 min | tradutor.js | switch com 7 cases. Preview: mostra o dia traduzido. |

**Analogia card 15:** "if é uma porta com tranca. A condição é a chave. Se a chave encaixa (true), a porta abre e o código de dentro roda. Se não encaixa (false), passa direto."

**Analogia card 17:** "else if é como um cardápio: o garçom pergunta 'quer X?' — não. 'Quer Y?' — não. 'Quer Z?' — sim! Para ali. Não pergunta mais."

---

### Bloco 5 — Funções (cards 21-28)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 21 | O que são funções? | ~2 min | — | conceito.txt | Função = receita reutilizável. Você escreve uma vez, usa quantas vezes quiser. |
| 22 | Criando uma função | ~2 min | ~2 min | funcoes.js | `function saudacao() { }`. Declaração vs chamada. |
| 23 | Parâmetros: enviando dados pra função | ~3 min | ~2 min | funcoes.js | `function saudacao(nome) { }`. Parâmetro = espaço reservado. Argumento = valor real. |
| 24 | return: a função devolvendo um resultado | ~3 min | ~2 min | funcoes.js | `return` encerra e devolve. Sem return = `undefined`. Guardar resultado em variável. |
| 25 | Arrow function: atalho moderno | ~2 min | ~2 min | funcoes.js | `const soma = (a, b) => a + b`. Comparação visual com function tradicional. |
| 26 | Exemplo prático: funções do dia a dia | ~2 min | ~3 min | exemplo-funcoes.js | `calcularDesconto(preco, porcentagem)`, `formatarNome(nome)`. Preview: resultados formatados. |
| 27 | Callbacks: função dentro de função | ~3 min | ~2 min | callbacks.js | Passar função como argumento. `setTimeout(funcao, 1000)`. Conceito de "faça isso DEPOIS". |
| 28 | Exemplo prático: timer com callback | ~2 min | ~3 min | timer.js | Botão que inicia contagem. Preview: timer visual. |

**Analogia card 21:** "Função é uma receita de bolo. Você escreve as instruções uma vez. Toda vez que quer bolo, usa a mesma receita. Não precisa inventar tudo de novo."

**Analogia card 23:** "Parâmetro é o espaço em branco da receita: 'Use ___ gramas de farinha'. Quando você chama a função, preenche o espaço: 'Use 500 gramas de farinha'. O espaço é o parâmetro, o 500 é o argumento."

**Analogia card 27:** "Callback é como pedir comida por app: 'Quando o pedido chegar (evento), toque a campainha (callback)'. Você não fica parado esperando — faz outras coisas e a função é chamada quando é hora."

---

### Bloco 6 — Arrays (cards 29-36)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 29 | O que são arrays? | ~2 min | ~1 min | arrays.js | Array = lista ordenada. `const frutas = ["maçã", "banana", "uva"]`. Index começa em 0. |
| 30 | Acessando itens do array | ~2 min | ~2 min | arrays.js | `frutas[0]`, `frutas[2]`. `frutas.length`. O que acontece se acessar index que não existe. |
| 31 | Adicionando e removendo itens | ~2 min | ~2 min | arrays.js | `.push()`, `.pop()`, `.unshift()`, `.shift()`. Tabela visual de cada operação. |
| 32 | for: repetindo com contagem | ~3 min | ~2 min | loops.js | `for (let i = 0; i < arr.length; i++)`. Anatomia do for: início, condição, incremento. |
| 33 | forEach: para cada item, faça algo | ~2 min | ~2 min | loops.js | `frutas.forEach((fruta) => { })`. Comparação com for — mais simples para arrays. |
| 34 | map: transformar cada item | ~3 min | ~2 min | arrays.js | `.map()` retorna NOVO array. Exemplo: lista de preços → lista com desconto. |
| 35 | filter: filtrar itens | ~2 min | ~2 min | arrays.js | `.filter()` retorna novo array só com quem passou no teste. Exemplo: filtrar maiores de idade. |
| 36 | Exemplo prático: lista de tarefas (dados) | ~2 min | ~3 min | todo-dados.js | Array de objetos `{tarefa, feita}`. Usar filter/map para mostrar apenas pendentes. Preview: lista formatada. |

**Analogia card 29:** "Array é uma fila de cinema. Cada pessoa tem uma posição (0, 1, 2...). Você pode perguntar 'quem está na posição 0?' e obter o primeiro da fila."

**Analogia card 32:** "for é um robô que anda pela fila de cinema. Ele começa na posição 0, faz algo com cada pessoa, avança uma posição, e para quando chega ao fim da fila."

**Analogia card 34:** "map é uma máquina de carimbar. Você passa a fila por ela, cada pessoa recebe um carimbo (transformação), e sai uma NOVA fila com todos carimbados. A fila original não muda."

---

### Bloco 7 — Objetos (cards 37-42)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 37 | O que são objetos? | ~2 min | ~1 min | objetos.js | Objeto = ficha com chave/valor. `{ nome: "Maria", idade: 17 }`. |
| 38 | Acessando propriedades | ~2 min | ~2 min | objetos.js | `pessoa.nome` (ponto) vs `pessoa["nome"]` (colchete). Quando usar cada um. |
| 39 | Alterando e adicionando propriedades | ~2 min | ~2 min | objetos.js | `pessoa.email = "..."`. Deletar com `delete`. |
| 40 | Objetos dentro de arrays | ~3 min | ~2 min | objetos.js | Padrão mais usado: `const users = [{...}, {...}]`. Usar `.map` e `.filter` com objetos. |
| 41 | Desestruturação: atalho elegante | ~2 min | ~2 min | objetos.js | `const { nome, idade } = pessoa`. Também funciona em parâmetros de funções. |
| 42 | JSON: a linguagem universal de dados | ~3 min | ~2 min | json.js | JSON = texto que parece objeto. `JSON.stringify()` e `JSON.parse()`. Mostrar que APIs usam JSON. |

**Analogia card 37:** "Objeto é uma ficha de cadastro. Cada campo tem um nome (chave) e um valor. 'nome: Maria', 'idade: 17', 'cidade: São Paulo'. Você consulta a ficha pelo nome do campo."

**Analogia card 42:** "JSON é como um formulário preenchido que você manda pelo correio. Para enviar, transforma o objeto em texto (stringify). Quem recebe, transforma o texto de volta em objeto (parse)."

---

### Bloco 8 — O DOM: conectando JS ao HTML (cards 43-50)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 43 | O que é o DOM? | ~2 min | — | conceito.txt | DOM = a versão "viva" do HTML que o JS pode manipular. Árvore de elementos. |
| 44 | Inspecionando elementos (DevTools) | ~2 min | ~2 min | devtools.txt | Elements tab, Console tab. Como ver e testar coisas ao vivo. |
| 45 | querySelector: encontrando 1 elemento | ~2 min | ~2 min | seletores.js | `document.querySelector(".classe")`, `("#id")`, `("tag")`. Retorna o PRIMEIRO que encontrar. |
| 46 | querySelectorAll: encontrando vários | ~2 min | ~2 min | seletores.js | Retorna NodeList (parece array). Precisa de forEach para percorrer. |
| 47 | getElementById: busca por ID | ~2 min | ~1 min | seletores.js | `document.getElementById("meuId")`. Mais rápido, mas limitado a IDs. Comparação com querySelector. |
| 48 | textContent e innerHTML | ~2 min | ~2 min | manipulacao.js | `el.textContent = "novo texto"` (seguro) vs `el.innerHTML = "<b>html</b>"` (renderiza tags). |
| 49 | Mudando estilos com JS | ~2 min | ~2 min | manipulacao.js | `el.style.color = "red"`. `el.classList.add("ativo")`, `.remove()`, `.toggle()`. classList é melhor prática. |
| 50 | Exemplo prático: modo escuro com JS | ~2 min | ~3 min | modo-escuro.js | Botão toggle → classList.toggle("dark") no body. Preview: página alternando claro/escuro. |

**Analogia card 43:** "O HTML que você escreveu é a planta da casa. O DOM é a casa construída — real, física. O JavaScript é o morador que pode abrir janelas, pintar paredes e mover móveis. Ele não muda a planta, muda a casa que está na tela."

**Tip card 45:** "Seletores JS usam a mesma sintaxe dos seletores CSS! Se você sabe selecionar no CSS, já sabe selecionar no JS. `.classe`, `#id`, `tag` — tudo igual."

---

### Bloco 9 — Criando e removendo elementos (cards 51-54)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 51 | createElement: criando elementos do zero | ~3 min | ~2 min | criar-elementos.js | `document.createElement("div")`. Definir conteúdo, classes, atributos. |
| 52 | appendChild: colocando na página | ~2 min | ~2 min | criar-elementos.js | `pai.appendChild(filho)`. Elemento só aparece quando adicionado ao DOM. |
| 53 | remove: tirando da página | ~2 min | ~1 min | criar-elementos.js | `el.remove()`. `pai.removeChild(filho)`. |
| 54 | setAttribute e getAttribute | ~2 min | ~2 min | atributos.js | `el.setAttribute("href", "...")`, `el.getAttribute("src")`. Quando usar vs propriedades diretas. |

**Analogia card 51-52:** "createElement é como montar um móvel na garagem. Ele existe, mas não está na sala. appendChild é carregar o móvel e colocar na sala. Sem appendChild, ninguém vê o móvel."

---

### Bloco 10 — Eventos (cards 55-62)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 55 | O que são eventos? | ~2 min | — | conceito.txt | Evento = algo que acontece na página (clique, digitação, scroll). JS pode "escutar" e reagir. |
| 56 | addEventListener: escutando eventos | ~3 min | ~2 min | eventos.js | `el.addEventListener("click", funcao)`. Separar HTML do JS (não usar onclick). |
| 57 | Evento de clique (click) | ~2 min | ~2 min | eventos.js | Exemplo: botão que muda texto da página. `event.target` — quem foi clicado. |
| 58 | Evento de formulário (submit) | ~3 min | ~3 min | eventos.js | `form.addEventListener("submit", ...)`. `event.preventDefault()` — impedir reload da página. |
| 59 | Eventos de input (input, change) | ~2 min | ~2 min | eventos.js | Diferença: `input` = a cada tecla, `change` = quando sai do campo. Preview em tempo real. |
| 60 | Evento de teclado (keydown) | ~2 min | ~2 min | eventos.js | `event.key` — qual tecla foi pressionada. Exemplo: atalho de teclado. |
| 61 | event.target: quem disparou o evento? | ~2 min | ~2 min | eventos.js | Target é o elemento que foi clicado/digitado. Acessar value, classList, dataset do target. |
| 62 | Exemplo prático: formulário de cadastro interativo | ~3 min | ~4 min | form-interativo.js | Form com validação em tempo real. Preview: formulário que dá feedback visual. |

**Analogia card 55:** "Eventos são como campainha de casa. A campainha toca (evento) e você faz algo (abre a porta). addEventListener é instalar a campainha e dizer 'quando tocar, abra a porta'."

**Regra card 58:** "SEMPRE use `event.preventDefault()` no submit de formulários. Sem isso, a página recarrega e você perde tudo. É o erro #1 de iniciantes com formulários."

---

### Bloco 11 — Projeto intermediário: To-do List (cards 63-66)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 63 | Projeto To-do: HTML + CSS base | ~2 min | ~3 min | todo.html | Estrutura do projeto: input, botão, lista `<ul>`. CSS básico. |
| 64 | Projeto To-do: adicionar tarefa | ~3 min | ~4 min | todo.js | querySelector, addEventListener, createElement, appendChild. Juntando tudo. |
| 65 | Projeto To-do: marcar como feita | ~2 min | ~3 min | todo.js | classList.toggle("done") no clique. Estilo riscado via CSS. |
| 66 | Projeto To-do: remover tarefa | ~2 min | ~3 min | todo.js | Botão X que chama `.remove()`. Event delegation opcional. |

**Nota pedagógica:** Este é o primeiro projeto que junta TUDO — DOM, eventos, arrays, createElement. O aluno precisa ver que as peças se encaixam. Cada card adiciona uma funcionalidade ao mesmo projeto.

---

### Bloco 12 — Armazenamento local (cards 67-70)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 67 | localStorage: salvar dados no navegador | ~3 min | ~2 min | storage.js | `localStorage.setItem("chave", "valor")`, `.getItem()`, `.removeItem()`. Dados persistem ao recarregar. |
| 68 | Salvando objetos no localStorage | ~2 min | ~2 min | storage.js | Precisa de `JSON.stringify` para salvar e `JSON.parse` para recuperar. |
| 69 | sessionStorage: dados temporários | ~2 min | ~1 min | storage.js | Diferença: some ao fechar a aba. Quando usar cada um. |
| 70 | Exemplo prático: To-do que salva dados | ~2 min | ~4 min | todo-storage.js | Adicionar localStorage ao To-do List dos cards 63-66. Preview: tarefas persistem após "reload". |

**Analogia card 67:** "localStorage é um caderno que fica guardado na gaveta do navegador. Você anota algo, fecha o navegador, abre de novo — a anotação continua lá. sessionStorage é um post-it: gruda na aba, mas quando fecha, jogou fora."

---

### Bloco 13 — Temporizadores (cards 71-73)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 71 | setTimeout: faça depois de X tempo | ~2 min | ~2 min | timers.js | `setTimeout(funcao, 2000)`. Tempo em milissegundos (1000ms = 1s). |
| 72 | setInterval: repita a cada X tempo | ~2 min | ~2 min | timers.js | `setInterval(funcao, 1000)`. `clearInterval(id)` para parar. |
| 73 | Exemplo prático: cronômetro | ~2 min | ~3 min | cronometro.js | Botão iniciar/parar. setInterval atualizando contador. Preview: cronômetro visual. |

**Analogia card 71:** "setTimeout é um despertador: 'me acorde em 5 segundos'. setInterval é um alarme repetitivo: 'toque a cada 1 segundo, para sempre, até eu mandar parar'."

---

### Bloco 14 — Async: buscando dados externos (cards 74-79)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 74 | O que é código assíncrono? | ~3 min | — | conceito.txt | Síncrono = fila de banco (um por vez). Assíncrono = pedir comida no restaurante (pede e espera, faz outras coisas). |
| 75 | fetch: buscando dados de uma API | ~3 min | ~2 min | api.js | `fetch(url)` retorna uma Promise. `.then(res => res.json())`. Mostrar que APIs retornam JSON. |
| 76 | async/await: jeito moderno de esperar | ~3 min | ~2 min | api.js | `async function` + `await fetch(url)`. Mesmo resultado que .then, mas lê como código normal. |
| 77 | try/catch: lidando com erros | ~2 min | ~2 min | api.js | Internet caiu? API fora do ar? `try { } catch (error) { }`. Mostrar mensagem amigável ao usuário. |
| 78 | Exemplo prático: buscador de CEP | ~3 min | ~4 min | busca-cep.js | Input de CEP → fetch na API ViaCEP → exibir endereço. Preview: mini formulário funcional. |
| 79 | GET vs POST: lendo e enviando dados | ~3 min | ~2 min | api.js | GET = pedir dados. POST = enviar dados. Headers, body, `JSON.stringify`. Tabela comparativa. |

**Analogia card 74:** "Código síncrono é fila de banco: cada pessoa espera a anterior terminar. Se uma demora 10 minutos, todo mundo para. Código assíncrono é restaurante: você pede, o garçom vai pra cozinha, mas o restaurante continua funcionando. Quando fica pronto, ele te avisa."

**Analogia card 75:** "fetch é como mandar uma carta. Você envia o pedido (URL), espera a resposta chegar (Promise), e quando chega, abre o envelope (`.json()`). Às vezes a carta se perde (erro de rede) — por isso precisa de try/catch."

---

### Bloco 15 — Projeto final (card 80)

| # | Título | Leitura | Prática | Filename | Conceito-chave |
|---|--------|---------|---------|----------|----------------|
| 80 | Projeto final: app completo! | ~3 min | ~15 min | projeto-final.js | Juntar tudo: DOM, eventos, fetch, localStorage. Preview: mini app funcional. |

**Descrição do projeto final:**
O aluno cria um "Buscador de Filmes" ou "Lista de Contatos" que:
1. Tem formulário de busca (HTML + CSS)
2. Faz fetch em uma API pública (OMDb ou similar)
3. Renderiza resultados com createElement
4. Salva favoritos no localStorage
5. Tem botão de remover favorito

**Checklist do card 80:**
- [ ] querySelector para pegar elementos
- [ ] addEventListener para o formulário
- [ ] preventDefault no submit
- [ ] fetch com async/await para buscar dados
- [ ] try/catch para tratar erros
- [ ] createElement + appendChild para montar cards de resultado
- [ ] localStorage para salvar/carregar favoritos
- [ ] classList.toggle para marcar favoritos visualmente

---

## Resumo por blocos

| Bloco | Cards | Tema | Conceitos-chave |
|-------|-------|------|-----------------|
| 1 | 1-3 | O que é JS | Introdução, console.log |
| 2 | 4-10 | Variáveis | let, const, tipos (string, number, boolean) |
| 3 | 11-14 | Operadores | Matemáticos, comparação, lógicos |
| 4 | 15-20 | Decisão | if, else, else if, switch |
| 5 | 21-28 | Funções | function, parâmetros, return, arrow, callbacks |
| 6 | 29-36 | Arrays | Criação, métodos, for, forEach, map, filter |
| 7 | 37-42 | Objetos | Chave/valor, desestruturação, JSON |
| 8 | 43-50 | DOM | Seletores, manipulação, classList |
| 9 | 51-54 | Criar/remover | createElement, appendChild, remove |
| 10 | 55-62 | Eventos | click, submit, input, keydown, preventDefault |
| 11 | 63-66 | Projeto To-do | Integrando DOM + eventos + arrays |
| 12 | 67-70 | Storage | localStorage, sessionStorage, JSON |
| 13 | 71-73 | Timers | setTimeout, setInterval |
| 14 | 74-79 | Async/API | fetch, async/await, try/catch, GET/POST |
| 15 | 80 | Projeto final | App completo com tudo |

---

## Estimativa de tempo

| Métrica | Tempo |
|---------|-------|
| Leitura total | ~178 min |
| Prática total | ~154 min |
| **Total bruto** | **~5h32min** |
| **Com pausas e releituras (+30%)** | **~7h** |

### Por perfil de aluno

| Perfil | Tempo estimado |
|--------|---------------|
| Focado e rápido | ~5h |
| Normal (releituras, experimentação) | ~7h |
| Com mais dificuldade | ~8-9h |

**Recomendação:** Dividir em 2-3 sessões de estudo. Sugerir pausas a cada ~25 cards.

---

## Princípios didáticos para o executor

### 1. Isolamento máximo
- **UM conceito por card.** Nunca misture `if` com `for` no mesmo card.
- Se um conceito tem pré-requisito, garanta que o card anterior já ensinou.

### 2. Analogia antes do código
- Todo card conceitual começa com analogia do mundo real.
- Use `.analogy` callout para destacar.
- Analogias devem ser familiares para adolescentes (escola, jogos, redes sociais, comida).

### 3. Mostrar, depois explicar
- O painel de código (terminal) mostra o código completo.
- O painel de explicação desconstrói linha por linha.
- O preview mostra o resultado visual.

### 4. Exemplo depois de conceito
- Cards pares (conceito) → cards ímpares (exemplo) quando possível.
- O exemplo deve ser algo que o aluno reconheça (perfil, calculadora, lista).

### 5. Erros comuns como callouts .rule
- Cada bloco deve ter pelo menos 1 card com "erros comuns" em `.rule` callout.
- Ex: esquecer `===`, esquecer `preventDefault`, esquecer `JSON.parse`.

### 6. Preview funcional
- O preview deve simular o resultado real sempre que possível.
- Para cards de console.log, mostrar uma "janela de console" no preview.
- Para cards de DOM, mostrar o HTML sendo manipulado.
- Para cards de API, mostrar dados retornados em cards visuais.

### 7. Progressão gradual
- Blocos 1-4: fundamentos puros (variáveis, operadores, decisão) — **sem DOM**
- Blocos 5-7: estruturas de dados (funções, arrays, objetos) — **sem DOM**
- Blocos 8-10: conectar JS ao HTML (DOM, eventos) — **agora junta tudo**
- Blocos 11-15: projetos e features avançadas (storage, async, API)

### 8. Formato do preview para JS
Para simular o console no preview (quando o resultado não é visual):
```html
<div style="background:#161B22;color:#C9D1D9;padding:12px;border-radius:8px;font-family:monospace;font-size:13px;">
  <div style="color:#8B949E;margin-bottom:4px;">// Console</div>
  <div><span style="color:#79C0FF;">></span> console.log("Olá!")</div>
  <div style="color:#2FBF71;">Olá!</div>
</div>
```

---

## Ementa do PDF coberta

| Tópico da ementa | Cards |
|------------------|-------|
| Estrutura | 1-3 |
| Inspecionando elementos | 44 |
| Seletores JS (querySelector, querySelectorAll, byID) | 45-47 |
| Manipulação (textContent, innerHTML, style, classList, remove, toggle, setAttribute, createElement, appendChild) | 48-54 |
| Variáveis (let, const, var, tipos, combinando) | 4-10 |
| Operadores (comparação, lógicos) | 11-14 |
| Estrutura de decisão (if, else if, else, switch) | 15-20 |
| Funções (map, for, each, fetch, callbacks) | 21-28 |
| Objetos (JSON, propriedades, desestruturação) | 37-42 |
| Arrays & Loops (push, length, map, filter, forEach, find, for) | 29-36 |
| Eventos (addEventListener, click, submit, input, change, keydown, preventDefault, target) | 55-62 |
| LocalStorage & Session Storage | 67-70 |
| setTimeout & setInterval | 71-73 |
| Async/await (try/catch) | 74-77 |
| APIs (fetch, get, post, headers, stringify, parse, status) | 75-79 |

### Tópicos da ementa NÃO incluídos (motivo)

| Tópico | Motivo | Sugestão |
|--------|--------|----------|
| WaitElement/MutationObserver | Muito avançado para módulo básico | Incluir no módulo Vibecoding |
| Google Sheets como DB / Supabase | Requer setup externo | Incluir no módulo Projetos |
| Autenticação básica | Depende de backend | Incluir no módulo Projetos |
| Integração com IA | Depende de API keys | Incluir no módulo Vibecoding |
| Regex | Muito avançado para 80 cards | Incluir como card bônus ou módulo avançado |

---

## Instruções para o executor (IA Senior)

### Antes de começar
1. Ler `shared/styles.css` para entender as variáveis CSS existentes
2. Ler `shared/app.js` para entender o sistema de renderização
3. Ler `html-module/cards.json` como referência de formato
4. Ler `css-module/cards.json` como referência de formato

### Passos de execução
1. **Adicionar classes JS ao `shared/styles.css`** — As novas classes de syntax highlighting (`.keyword`, `.func`, `.str`, `.num`, `.bool`, `.op`, `.dom`, `.method`, `.param`)
2. **Criar `js-module/index.html`** — Copiar de `html-module/index.html`, ajustar título e path do JSON
3. **Criar `js-module/cards.json`** — Os 80 cards completos seguindo este plano
4. **Atualizar `documentation.md`** — Adicionar seção do módulo JS

### Regras de qualidade
- Todo `code` deve ter syntax highlighting correto (sem texto cru)
- Todo `preview` deve renderizar algo visual (nunca vazio)
- Todo `explanation` deve ter pelo menos 1 callout (`.analogy`, `.tip`, `.rule` ou `.try-it`)
- Manter o tom informal e acessível — público: adolescentes
- Usar "você" e nunca "o aluno" ou "o usuário"
- Manter textos curtos — máximo 3-4 parágrafos por seção de explicação
- Todo card de exemplo prático deve ter preview interativo/visual rico
- **Idioma:** Todo conteúdo em português do Brasil

### Validação final
- [ ] 80 cards no JSON com schema correto (6 campos)
- [ ] Todos os cards têm title, read, practice, filename, explanation, code, preview
- [ ] Syntax highlighting consistente usando as classes definidas
- [ ] Progressão pedagógica: nenhum card usa conceito ainda não ensinado
- [ ] Nenhum card vazio ou placeholder
- [ ] Preview funcional em todos os cards
- [ ] JSON válido (sem trailing commas, aspas corretas)
- [ ] index.html funcional com `npx serve .` na raiz do projeto
