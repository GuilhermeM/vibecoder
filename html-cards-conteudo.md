# HTML - Cards de Conteúdo (Parte 1: Estrutura & Tags + Elementos + Atributos)

---

## CARD 1 — O que é HTML?
**Tempo: ~2 min leitura | 0 min prática**

### Explicação
HTML é a **linguagem que monta a estrutura** de toda página na internet. Pensa nele como o **esqueleto** de um site — sem HTML, não existe página.

Toda página que você acessa (Instagram, Google, YouTube) é feita de HTML por baixo.

HTML não é uma linguagem de programação. É uma linguagem de **marcação** — ela diz pro navegador: "isso aqui é um título", "isso é um parágrafo", "isso é uma imagem".

> Analogia: Se um site fosse uma casa, HTML seria as paredes, portas e janelas. CSS seria a pintura e decoração. JS seria a eletricidade e automação.

---

## CARD 2 — Tags: como HTML funciona
**Tempo: ~3 min leitura | 2 min prática**

### Explicação
HTML funciona com **tags**. Tags são comandos entre `< >` que dizem o que cada coisa é.

Quase toda tag **abre** e **fecha**:

### Bloco de código
```html
<!-- Tag que ABRE e FECHA -->
<p>Isso é um parágrafo</p>

<!-- Algumas tags NÃO precisam fechar -->
<img src="foto.jpg">
<br>
<hr>
```

**Regra de ouro:** abriu tag? Fecha tag. Esqueceu de fechar = bug.

---

## CARD 3 — Estrutura base de um HTML
**Tempo: ~4 min leitura | 5 min prática**

### Explicação
Todo arquivo HTML tem a mesma estrutura. Sempre. Decore isso:

### Bloco de código
```html
<!DOCTYPE html>       <!-- Diz pro navegador: "isso é HTML5" -->
<html lang="pt-BR">   <!-- Abre o documento. lang = idioma -->

<head>
  <!-- CABEÇA: coisas invisíveis (configs, título, links) -->
  <meta charset="UTF-8">              <!-- Aceita acentos: ã, é, ç -->
  <meta name="viewport"
    content="width=device-width,
    initial-scale=1.0">                <!-- Funciona no celular -->
  <title>Meu Site</title>             <!-- Texto na aba do navegador -->
</head>

<body>
  <!-- CORPO: tudo que aparece na tela -->
  <h1>Olá mundo!</h1>
  <p>Meu primeiro site.</p>
</body>

</html>
```

**Resumo rápido:**
- `<!DOCTYPE html>` → "é HTML5"
- `<html>` → contêiner de tudo
- `<head>` → configs invisíveis
- `<body>` → o que aparece na tela

### Prática
> Copie o código acima, cole no bloco de código, e mude o título e o texto. Veja o resultado.

---

## CARD 4 — Tags do `<head>`: meta, title, link, script
**Tempo: ~3 min leitura | 3 min prática**

### Explicação
O `<head>` é o **bastidor** da página. Nada ali aparece na tela, mas tudo ali configura como a página funciona.

### Bloco de código
```html
<head>
  <!-- Aceitar acentos -->
  <meta charset="UTF-8">

  <!-- Funcionar bem no celular -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Texto que aparece na ABA do navegador -->
  <title>Minha Loja</title>

  <!-- Conecta um arquivo CSS (estilo visual) -->
  <link rel="stylesheet" href="style.css">

  <!-- Conecta um arquivo JS (interatividade) -->
  <script src="app.js"></script>
</head>
```

**Quando usar cada um:**
| Tag | Faz o quê |
|---|---|
| `<meta>` | Configurações da página |
| `<title>` | Nome na aba do navegador |
| `<link>` | Puxa arquivo CSS externo |
| `<script>` | Puxa arquivo JS externo |

---

## CARD 5 — Elementos de texto: h1-h6, p, span
**Tempo: ~3 min leitura | 4 min prática**

### Explicação
Títulos e textos são o básico de qualquer página.

### Bloco de código
```html
<!-- Títulos: h1 é o maior, h6 o menor -->
<h1>Título principal</h1>    <!-- Use 1 por página -->
<h2>Subtítulo</h2>           <!-- Seções -->
<h3>Sub-subtítulo</h3>       <!-- Subseções -->

<!-- Parágrafo: blocos de texto -->
<p>Isso é um parágrafo. Ele ocupa uma linha inteira.</p>
<p>Outro parágrafo. Cada <p> pula linha automaticamente.</p>

<!-- Span: texto DENTRO de outro texto, sem pular linha -->
<p>O preço é <span>R$ 49,90</span> com desconto.</p>
```

**Diferença chave:**
- `<p>` = bloco (pula linha antes e depois)
- `<span>` = inline (fica na mesma linha)

---

## CARD 6 — Links e imagens: a, img
**Tempo: ~3 min leitura | 4 min prática**

### Explicação
Links levam pra outros lugares. Imagens mostram fotos e ícones.

### Bloco de código
```html
<!-- Link: leva pra outra página -->
<a href="https://google.com">Ir pro Google</a>

<!-- Link que abre em nova aba -->
<a href="https://google.com" target="_blank">
  Abrir em nova aba
</a>

<!-- Imagem -->
<img src="foto.jpg" alt="Descrição da foto">

<!-- Imagem da internet -->
<img
  src="https://placekitten.com/300/200"
  alt="Um gatinho fofo"
>

<!-- Link com imagem dentro (imagem clicável) -->
<a href="https://google.com">
  <img src="logo.png" alt="Logo">
</a>
```

**Importante:**
- `href` = pra onde o link vai
- `src` = de onde vem a imagem
- `alt` = texto alternativo (acessibilidade + SEO)

---

## CARD 7 — Containers: div, section, header, footer, nav, main
**Tempo: ~4 min leitura | 5 min prática**

### Explicação
Containers são **caixas invisíveis** que organizam o conteúdo. Sozinhos não fazem nada visual — mas sem eles, impossível montar layouts.

### Bloco de código
```html
<!-- div: caixa genérica. Serve pra tudo. -->
<div>
  <p>Conteúdo dentro de uma caixa</p>
</div>

<!-- Tags SEMÂNTICAS: igual div, mas com significado -->
<header>
  <!-- Topo do site: logo, menu -->
  <nav>
    <a href="/">Home</a>
    <a href="/sobre">Sobre</a>
  </nav>
</header>

<main>
  <!-- Conteúdo principal da página -->
  <section>
    <!-- Uma seção do conteúdo -->
    <h2>Nossos produtos</h2>
    <p>Veja o catálogo completo.</p>
  </section>
</main>

<footer>
  <!-- Rodapé: copyright, links extras -->
  <p>&copy; 2025 Minha Empresa</p>
</footer>
```

**Quando usar o quê:**
| Tag | Quando usar |
|---|---|
| `<div>` | Quando nenhuma outra se encaixa |
| `<header>` | Topo da página ou de uma seção |
| `<nav>` | Menu de navegação |
| `<main>` | Conteúdo principal (1 por página) |
| `<section>` | Agrupar conteúdo relacionado |
| `<footer>` | Rodapé |

---

## CARD 8 — Botões e formulários: button, form, input, label
**Tempo: ~4 min leitura | 6 min prática**

### Explicação
Formulários capturam dados do usuário. É assim que login, cadastro e busca funcionam.

### Bloco de código
```html
<!-- Botão simples -->
<button>Clique aqui</button>

<!-- Formulário completo -->
<form>
  <!-- Label + Input: sempre juntos -->
  <label for="nome">Seu nome:</label>
  <input type="text" id="nome" placeholder="Digite seu nome">

  <label for="email">Seu email:</label>
  <input type="email" id="email" placeholder="seu@email.com">

  <label for="senha">Senha:</label>
  <input type="password" id="senha" placeholder="********">

  <!-- Botão de enviar -->
  <button type="submit">Enviar</button>
</form>
```

**Tipos de input mais usados:**
| type="" | O que faz |
|---|---|
| `text` | Texto livre |
| `email` | Valida se é email |
| `password` | Esconde o texto |
| `number` | Só números |
| `tel` | Telefone |
| `checkbox` | Caixinha de marcar |
| `radio` | Escolha única |

---

## CARD 9 — Mais formulários: select, textarea
**Tempo: ~2 min leitura | 3 min prática**

### Explicação
Além de inputs, existem outros campos úteis.

### Bloco de código
```html
<!-- Dropdown (menu de seleção) -->
<label for="estado">Estado:</label>
<select id="estado" name="estado">
  <option value="">Selecione...</option>
  <option value="SP">São Paulo</option>
  <option value="RJ">Rio de Janeiro</option>
  <option value="MG">Minas Gerais</option>
</select>

<!-- Área de texto grande (mensagens, comentários) -->
<label for="msg">Mensagem:</label>
<textarea id="msg" name="msg"
  placeholder="Escreva sua mensagem aqui..."
  rows="4">
</textarea>
```

---

## CARD 10 — Listas: ul, ol, li
**Tempo: ~2 min leitura | 3 min prática**

### Explicação
Listas servem pra listar coisas (duh). Menus de navegação também são listas.

### Bloco de código
```html
<!-- Lista SEM ordem (bolinhas) -->
<ul>
  <li>Café</li>
  <li>Açúcar</li>
  <li>Leite</li>
</ul>

<!-- Lista COM ordem (números) -->
<ol>
  <li>Ligar o forno</li>
  <li>Colocar a massa</li>
  <li>Esperar 30 minutos</li>
</ol>

<!-- Lista usada como MENU (muito comum) -->
<nav>
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/produtos">Produtos</a></li>
    <li><a href="/contato">Contato</a></li>
  </ul>
</nav>
```

**Regra:** `<ul>` ou `<ol>` sempre contém `<li>` dentro. Nunca coloque texto solto direto.

---

## CARD 11 — Tabelas: table, tr, td, th
**Tempo: ~3 min leitura | 4 min prática**

### Explicação
Tabelas exibem dados organizados em linhas e colunas. Use pra dados, **nunca** pra montar layout.

### Bloco de código
```html
<table>
  <!-- Cabeçalho da tabela -->
  <tr>
    <th>Nome</th>      <!-- th = célula de cabeçalho (negrito) -->
    <th>Idade</th>
    <th>Cidade</th>
  </tr>
  <!-- Linhas de dados -->
  <tr>
    <td>Ana</td>       <!-- td = célula de dados -->
    <td>22</td>
    <td>São Paulo</td>
  </tr>
  <tr>
    <td>João</td>
    <td>19</td>
    <td>Rio de Janeiro</td>
  </tr>
</table>
```

**Estrutura:** `<table>` > `<tr>` (linha) > `<td>` ou `<th>` (célula)

---

## CARD 12 — Embed: iframe, svg
**Tempo: ~2 min leitura | 3 min prática**

### Explicação
Iframe coloca outra página dentro da sua. SVG é imagem vetorial feita com código.

### Bloco de código
```html
<!-- Iframe: incorpora outra página/vídeo -->
<iframe
  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
  width="560"
  height="315"
  title="Vídeo do YouTube">
</iframe>

<!-- SVG: desenho vetorial direto no HTML -->
<svg width="100" height="100">
  <circle cx="50" cy="50" r="40"
    fill="#7C3AED" stroke="#000" stroke-width="2">
  </circle>
</svg>
<!-- Isso desenha um círculo roxo na tela! -->
```

---

## CARD 13 — Atributos essenciais: id, class
**Tempo: ~3 min leitura | 4 min prática**

### Explicação
Atributos são **informações extras** dentro das tags. Os dois mais importantes: `id` e `class`.

### Bloco de código
```html
<!-- ID: identificador ÚNICO. Só 1 por página. -->
<div id="banner-principal">
  <h1>Bem-vindo!</h1>
</div>

<!-- CLASS: pode repetir em vários elementos. -->
<div class="card">
  <h3>Produto 1</h3>
  <p>R$ 29,90</p>
</div>
<div class="card">
  <h3>Produto 2</h3>
  <p>R$ 49,90</p>
</div>
<div class="card destaque">  <!-- pode ter várias classes -->
  <h3>Produto 3</h3>
  <p>R$ 99,90</p>
</div>
```

**Quando usar:**
| Atributo | Quando |
|---|---|
| `id` | Elemento único (ex: header, formulário principal) |
| `class` | Elementos que compartilham estilo (ex: cards, botões) |

> Dica pro vibecoding: quando pedir código pra IA, fale "coloca a class 'card' em cada item" — a IA entende.

---

## CARD 14 — Atributos de conteúdo: src, href, placeholder, type, name, value
**Tempo: ~3 min leitura | 4 min prática**

### Explicação
Cada tag tem atributos específicos. Aqui os mais usados:

### Bloco de código
```html
<!-- src: de onde vem o conteúdo (imagens, scripts) -->
<img src="foto.jpg" alt="foto">
<script src="app.js"></script>

<!-- href: pra onde vai (links, CSS) -->
<a href="https://site.com">Link</a>
<link rel="stylesheet" href="style.css">

<!-- placeholder: texto fantasma dentro do input -->
<input type="text" placeholder="Digite aqui...">

<!-- type: define o tipo do input -->
<input type="email">
<input type="password">
<input type="number">

<!-- name + value: dados enviados pelo formulário -->
<input type="text" name="usuario" value="João">
<!-- Quando enviar o form: usuario=João -->

<!-- Juntando tudo num exemplo real -->
<form>
  <input
    type="email"
    name="email"
    placeholder="Seu melhor email"
    value=""
  >
  <button type="submit">Cadastrar</button>
</form>
```

---

## CARD 15 — Projeto prático: Mini página completa
**Tempo: ~2 min leitura | 10 min prática**

### Explicação
Agora junte tudo que aprendeu. Monte essa página do zero digitando (sem copiar!):

### Bloco de código
```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Meu Portfólio</title>
</head>
<body>

  <header>
    <nav>
      <a href="#sobre">Sobre</a>
      <a href="#projetos">Projetos</a>
      <a href="#contato">Contato</a>
    </nav>
  </header>

  <main>
    <section id="sobre">
      <h1>Eu sou um Vibecoder</h1>
      <p>Aprendo a criar apps usando IA.</p>
      <img src="https://placekitten.com/400/200" alt="Foto de exemplo">
    </section>

    <section id="projetos">
      <h2>Meus Projetos</h2>
      <div class="card">
        <h3>Landing Page</h3>
        <p>Uma página de captura de emails.</p>
      </div>
      <div class="card">
        <h3>Teste A/B</h3>
        <p>Variação de botão de compra.</p>
      </div>
    </section>

    <section id="contato">
      <h2>Fale comigo</h2>
      <form>
        <label for="nome">Nome:</label>
        <input type="text" id="nome" placeholder="Seu nome">

        <label for="email">Email:</label>
        <input type="email" id="email" placeholder="seu@email.com">

        <label for="msg">Mensagem:</label>
        <textarea id="msg" placeholder="Escreva aqui..."></textarea>

        <button type="submit">Enviar</button>
      </form>
    </section>
  </main>

  <footer>
    <p>&copy; 2025 - Feito com vibecoding</p>
  </footer>

</body>
</html>
```

---

# RESUMO DE TEMPO POR CARD

| Card | Tema | Leitura | Prática | Total |
|------|------|---------|---------|-------|
| 1 | O que é HTML? | 2 min | 0 min | **2 min** |
| 2 | Tags: como funciona | 3 min | 2 min | **5 min** |
| 3 | Estrutura base HTML | 4 min | 5 min | **9 min** |
| 4 | Tags do head | 3 min | 3 min | **6 min** |
| 5 | Textos: h1-h6, p, span | 3 min | 4 min | **7 min** |
| 6 | Links e imagens | 3 min | 4 min | **7 min** |
| 7 | Containers semânticos | 4 min | 5 min | **9 min** |
| 8 | Botões e formulários | 4 min | 6 min | **10 min** |
| 9 | Select e textarea | 2 min | 3 min | **5 min** |
| 10 | Listas | 2 min | 3 min | **5 min** |
| 11 | Tabelas | 3 min | 4 min | **7 min** |
| 12 | Iframe e SVG | 2 min | 3 min | **5 min** |
| 13 | Atributos: id, class | 3 min | 4 min | **7 min** |
| 14 | Atributos de conteúdo | 3 min | 4 min | **7 min** |
| 15 | Projeto prático completo | 2 min | 10 min | **12 min** |

---

# TOTAIS

| Métrica | Tempo |
|---------|-------|
| **Leitura total** | ~43 min |
| **Prática total** | ~60 min |
| **TOTAL HTML completo** | **~1h43min** |
| **Com pausas e dúvidas (+30%)** | **~2h15min** |

---

# ESTIMATIVA REALISTA

Para um adolescente iniciante absorver toda essa base de HTML:
- **Cenário rápido (focado):** ~2 horas
- **Cenário normal:** ~2h30 a 3h (com releituras e experimentação)
- **Cenário com dificuldade:** ~3h30 a 4h

Isso cabe tranquilamente em **1 dia** do plano (3h/dia), sobrando tempo pra revisão.
