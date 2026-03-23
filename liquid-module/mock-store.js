/* ============================================
   Vibecoder — Mock Shopify Store Data
   Simulates the global Liquid objects available
   in a real Shopify theme.
   ============================================ */

var MOCK_STORE = {

  /* ─── shop ─── */
  shop: {
    name: "Vibe Store",
    email: "contato@vibestore.com.br",
    currency: "BRL",
    money_format: "R$ {{ amount_with_comma_separator }}",
    url: "https://vibestore.com.br",
    secure_url: "https://vibestore.com.br",
    description: "A loja mais vibrante do Brasil — roupas e acessórios com estilo.",
    domain: "vibestore.com.br",
    locale: "pt-BR",
    collections_count: 5,
    products_count: 48,
    types: ["Camiseta", "Calça", "Boné", "Meia", "Moletom"],
    vendors: ["Vibe Clothing", "Vibe Accessories"]
  },

  page_title: "Camiseta Vibe — Vibe Store",
  canonical_url: "https://vibestore.com.br/products/camiseta-vibe",
  template: { name: "product", suffix: null },

  /* ─── product ─── */
  product: {
    id: 1001,
    title: "Camiseta Vibe",
    handle: "camiseta-vibe",
    description: "<p>Camiseta 100% algodão com estampa exclusiva Vibe. Perfeita para o dia a dia.</p>",
    vendor: "Vibe Clothing",
    type: "Camiseta",
    price: 7990,
    compare_at_price: 9990,
    price_min: 7990,
    price_max: 8990,
    price_varies: true,
    available: true,
    featured_image: { src: "camiseta-vibe.jpg", alt: "Camiseta Vibe", width: 800, height: 800 },
    images: [
      { src: "camiseta-vibe-1.jpg", alt: "Camiseta Vibe - Frente", width: 800, height: 800, position: 1 },
      { src: "camiseta-vibe-2.jpg", alt: "Camiseta Vibe - Costas", width: 800, height: 800, position: 2 },
      { src: "camiseta-vibe-3.jpg", alt: "Camiseta Vibe - Detalhe", width: 800, height: 800, position: 3 }
    ],
    options: ["Tamanho", "Cor"],
    options_with_values: [
      { name: "Tamanho", values: ["P", "M", "G", "GG"] },
      { name: "Cor", values: ["Azul", "Preto", "Branco"] }
    ],
    variants: [
      { id: 3001, title: "P / Azul", price: 7990, compare_at_price: 9990, available: true, sku: "CV-P-AZ", option1: "P", option2: "Azul", inventory_quantity: 15 },
      { id: 3002, title: "M / Azul", price: 7990, compare_at_price: 9990, available: true, sku: "CV-M-AZ", option1: "M", option2: "Azul", inventory_quantity: 23 },
      { id: 3003, title: "G / Azul", price: 8490, compare_at_price: 9990, available: true, sku: "CV-G-AZ", option1: "G", option2: "Azul", inventory_quantity: 8 },
      { id: 3004, title: "GG / Azul", price: 8990, compare_at_price: 9990, available: false, sku: "CV-GG-AZ", option1: "GG", option2: "Azul", inventory_quantity: 0 },
      { id: 3005, title: "M / Preto", price: 7990, compare_at_price: 9990, available: true, sku: "CV-M-PT", option1: "M", option2: "Preto", inventory_quantity: 30 },
      { id: 3006, title: "G / Preto", price: 8490, compare_at_price: 9990, available: true, sku: "CV-G-PT", option1: "G", option2: "Preto", inventory_quantity: 12 }
    ],
    selected_or_first_available_variant: null,
    tags: ["promoção", "verão", "algodão", "novo"],
    metafields: {
      custom: {
        material: "100% Algodão Orgânico",
        peso: "180g",
        cuidados: "Lavar à máquina, água fria",
        sustentavel: true
      }
    },
    collections: [],
    url: "/products/camiseta-vibe",
    created_at: "2025-01-15T10:30:00-03:00",
    published_at: "2025-01-15T10:30:00-03:00"
  },

  /* ─── collection ─── */
  collection: {
    id: 2001,
    title: "Verão 2025",
    handle: "verao-2025",
    description: "Coleção de verão com peças leves e coloridas para curtir o calor com estilo.",
    image: { src: "colecao-verao.jpg", alt: "Coleção Verão 2025", width: 1200, height: 600 },
    products_count: 12,
    all_tags: ["promoção", "verão", "algodão", "novo", "lançamento", "exclusivo"],
    products: [],
    url: "/collections/verao-2025",
    sort_by: "best-selling",
    default_sort_by: "best-selling",
    sort_options: [
      { name: "Mais vendidos", value: "best-selling" },
      { name: "A-Z", value: "title-ascending" },
      { name: "Z-A", value: "title-descending" },
      { name: "Menor preço", value: "price-ascending" },
      { name: "Maior preço", value: "price-descending" },
      { name: "Mais recentes", value: "created-descending" }
    ]
  },

  /* ─── cart ─── */
  cart: {
    item_count: 3,
    total_price: 23960,
    total_weight: 540,
    requires_shipping: true,
    note: "",
    attributes: {},
    items: [
      {
        id: 3002,
        title: "Camiseta Vibe — M / Azul",
        product: { title: "Camiseta Vibe", handle: "camiseta-vibe", type: "Camiseta" },
        variant: { title: "M / Azul", id: 3002 },
        quantity: 2,
        price: 7990,
        line_price: 15980,
        original_line_price: 19980,
        sku: "CV-M-AZ",
        url: "/products/camiseta-vibe?variant=3002",
        image: "camiseta-vibe-1.jpg"
      },
      {
        id: 4001,
        title: "Boné Vibe — Único / Preto",
        product: { title: "Boné Vibe", handle: "bone-vibe", type: "Boné" },
        variant: { title: "Único / Preto", id: 4001 },
        quantity: 1,
        price: 4990,
        line_price: 4990,
        original_line_price: 4990,
        sku: "BV-U-PT",
        url: "/products/bone-vibe?variant=4001",
        image: "bone-vibe.jpg"
      },
      {
        id: 5001,
        title: "Meia Vibe Pack — M / Colorido",
        product: { title: "Meia Vibe Pack", handle: "meia-vibe-pack", type: "Meia" },
        variant: { title: "M / Colorido", id: 5001 },
        quantity: 1,
        price: 2990,
        line_price: 2990,
        original_line_price: 2990,
        sku: "MV-M-CL",
        url: "/products/meia-vibe-pack?variant=5001",
        image: "meia-vibe.jpg"
      }
    ],
    discount_applications: []
  },

  /* ─── customer ─── */
  customer: {
    id: 9001,
    first_name: "Maria",
    last_name: "Silva",
    name: "Maria Silva",
    email: "maria@email.com",
    phone: "+55 11 99999-9999",
    orders_count: 5,
    total_spent: 49950,
    tags: ["vip", "newsletter"],
    accepts_marketing: true,
    default_address: {
      first_name: "Maria",
      last_name: "Silva",
      address1: "Rua das Flores, 123",
      address2: "Apto 45",
      city: "São Paulo",
      province: "São Paulo",
      province_code: "SP",
      zip: "01234-567",
      country: "Brasil",
      country_code: "BR"
    },
    addresses: [],
    orders: [
      { id: 8001, name: "#1001", created_at: "2025-02-10T14:30:00-03:00", total_price: 15980, financial_status: "paid", fulfillment_status: "fulfilled" },
      { id: 8002, name: "#1002", created_at: "2025-03-05T09:15:00-03:00", total_price: 12480, financial_status: "paid", fulfillment_status: "fulfilled" },
      { id: 8003, name: "#1003", created_at: "2025-06-20T16:45:00-03:00", total_price: 21490, financial_status: "paid", fulfillment_status: "unfulfilled" }
    ]
  },

  /* ─── page ─── */
  page: {
    id: 7001,
    title: "Sobre Nós",
    handle: "sobre-nos",
    content: "<p>A Vibe Store nasceu em 2024 com a missão de trazer roupas com estilo para quem ama vibecoding.</p>",
    author: "Vibe Team",
    url: "/pages/sobre-nos"
  },

  pages: [
    { title: "Sobre Nós", handle: "sobre-nos", url: "/pages/sobre-nos" },
    { title: "Contato", handle: "contato", url: "/pages/contato" },
    { title: "FAQ", handle: "faq", url: "/pages/faq" }
  ],

  /* ─── blog & article ─── */
  blog: {
    title: "Notícias Vibe",
    handle: "noticias",
    url: "/blogs/noticias",
    articles: []
  },

  article: {
    id: 6001,
    title: "Como escolher a camiseta perfeita",
    handle: "como-escolher-camiseta",
    author: "Ana Costa",
    content: "<p>Escolher a camiseta certa vai além da cor. Preste atenção no tecido, no caimento e no seu estilo pessoal.</p>",
    excerpt: "Dicas para encontrar a camiseta ideal para seu estilo.",
    image: { src: "blog-camiseta.jpg", alt: "Camisetas coloridas" },
    tags: ["moda", "dicas", "camiseta"],
    published_at: "2025-05-10T08:00:00-03:00",
    created_at: "2025-05-10T08:00:00-03:00",
    url: "/blogs/noticias/como-escolher-camiseta",
    comments_count: 3,
    comments_enabled: true
  },

  /* ─── linklists (navigation) ─── */
  linklists: {
    "main-menu": {
      title: "Menu Principal",
      links: [
        { title: "Início", url: "/", active: true, links: [] },
        { title: "Coleções", url: "/collections", active: false, links: [
          { title: "Verão 2025", url: "/collections/verao-2025", active: false, links: [] },
          { title: "Básicos", url: "/collections/basicos", active: false, links: [] },
          { title: "Acessórios", url: "/collections/acessorios", active: false, links: [] }
        ]},
        { title: "Sobre", url: "/pages/sobre-nos", active: false, links: [] },
        { title: "Blog", url: "/blogs/noticias", active: false, links: [] },
        { title: "Contato", url: "/pages/contato", active: false, links: [] }
      ]
    },
    "footer": {
      title: "Footer",
      links: [
        { title: "Política de Privacidade", url: "/pages/politica-privacidade", active: false, links: [] },
        { title: "Termos de Uso", url: "/pages/termos", active: false, links: [] },
        { title: "FAQ", url: "/pages/faq", active: false, links: [] }
      ]
    }
  },

  /* ─── search ─── */
  search: {
    performed: false,
    terms: "",
    results: [],
    results_count: 0
  },

  /* ─── request / routes ─── */
  request: {
    host: "vibestore.com.br",
    path: "/products/camiseta-vibe",
    locale: { iso_code: "pt-BR", endonym_name: "Português (Brasil)", primary: true },
    page_type: "product",
    design_mode: false
  },

  routes: {
    root_url: "/",
    cart_url: "/cart",
    cart_add_url: "/cart/add",
    account_url: "/account",
    account_login_url: "/account/login",
    search_url: "/search",
    all_products_collection_url: "/collections/all"
  },

  /* ─── settings (theme) ─── */
  settings: {
    color_primary: "#EF2D56",
    color_secondary: "#2FBF71",
    color_bg: "#FFFFFF",
    color_text: "#333333",
    color_accent: "#FFA657",
    logo_url: "",
    social_facebook_link: "https://facebook.com/vibestore",
    social_instagram_link: "https://instagram.com/vibestore",
    announcement_bar_text: "Frete grátis acima de R$ 199!",
    announcement_bar_enabled: true,
    cart_type: "drawer"
  },

  /* ─── content_for_* ─── */
  content_for_header: "<!-- Shopify analytics & scripts -->",
  content_for_layout: "<!-- Page content rendered here -->"
};

/* ─── Cross-references ─── */
MOCK_STORE.product.selected_or_first_available_variant = MOCK_STORE.product.variants[0];
MOCK_STORE.customer.addresses = [MOCK_STORE.customer.default_address];

/* ─── Extra products for collection ─── */
var _extraProducts = [
  { id: 1002, title: "Calça Jogger Vibe", handle: "calca-jogger-vibe", price: 14990, compare_at_price: null, available: true, vendor: "Vibe Clothing", type: "Calça", tags: ["verão", "conforto"], url: "/products/calca-jogger-vibe", featured_image: { src: "calca-jogger.jpg", alt: "Calça Jogger" } },
  { id: 1003, title: "Boné Vibe", handle: "bone-vibe", price: 4990, compare_at_price: null, available: true, vendor: "Vibe Accessories", type: "Boné", tags: ["acessório", "verão"], url: "/products/bone-vibe", featured_image: { src: "bone-vibe.jpg", alt: "Boné Vibe" } },
  { id: 1004, title: "Moletom Vibe", handle: "moletom-vibe", price: 19990, compare_at_price: 24990, available: true, vendor: "Vibe Clothing", type: "Moletom", tags: ["inverno", "promoção"], url: "/products/moletom-vibe", featured_image: { src: "moletom-vibe.jpg", alt: "Moletom Vibe" } },
  { id: 1005, title: "Meia Vibe Pack", handle: "meia-vibe-pack", price: 2990, compare_at_price: null, available: true, vendor: "Vibe Accessories", type: "Meia", tags: ["básico", "pack"], url: "/products/meia-vibe-pack", featured_image: { src: "meia-vibe.jpg", alt: "Meia Vibe Pack" } },
  { id: 1006, title: "Camiseta Tie-Dye", handle: "camiseta-tie-dye", price: 8990, compare_at_price: null, available: false, vendor: "Vibe Clothing", type: "Camiseta", tags: ["exclusivo", "esgotado"], url: "/products/camiseta-tie-dye", featured_image: { src: "camiseta-tie-dye.jpg", alt: "Camiseta Tie-Dye" } },
  { id: 1007, title: "Bermuda Vibe", handle: "bermuda-vibe", price: 11990, compare_at_price: 13990, available: true, vendor: "Vibe Clothing", type: "Bermuda", tags: ["verão", "novo"], url: "/products/bermuda-vibe", featured_image: { src: "bermuda-vibe.jpg", alt: "Bermuda Vibe" } }
];

MOCK_STORE.collection.products = [MOCK_STORE.product].concat(_extraProducts);
MOCK_STORE.product.collections = [{ title: "Verão 2025", handle: "verao-2025", url: "/collections/verao-2025" }];

MOCK_STORE.collections = {
  "verao-2025": MOCK_STORE.collection,
  "basicos": { id: 2002, title: "Básicos", handle: "basicos", description: "Peças essenciais", products_count: 8, products: _extraProducts.slice(0, 3), url: "/collections/basicos" },
  "acessorios": { id: 2003, title: "Acessórios", handle: "acessorios", description: "Complemente seu look", products_count: 5, products: _extraProducts.slice(1, 4), url: "/collections/acessorios" }
};

MOCK_STORE.blog.articles = [
  MOCK_STORE.article,
  { id: 6002, title: "Tendências de moda para 2025", handle: "tendencias-2025", author: "Paulo Mendes", excerpt: "As maiores tendências que você precisa conhecer.", tags: ["moda", "tendências"], published_at: "2025-04-22T10:00:00-03:00", url: "/blogs/noticias/tendencias-2025", comments_count: 7, image: { src: "blog-tendencias.jpg", alt: "Tendências 2025" } },
  { id: 6003, title: "Como combinar cores", handle: "combinar-cores", author: "Ana Costa", excerpt: "Guia prático para montar looks harmoniosos.", tags: ["moda", "dicas"], published_at: "2025-03-15T12:00:00-03:00", url: "/blogs/noticias/combinar-cores", comments_count: 2, image: { src: "blog-cores.jpg", alt: "Combinação de cores" } }
];
