# Módulo Shopify Liquid — Currículo Completo

**Pré-requisitos:** Módulos HTML, CSS e JavaScript completos.
**Total de cards:** 132
**Engine de preview:** [LiquidJS](https://liquidjs.com/) rodando no browser com dados mock de uma loja Shopify fictícia.

---

## Arquitetura técnica do módulo

### Preview com LiquidJS

Diferente dos módulos anteriores (preview estático em HTML), o módulo Liquid usa **LiquidJS** para renderizar templates em tempo real:

1. O painel **Terminal** mostra o código Liquid com syntax highlighting
2. O painel **Preview** renderiza o template via LiquidJS contra um objeto `mockStore` com dados fictícios de loja Shopify
3. O aluno vê o output HTML renderizado — como se estivesse no browser de um cliente da loja

```
Terminal (código)          →  LiquidJS engine  →  Preview (resultado)
{{ product.title }}        →  engine.render()  →  "Camiseta Vibe"
{% for p in products %}    →  + mockStore data  →  <ul><li>...</li></ul>
```

### Mock data (`mockStore`)

Um JSON com dados realistas simulando os objetos globais do Shopify:

```json
{
  "shop": { "name": "Vibe Store", "currency": "BRL", "money_format": "R$ {{amount}}", ... },
  "product": { "title": "Camiseta Vibe", "price": 7990, "compare_at_price": 9990, "available": true, "variants": [...], "images": [...], "tags": [...], ... },
  "collection": { "title": "Verão 2025", "products": [...], "products_count": 12, ... },
  "cart": { "item_count": 3, "total_price": 15970, "items": [...], ... },
  "customer": { "first_name": "Maria", "email": "maria@email.com", "orders_count": 5, ... },
  "page_title": "Camiseta Vibe — Vibe Store",
  "linklists": { "main-menu": { "links": [...] } },
  "settings": { "color_primary": "#EF2D56", "logo": "...", ... }
}
```

### Syntax highlighting (novas classes para Liquid)

| Classe | Variável | Cor | Elemento |
|--------|----------|-----|----------|
| `.lq-delim` | `--syn-lq-delim` | `#FFA657` | Delimitadores `{{ }}` e `{% %}` |
| `.lq-obj` | `--syn-lq-object` | `#79C0FF` | Objetos: `product`, `shop`, `cart` |
| `.lq-prop` | `--syn-lq-prop` | `#C9D1D9` | Propriedades: `.title`, `.price` |
| `.lq-tag` | `--syn-lq-tag` | `#FF7B72` | Tags: `if`, `for`, `assign`, `render` |
| `.lq-filter` | `--syn-lq-filter` | `#D2A8FF` | Filtros: `money`, `upcase`, `where` |
| `.lq-str` | `--syn-lq-string` | `#A5D6FF` | Strings entre aspas |
| `.lq-num` | `--syn-lq-number` | `#FFA657` | Números |
| `.lq-op` | `--syn-lq-operator` | `#FF7B72` | Operadores: `==`, `!=`, `>`, `contains` |
| `.lq-bool` | `--syn-lq-boolean` | `#FFA657` | `true`, `false`, `nil`, `blank`, `empty` |
| `.lq-pipe` | `--syn-lq-pipe` | `#D2A8FF` | Pipe `\|` |
| `.lq-comment` | `--syn-lq-comment` | `#8B949E` | Conteúdo de `{% comment %}` |

Reutiliza as classes HTML existentes (`.tag`, `.attr`, `.value`, `.text`) para a parte HTML dos templates.

---

## Bloco 1 — Introdução: O Universo Shopify (cards 1-5)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 1 | O que é Shopify? | ~2 min | — | Diagrama: fluxo lojista → tema → cliente |
| 2 | O que é um tema? | ~2 min | — | Screenshot anotado de uma loja com áreas destacadas |
| 3 | O que é Liquid? | ~2 min | — | Diagrama: HTML estático vs HTML + Liquid = dinâmico |
| 4 | A trindade do tema: HTML + CSS + Liquid | ~2 min | — | Comparação visual: HTML sozinho vs com Liquid injetando dados |
| 5 | Como o Liquid funciona: do servidor ao navegador | ~2 min | — | Fluxo: request → Shopify server → Liquid → HTML → browser |

**Conceitos:** Shopify como plataforma SaaS, temas como camada visual, Liquid como template language server-side, diferença entre Liquid e JavaScript (server vs client), analogia: Liquid é o garçom que pega os dados da cozinha (banco) e entrega na mesa (HTML).

---

## Bloco 2 — Sintaxe Fundamental (cards 6-14)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 6 | Dois tipos de delimitadores: `{{ }}` e `{% %}` | ~2 min | ~1 min | Código com delimitadores coloridos → output |
| 7 | Output tags: mostrando dados com `{{ }}` | ~2 min | ~2 min | `{{ shop.name }}` → "Vibe Store" renderizado |
| 8 | Dot notation: acessando propriedades | ~2 min | ~2 min | `{{ product.title }}`, `{{ product.price }}` → valores |
| 9 | Logic tags: controlando o fluxo com `{% %}` | ~2 min | ~2 min | `{% if product.available %}` → mostra/esconde |
| 10 | Filtros: transformando dados com `\|` | ~2 min | ~2 min | `{{ "hello" \| upcase }}` → "HELLO" |
| 11 | Encadeando filtros: pipe após pipe | ~2 min | ~2 min | `{{ "hello world" \| upcase \| split: " " }}` |
| 12 | Whitespace control: `{{- -}}` e `{%- -%}` | ~2 min | ~2 min | Diff visual: com e sem whitespace control |
| 13 | Comentários: `{% comment %}` | ~1 min | ~1 min | Template com comentários → output limpo |
| 14 | Exemplo prático: seu primeiro template Liquid | ~2 min | ~3 min | Template completo de saudação renderizado |

---

## Bloco 3 — Tipos de dados e Variáveis (cards 15-22)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 15 | Tipos de dado em Liquid: string, number, boolean, nil | ~2 min | ~1 min | Tabela visual de tipos com exemplos |
| 16 | Truthy e falsy: o que é "verdadeiro" em Liquid? | ~2 min | ~2 min | Tabela: tudo é truthy exceto `nil` e `false` |
| 17 | assign: criando variáveis locais | ~2 min | ~2 min | `{% assign greeting = "Olá" %}` → uso no template |
| 18 | capture: guardando blocos inteiros de texto | ~2 min | ~2 min | `{% capture full_name %}...{% endcapture %}` |
| 19 | increment e decrement | ~2 min | ~1 min | Contadores independentes |
| 20 | Escopo de variáveis: onde elas existem? | ~2 min | ~2 min | Diagrama: variável criada num `for` vs fora |
| 21 | Concatenação e interpolação | ~2 min | ~2 min | Montando strings com `append` e `prepend` |
| 22 | Exemplo prático: variáveis numa página de produto | ~2 min | ~3 min | Template com preço original, desconto, preço final |

---

## Bloco 4 — Condicionais (cards 23-31)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 23 | if: se o produto está disponível | ~2 min | ~2 min | Botão "Comprar" aparece/desaparece |
| 24 | else: o plano B | ~2 min | ~2 min | "Comprar" vs "Esgotado" |
| 25 | elsif: múltiplas condições | ~2 min | ~2 min | Badge: "Novo", "Promoção", "Esgotado" |
| 26 | unless: a negação elegante | ~2 min | ~2 min | `{% unless product.available %}Esgotado{% endunless %}` |
| 27 | case/when: switch em Liquid | ~2 min | ~2 min | Template por tipo de produto |
| 28 | Operadores de comparação: `==`, `!=`, `>`, `<`, `>=`, `<=` | ~2 min | ~2 min | Comparações de preço |
| 29 | Operadores lógicos: `and`, `or` | ~2 min | ~2 min | `{% if product.available and product.price < 10000 %}` |
| 30 | `contains`: buscando dentro de strings e arrays | ~2 min | ~2 min | `{% if product.tags contains "promoção" %}` |
| 31 | Exemplo prático: sistema de badges de produto | ~3 min | ~4 min | Card de produto com badges condicionais |

---

## Bloco 5 — Loops (cards 32-41)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 32 | for: repetindo para cada item | ~2 min | ~2 min | `{% for product in collection.products %}` → lista |
| 33 | O objeto forloop: index, first, last, length | ~2 min | ~2 min | Indicadores visuais de posição no loop |
| 34 | forloop.index vs forloop.index0 | ~2 min | ~1 min | Numeração começando em 1 vs 0 |
| 35 | limit e offset: controlando o range | ~2 min | ~2 min | "Primeiros 4 produtos" vs "pule os 2 primeiros" |
| 36 | reversed: iterando ao contrário | ~1 min | ~1 min | Lista invertida |
| 37 | break e continue: escapando do loop | ~2 min | ~2 min | Parar no primeiro esgotado / pular esgotados |
| 38 | else no for: quando a lista está vazia | ~2 min | ~2 min | `{% for %}...{% else %}Nenhum produto{% endfor %}` |
| 39 | cycle: alternando valores | ~2 min | ~2 min | Classes CSS `odd`/`even` em linhas de tabela |
| 40 | tablerow: gerando tabelas HTML | ~2 min | ~2 min | Grid de produtos com `tablerow` |
| 41 | Exemplo prático: grid de coleção com 3 colunas | ~3 min | ~4 min | Grid responsivo de produtos |

---

## Bloco 6 — Filtros de String (cards 42-51)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 42 | upcase e downcase | ~1 min | ~1 min | Transformação visual de texto |
| 43 | capitalize: primeira letra maiúscula | ~1 min | ~1 min | Nome de produto formatado |
| 44 | strip, lstrip, rstrip: removendo espaços | ~2 min | ~1 min | Antes/depois com espaços visíveis |
| 45 | truncate e truncatewords | ~2 min | ~2 min | Descrição de produto cortada com "..." |
| 46 | replace e remove | ~2 min | ~2 min | Limpando strings |
| 47 | split e join | ~2 min | ~2 min | Tags como string → array → badges |
| 48 | prepend e append | ~2 min | ~2 min | Montando URLs e paths |
| 49 | strip_html e escape | ~2 min | ~2 min | Limpando HTML de descrições |
| 50 | newline_to_br e strip_newlines | ~1 min | ~1 min | Formatando texto com quebras de linha |
| 51 | Exemplo prático: card de produto com texto formatado | ~2 min | ~3 min | Card completo usando múltiplos filtros |

---

## Bloco 7 — Filtros de Número e Matemática (cards 52-57)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 52 | plus, minus, times, divided_by | ~2 min | ~2 min | Cálculos de desconto |
| 53 | modulo: resto da divisão | ~2 min | ~1 min | Linhas alternadas em grids |
| 54 | round, ceil, floor | ~2 min | ~1 min | Formatação de avaliações (4.7 → 5 estrelas) |
| 55 | money e money_with_currency | ~2 min | ~2 min | `{{ 7990 \| money }}` → "R$ 79,90" |
| 56 | abs e at_least, at_most | ~2 min | ~1 min | Garantindo valores mínimos/máximos |
| 57 | Exemplo prático: calculadora de desconto | ~2 min | ~3 min | Preço original, % off, preço final formatado |

---

## Bloco 8 — Filtros de Array (cards 58-66)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 58 | first e last | ~1 min | ~1 min | Primeira/última imagem do produto |
| 59 | size: contando itens | ~1 min | ~1 min | "12 produtos nesta coleção" |
| 60 | sort e sort_natural | ~2 min | ~2 min | Produtos ordenados por título |
| 61 | reverse | ~1 min | ~1 min | Ordem inversa |
| 62 | map: extraindo uma propriedade de cada item | ~2 min | ~2 min | `{{ collection.products \| map: "title" }}` |
| 63 | where: filtrando itens por condição | ~3 min | ~2 min | `{{ products \| where: "available", true }}` |
| 64 | concat e uniq | ~2 min | ~2 min | Juntando arrays sem duplicatas |
| 65 | compact: removendo nils | ~1 min | ~1 min | Limpando arrays incompletos |
| 66 | Exemplo prático: filtro de produtos disponíveis | ~2 min | ~3 min | Lista filtrada e ordenada |

---

## Bloco 9 — Filtros de URL e Media (cards 67-73)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 67 | asset_url: linkando CSS, JS e imagens | ~2 min | ~2 min | `{{ 'style.css' \| asset_url }}` |
| 68 | asset_img_url: imagens de assets | ~2 min | ~1 min | Logo da loja com tamanho controlado |
| 69 | img_url e image_url: imagens de produto | ~3 min | ~2 min | Produto em diferentes tamanhos (100x, 300x, 600x) |
| 70 | file_url e file_img_url | ~1 min | ~1 min | Arquivos uploadados |
| 71 | url_encode e url_decode | ~2 min | ~1 min | Parâmetros de URL seguros |
| 72 | link_to e link_to_tag | ~2 min | ~2 min | Gerando links HTML automaticamente |
| 73 | Exemplo prático: galeria de imagens do produto | ~2 min | ~3 min | Grid de thumbs com imagens responsivas |

---

## Bloco 10 — Filtros de Data e Cor (cards 74-79)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 74 | date: formatando datas | ~2 min | ~2 min | `{{ article.published_at \| date: "%d/%m/%Y" }}` |
| 75 | Formatos de data: %Y, %m, %d, %H, %M | ~2 min | ~2 min | Tabela de formatos com exemplos |
| 76 | color_to_rgb, color_to_hsl | ~2 min | ~1 min | Convertendo cores de settings |
| 77 | color_modify: lighten, darken | ~2 min | ~2 min | Gerando variações de cor do tema |
| 78 | color_mix e color_brightness | ~2 min | ~1 min | Paleta gerada a partir de uma cor primária |
| 79 | Exemplo prático: artigo de blog com data e cores do tema | ~2 min | ~3 min | Card de artigo estilizado |

---

## Bloco 11 — Filtros Especiais do Shopify (cards 80-86)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 80 | default: valor padrão quando nil/vazio | ~2 min | ~2 min | `{{ product.metafield \| default: "N/A" }}` |
| 81 | json: convertendo pra JSON | ~2 min | ~2 min | Passando dados Liquid pra JavaScript |
| 82 | t (translate): traduções e i18n | ~2 min | ~2 min | `{{ 'products.add_to_cart' \| t }}` |
| 83 | pluralize: singular/plural | ~1 min | ~1 min | "1 item" vs "3 items" |
| 84 | handle e handleize | ~2 min | ~1 min | Convertendo títulos em URLs |
| 85 | weight_with_unit e format_address | ~2 min | ~1 min | Dados formatados para exibição |
| 86 | Exemplo prático: card de produto multilíngue | ~2 min | ~3 min | Mesmo produto em PT e EN |

---

## Bloco 12 — Objeto `shop` (cards 87-89)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 87 | shop: dados globais da loja | ~2 min | ~2 min | `{{ shop.name }}`, `{{ shop.email }}`, `{{ shop.currency }}` |
| 88 | shop.metafields e shop.published_locales | ~2 min | ~1 min | Dados customizados da loja |
| 89 | Exemplo prático: footer com dados da loja | ~2 min | ~3 min | Footer completo com nome, email, moeda |

---

## Bloco 13 — Objeto `product` (cards 90-97)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 90 | product: o objeto mais importante do Shopify | ~3 min | ~2 min | Diagrama: todas as propriedades do product |
| 91 | Propriedades básicas: title, description, handle, vendor, type | ~2 min | ~2 min | Card com dados básicos |
| 92 | Preços: price, compare_at_price, price_varies | ~2 min | ~2 min | Exibição de preço com/sem desconto |
| 93 | Disponibilidade: available, selected_variant | ~2 min | ~2 min | Lógica de "Comprar" vs "Esgotado" |
| 94 | product.variants: variações (tamanho, cor) | ~3 min | ~2 min | Lista de variantes com seletor |
| 95 | product.images e product.media | ~2 min | ~2 min | Galeria de imagens |
| 96 | product.tags e product.metafields | ~2 min | ~2 min | Badges e dados extras |
| 97 | Exemplo prático: página de produto completa | ~3 min | ~5 min | PDP (product detail page) funcional |

---

## Bloco 14 — Objetos `collection` e `collections` (cards 98-102)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 98 | collection: agrupando produtos | ~2 min | ~2 min | `{{ collection.title }}`, `{{ collection.products_count }}` |
| 99 | collection.products: iterando produtos | ~2 min | ~2 min | Loop com cards de produto |
| 100 | collections: acessando todas as coleções | ~2 min | ~2 min | `{{ collections["verão"].title }}` |
| 101 | collection.sort_options e current_type/vendor | ~2 min | ~1 min | Opções de ordenação |
| 102 | Exemplo prático: página de coleção com header | ~3 min | ~4 min | Collection page com imagem, título, grid |

---

## Bloco 15 — Objetos `cart` e `line_item` (cards 103-107)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 103 | cart: o carrinho de compras | ~2 min | ~2 min | `{{ cart.item_count }}`, `{{ cart.total_price }}` |
| 104 | cart.items e line_item | ~3 min | ~2 min | Loop pelos itens do carrinho |
| 105 | line_item: produto, quantidade, preço | ~2 min | ~2 min | Detalhes de cada item |
| 106 | Descontos: cart.discount_applications | ~2 min | ~2 min | Exibindo descontos aplicados |
| 107 | Exemplo prático: mini-cart (carrinho resumido) | ~3 min | ~4 min | Dropdown de carrinho |

---

## Bloco 16 — Objeto `customer` (cards 108-111)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 108 | customer: dados do cliente logado | ~2 min | ~2 min | `{{ customer.first_name }}`, `{{ customer.email }}` |
| 109 | customer.orders: histórico de pedidos | ~2 min | ~2 min | Lista de pedidos anteriores |
| 110 | customer.addresses: endereços salvos | ~2 min | ~2 min | Endereço padrão |
| 111 | Exemplo prático: saudação personalizada + conta | ~2 min | ~3 min | Header com "Olá, Maria" + menu de conta |

---

## Bloco 17 — Outros objetos globais (cards 112-118)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 112 | page: páginas estáticas | ~2 min | ~2 min | `{{ page.title }}`, `{{ page.content }}` |
| 113 | blog e article: conteúdo do blog | ~2 min | ~2 min | Listagem de artigos |
| 114 | article: autor, tags, excerpt, imagem | ~2 min | ~2 min | Card de artigo completo |
| 115 | linklists e menus de navegação | ~2 min | ~2 min | `{% for link in linklists.main-menu.links %}` |
| 116 | search: objeto de busca | ~2 min | ~2 min | `{{ search.terms }}`, `{{ search.results }}` |
| 117 | request, routes e canonical_url | ~2 min | ~1 min | Locale, path, URL canônica |
| 118 | Exemplo prático: header com nav + busca | ~3 min | ~4 min | Header completo de loja |

---

## Bloco 18 — Objeto `settings` e configuração de tema (cards 119-123)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 119 | settings: o que o lojista configura | ~2 min | ~2 min | `{{ settings.color_primary }}`, `{{ settings.logo }}` |
| 120 | settings_schema.json: definindo configurações | ~3 min | ~2 min | Schema com tipos de input |
| 121 | Tipos de setting: text, textarea, url, richtext | ~2 min | ~2 min | Exemplos de cada tipo |
| 122 | Tipos de setting: image_picker, color, font_picker | ~2 min | ~2 min | Settings visuais |
| 123 | Exemplo prático: tema com cores customizáveis | ~2 min | ~3 min | CSS gerado por Liquid com variáveis de cor |

---

## Bloco 19 — Arquitetura de tema: visão geral (cards 124-130)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 124 | Estrutura de pastas de um tema Shopify | ~3 min | — | Diagrama: árvore de diretórios anotada |
| 125 | layout/theme.liquid: o esqueleto da loja | ~3 min | ~3 min | Template com `{{ content_for_header }}` e `{{ content_for_layout }}` |
| 126 | content_for_header e content_for_layout | ~2 min | ~2 min | Onde o Shopify injeta scripts e conteúdo |
| 127 | templates: uma página, um template | ~2 min | ~2 min | product.liquid, collection.liquid, index.liquid |
| 128 | Tipos de template: product, collection, page, blog, cart, 404... | ~2 min | ~1 min | Mapa de todas as rotas e templates |
| 129 | Templates alternativos: product.alternate.liquid | ~2 min | ~2 min | Múltiplos templates por tipo de página |
| 130 | Exemplo prático: layout mínimo funcional | ~3 min | ~4 min | theme.liquid completo com head, body, nav |

---

## Bloco 20 — Templates JSON vs Liquid (cards 131-135)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 131 | Templates Liquid (legado) vs JSON (OS 2.0) | ~2 min | — | Comparação lado a lado |
| 132 | Anatomia de um template JSON | ~3 min | ~2 min | JSON com `sections` e `order` |
| 133 | Como o JSON mapeia sections na página | ~2 min | ~2 min | Diagrama: JSON → sections renderizadas |
| 134 | Vantagem do JSON: drag & drop no editor | ~2 min | — | Fluxo do Theme Editor |
| 135 | Exemplo prático: template JSON de homepage | ~2 min | ~3 min | index.json com hero + featured collection |

---

## Bloco 21 — Sections: blocos reutilizáveis (cards 136-144)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 136 | O que são sections? | ~2 min | — | Diagrama: página dividida em sections |
| 137 | Anatomia de uma section: HTML + Liquid + schema | ~3 min | ~2 min | Section com as 3 partes |
| 138 | `{{ section.settings.titulo }}`: acessando settings | ~2 min | ~2 min | Título dinâmico |
| 139 | `{{ section.id }}`: ID único da section | ~2 min | ~1 min | Uso em CSS scoped |
| 140 | `{% schema %}`: definindo o que o lojista configura | ~3 min | ~3 min | Schema com name, settings, presets |
| 141 | Tipos de setting: text, richtext, image_picker | ~2 min | ~2 min | Inputs do editor |
| 142 | Tipos de setting: select, range, checkbox, color | ~2 min | ~2 min | Controles interativos |
| 143 | Tipos de setting: url, video_url, html, article, collection, product | ~2 min | ~2 min | Resource pickers |
| 144 | Exemplo prático: hero banner configurável | ~3 min | ~5 min | Section hero com título, subtítulo, imagem, CTA |

---

## Bloco 22 — Blocks: componentes dentro de sections (cards 145-151)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 145 | O que são blocks? | ~2 min | — | Diagrama: section com blocks reordenáveis |
| 146 | Definindo blocks no schema | ~3 min | ~2 min | `"blocks": [{ "type": "text", "name": "Texto" }]` |
| 147 | Iterando blocks: `{% for block in section.blocks %}` | ~2 min | ~2 min | Loop renderizando blocks |
| 148 | `{{ block.type }}`: renderização condicional por tipo | ~2 min | ~2 min | `case block.type` com tipos diferentes |
| 149 | `{{ block.settings }}`: settings do block | ~2 min | ~2 min | Cada block com suas configurações |
| 150 | `{{ block.shopify_attributes }}`: editor interativo | ~2 min | ~1 min | Atributo que habilita drag & drop |
| 151 | Exemplo prático: section de features com blocks | ~3 min | ~5 min | 3 blocks de feature card (ícone + título + texto) |

---

## Bloco 23 — Presets e configuração avançada (cards 152-156)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 152 | presets: sections no "Add section" do editor | ~2 min | ~2 min | Schema com preset e valores default |
| 153 | default: valores iniciais do schema | ~2 min | ~1 min | Settings com defaults |
| 154 | enabled_on e disabled_on: onde a section aparece | ~2 min | ~2 min | Restringindo sections a templates |
| 155 | max_blocks e limit: controlando quantidade | ~2 min | ~1 min | Limitando blocks |
| 156 | Exemplo prático: section de depoimentos com blocks | ~3 min | ~4 min | Seção de testimonials |

---

## Bloco 24 — Snippets e reutilização (cards 157-161)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 157 | Snippets: pedaços reutilizáveis de código | ~2 min | ~1 min | Conceito de snippet |
| 158 | `{% render 'snippet-name' %}` | ~2 min | ~2 min | Incluindo um snippet |
| 159 | Passando variáveis para snippets: `render with` e `render for` | ~3 min | ~2 min | `{% render 'product-card', product: item %}` |
| 160 | render vs include: por que render é melhor | ~2 min | — | Escopo isolado vs vazamento |
| 161 | Exemplo prático: snippet de product-card reutilizável | ~2 min | ~3 min | Mesmo snippet usado em collection + homepage |

---

## Bloco 25 — Assets: CSS, JS e imagens (cards 162-165)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 162 | A pasta assets/ e como linkar arquivos | ~2 min | ~2 min | `{{ 'style.css' \| asset_url \| stylesheet_tag }}` |
| 163 | stylesheet_tag e script_tag | ~2 min | ~2 min | Gerando `<link>` e `<script>` |
| 164 | CSS com Liquid: variáveis de tema no CSS | ~2 min | ~2 min | `style.css.liquid` com `{{ settings.color }}` |
| 165 | Exemplo prático: carregando assets no theme.liquid | ~2 min | ~3 min | Head completo com CSS + JS |

---

## Bloco 26 — Config: settings globais (cards 166-169)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 166 | config/settings_schema.json: definindo o theme editor | ~3 min | ~2 min | Schema com categorias e inputs |
| 167 | config/settings_data.json: valores salvos | ~2 min | — | Estrutura do JSON de dados |
| 168 | Organizando settings por categoria | ~2 min | ~2 min | Cores, Tipografia, Layout, Social media |
| 169 | Exemplo prático: painel de cores e fontes do tema | ~2 min | ~3 min | Settings que geram CSS custom properties |

---

## Bloco 27 — Metafields (cards 170-176)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 170 | O que são metafields? | ~2 min | — | Dados extras além do padrão |
| 171 | Tipos de metafield: single_line_text, number, boolean, json... | ~2 min | ~1 min | Tabela de tipos |
| 172 | Acessando metafields: `{{ product.metafields.custom.campo }}` | ~2 min | ~2 min | Dado customizado no template |
| 173 | Metafields de produto, coleção, cliente, pedido, loja | ~2 min | ~2 min | Metafields em diferentes objetos |
| 174 | Metafield references: linkando recursos | ~2 min | ~2 min | Metafield que aponta pra outro produto |
| 175 | Definindo metafields no admin e via API | ~2 min | — | Fluxo no painel Shopify |
| 176 | Exemplo prático: tabela de especificações do produto | ~2 min | ~3 min | Specs vindas de metafields |

---

## Bloco 28 — Metaobjects (cards 177-181)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 177 | O que são metaobjects? | ~2 min | — | Entidades customizadas (ex: designer, material) |
| 178 | Criando definições de metaobject | ~2 min | ~1 min | Campos e tipos |
| 179 | Acessando metaobjects via metafields | ~2 min | ~2 min | `{{ product.metafields.custom.designer.value.name }}` |
| 180 | Metaobjects como sections (dynamic sources) | ~2 min | ~2 min | Conectando metaobject ao editor |
| 181 | Exemplo prático: seção "Sobre o Designer" | ~2 min | ~3 min | Card do designer com foto, bio, link |

---

## Bloco 29 — Tags de formulário Liquid (cards 182-187)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 182 | `{% form %}`: formulários do Shopify | ~2 min | ~2 min | Diferença entre form Liquid e `<form>` HTML |
| 183 | form 'product': adicionar ao carrinho | ~3 min | ~3 min | Botão Add to Cart funcional |
| 184 | form 'contact': formulário de contato | ~2 min | ~2 min | Formulário de contato |
| 185 | form 'customer_login' e 'create_customer' | ~2 min | ~2 min | Login e registro |
| 186 | form.errors: exibindo erros de validação | ~2 min | ~2 min | Mensagens de erro |
| 187 | Exemplo prático: formulário Add to Cart com variantes | ~3 min | ~4 min | Seletor de variante + botão comprar |

---

## Bloco 30 — Paginação (cards 188-191)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 188 | `{% paginate %}`: dividindo em páginas | ~2 min | ~2 min | `{% paginate collection.products by 12 %}` |
| 189 | O objeto paginate: pages, current_page, next, previous | ~2 min | ~2 min | Propriedades do paginate |
| 190 | default_pagination e paginação customizada | ~2 min | ~2 min | Links de página personalizados |
| 191 | Exemplo prático: collection com paginação | ~3 min | ~4 min | Grid + nav de páginas |

---

## Bloco 31 — Tags especiais do Shopify (cards 192-198)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 192 | `{% layout %}`: trocando ou removendo layout | ~2 min | ~2 min | `{% layout 'checkout' %}`, `{% layout none %}` |
| 193 | `{% section %}`: incluindo uma section | ~2 min | ~2 min | Section estática vs dinâmica |
| 194 | `{% style %}`: CSS scoped na section | ~2 min | ~2 min | CSS com `{{ section.id }}` como escopo |
| 195 | `{% javascript %}` e `{% stylesheet %}` (deprecated) | ~1 min | — | Contexto histórico |
| 196 | `{% raw %}`: exibindo Liquid sem processar | ~1 min | ~1 min | Mostrando código Liquid como texto |
| 197 | content_for_header: scripts obrigatórios | ~2 min | ~1 min | O que o Shopify injeta automaticamente |
| 198 | Exemplo prático: layout alternativo para landing page | ~2 min | ~3 min | Layout clean sem nav |

---

## Bloco 32 — Online Store 2.0 (cards 199-204)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 199 | O que é Online Store 2.0? | ~2 min | — | Evolução do sistema de temas |
| 200 | Sections everywhere: sections em qualquer página | ~2 min | ~2 min | Antes (só homepage) vs depois (qualquer template) |
| 201 | App blocks: apps como sections | ~2 min | ~1 min | Apps integrados no editor de tema |
| 202 | Dynamic sources: conectando metafields ao editor | ~2 min | ~2 min | Settings populados por metafields |
| 203 | Dawn: o tema de referência do Shopify | ~2 min | — | Estrutura do Dawn como exemplo |
| 204 | Exemplo prático: template JSON com 3 sections dinâmicas | ~3 min | ~4 min | Homepage com hero + collection + newsletter |

---

## Bloco 33 — Liquid + JavaScript: a ponte (cards 205-211)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 205 | Passando dados Liquid para JavaScript | ~2 min | ~2 min | `<script>const product = {{ product \| json }};</script>` |
| 206 | data-attributes com Liquid | ~2 min | ~2 min | `data-product-id="{{ product.id }}"` |
| 207 | Section Rendering API: atualizando sections via AJAX | ~3 min | ~2 min | Fetch com `?sections=` |
| 208 | Cart API: AJAX add/update/change | ~3 min | ~2 min | Adicionando ao carrinho sem reload |
| 209 | Predictive Search API | ~2 min | ~2 min | Busca com autocomplete |
| 210 | Product Recommendations API | ~2 min | ~2 min | "Você também pode gostar" |
| 211 | Exemplo prático: add-to-cart AJAX com Liquid + JS | ~3 min | ~4 min | Botão comprar que atualiza mini-cart sem reload |

---

## Bloco 34 — Padrões comuns de tema (cards 212-222)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 212 | Header: logo + nav + cart icon + search | ~3 min | ~4 min | Header completo |
| 213 | Footer: links + newsletter + social + copyright | ~3 min | ~4 min | Footer completo |
| 214 | Announcement bar | ~2 min | ~3 min | Barra de anúncio configurável |
| 215 | Hero banner com imagem e CTA | ~2 min | ~3 min | Banner de destaque |
| 216 | Featured collection: destaques na home | ~3 min | ~3 min | Carrossel/grid de produtos |
| 217 | Product page: galeria + info + variantes + add to cart | ~3 min | ~5 min | PDP completa |
| 218 | Collection page: filtros + grid + paginação | ~3 min | ~4 min | PLP com sidebar |
| 219 | Cart page: items + totais + checkout | ~3 min | ~4 min | Página de carrinho |
| 220 | 404 page: página não encontrada | ~1 min | ~2 min | 404 customizada |
| 221 | Search results page | ~2 min | ~3 min | Resultados de busca |
| 222 | Exemplo prático: loja completa (todas as pages juntas) | ~3 min | ~5 min | Diagrama de fluxo da loja inteira |

---

## Bloco 35 — Performance e boas práticas (cards 223-229)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 223 | Lazy loading de imagens com loading="lazy" | ~2 min | ~2 min | Imagens com carregamento preguiçoso |
| 224 | Responsive images: srcset e sizes com Liquid | ~3 min | ~3 min | `<img srcset=` com múltiplos tamanhos |
| 225 | Preload: carregando recursos críticos | ~2 min | ~1 min | `<link rel="preload">` para fonts e hero image |
| 226 | Evitando loops pesados e nested loops | ~2 min | ~1 min | Anti-patterns vs alternativas |
| 227 | Caching: quando o Liquid é processado? | ~2 min | — | Como o cache do Shopify funciona |
| 228 | Acessibilidade: ARIA labels e semântica no Liquid | ~2 min | ~2 min | Botões, nav e forms acessíveis |
| 229 | Exemplo prático: auditoria de performance de um template | ~2 min | ~3 min | Antes/depois com melhorias |

---

## Bloco 36 — Debugging e ferramentas (cards 230-234)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 230 | `{{ variavel \| json }}`: inspecionando objetos | ~2 min | ~2 min | Dump de dados para debug |
| 231 | Shopify Theme Inspector (Chrome extension) | ~2 min | ~1 min | Profiling de renderização |
| 232 | Theme Check: linting para Liquid | ~2 min | ~1 min | Erros comuns detectados |
| 233 | Shopify CLI: preview local com `shopify theme dev` | ~2 min | — | Fluxo de desenvolvimento local |
| 234 | Erros comuns e como resolver | ~3 min | ~2 min | Top 10 erros de Liquid |

---

## Bloco 37 — Locales e internacionalização (cards 235-238)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 235 | locales/: arquivos de tradução JSON | ~2 min | ~2 min | Estrutura do `pt-BR.json` |
| 236 | O filtro `t`: usando traduções no template | ~2 min | ~2 min | `{{ 'general.search' \| t }}` |
| 237 | Pluralização e variáveis em traduções | ~2 min | ~2 min | `{{ 'cart.item_count' \| t: count: cart.item_count }}` |
| 238 | Exemplo prático: tema bilíngue (PT/EN) | ~2 min | ~3 min | Mesma section em 2 idiomas |

---

## Bloco 38 — Projeto final: mini-tema Shopify (cards 239-244)

| # | Título | Leitura | Prática | Preview |
|---|--------|---------|---------|---------|
| 239 | Projeto: planejando o tema | ~2 min | ~3 min | Wireframe das 5 páginas |
| 240 | Projeto: layout/theme.liquid | ~3 min | ~5 min | Esqueleto com head, nav, content, footer |
| 241 | Projeto: homepage com sections | ~3 min | ~5 min | Hero + featured collection + newsletter |
| 242 | Projeto: página de produto | ~3 min | ~5 min | PDP com variantes e add to cart |
| 243 | Projeto: página de coleção | ~3 min | ~5 min | Grid + paginação |
| 244 | Projeto final: montando tudo + deploy | ~3 min | ~10 min | Tema funcional completo |

---

## Estimativa de tempo

| Métrica | Tempo |
|---------|-------|
| Cards | 244 |
| Leitura total | ~510 min (~8h30) |
| Prática total | ~470 min (~7h50) |
| **Total bruto** | **~16h20** |
| **Com pausas e releituras (+30%)** | **~21h** |

### Por perfil de aluno

| Perfil | Tempo estimado |
|--------|---------------|
| Focado e rápido | ~14h |
| Normal (releituras, experimentação) | ~21h |
| Com mais dificuldade | ~26-28h |

### Sugestão de divisão em sessões

| Sessão | Blocos | Cards | Tema | Tempo |
|--------|--------|-------|------|-------|
| 1 | 1-3 | 1-22 | Introdução + Sintaxe + Variáveis | ~2h |
| 2 | 4-5 | 23-41 | Condicionais + Loops | ~2h |
| 3 | 6-8 | 42-66 | Filtros (string, número, array) | ~2h30 |
| 4 | 9-11 | 67-86 | Filtros (URL, data, cor, especiais) | ~2h |
| 5 | 12-16 | 87-111 | Objetos Shopify (product, collection, cart, customer) | ~2h30 |
| 6 | 17-18 | 112-123 | Objetos globais + Settings | ~2h |
| 7 | 19-21 | 124-144 | Arquitetura de tema + Sections | ~2h30 |
| 8 | 22-24 | 145-165 | Blocks + Snippets + Assets | ~2h |
| 9 | 25-28 | 166-181 | Config + Metafields + Metaobjects | ~2h |
| 10 | 29-32 | 182-211 | Forms + Paginação + OS 2.0 + Liquid+JS | ~3h |
| 11 | 33-35 | 212-229 | Padrões de tema + Performance | ~2h30 |
| 12 | 36-38 | 230-244 | Debug + i18n + Projeto final | ~3h |

---

## Notas técnicas de implementação

### LiquidJS no browser

```html
<script src="https://cdn.jsdelivr.net/npm/liquidjs/dist/liquid.browser.min.js"></script>
<script>
  const engine = new liquidjs.Liquid();
  const mockStore = { /* dados mock */ };

  async function renderPreview(template) {
    const html = await engine.parseAndRender(template, mockStore);
    document.getElementById('preview').innerHTML = html;
  }
</script>
```

### Limitações do LiquidJS vs Shopify Liquid

LiquidJS implementa o core do Liquid mas **não tem** os tags/filtros exclusivos do Shopify:
- `{% form %}`, `{% paginate %}`, `{% section %}`, `{% schema %}` — precisam ser implementados como custom tags
- `money`, `img_url`, `asset_url`, `t` — precisam ser implementados como custom filters
- Objetos como `product`, `cart`, `customer` — simulados via mockStore

**Estratégia:** Implementar ~15 custom filters e ~5 custom tags para cobrir os cenários dos cards. Para cards sobre features que não podem ser simuladas (Theme Editor, Shopify CLI), o preview mostra screenshots ou diagramas estáticos.

### Previews interativos planejados

| Cards | Tipo de interatividade |
|-------|----------------------|
| 6-14 | Editor de template: aluno edita Liquid, preview atualiza em tempo real |
| 15-66 | LiquidJS renderiza template contra mockStore |
| 67-86 | Filtros com antes/depois interativo |
| 87-118 | Objetos com explorador interativo (clica na propriedade, vê o valor) |
| 119-169 | Schema com preview do Theme Editor simulado |
| 170-211 | Templates completos renderizados |
| 212-244 | Projetos práticos com preview full |
