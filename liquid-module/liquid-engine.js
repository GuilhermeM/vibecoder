/* ============================================
   Vibecoder — LiquidJS Engine Setup
   Custom Shopify filters + renderCard override
   for live Liquid preview rendering.
   ============================================ */

var liquidEngine = new liquidjs.Liquid({
  strictFilters: false,
  strictVariables: false
});

/* ─── Custom Shopify Filters ─── */

liquidEngine.registerFilter('money', function(cents) {
  if (cents == null || isNaN(cents)) return 'R$ 0,00';
  var val = (Number(cents) / 100).toFixed(2).replace('.', ',');
  return 'R$ ' + val;
});

liquidEngine.registerFilter('money_with_currency', function(cents) {
  if (cents == null || isNaN(cents)) return 'R$ 0,00 BRL';
  var val = (Number(cents) / 100).toFixed(2).replace('.', ',');
  return 'R$ ' + val + ' BRL';
});

liquidEngine.registerFilter('money_without_trailing_zeros', function(cents) {
  if (cents == null || isNaN(cents)) return 'R$ 0';
  var val = Number(cents) / 100;
  var formatted = val % 1 === 0 ? val.toString() : val.toFixed(2).replace('.', ',');
  return 'R$ ' + formatted;
});

liquidEngine.registerFilter('img_url', function(src, size) {
  if (!src) return '';
  if (typeof src === 'object' && src.src) src = src.src;
  size = size || 'medium';
  return '//cdn.shopify.com/s/files/' + size + '/' + src;
});

liquidEngine.registerFilter('asset_url', function(filename) {
  return '//cdn.shopify.com/s/files/assets/' + (filename || '');
});

liquidEngine.registerFilter('file_url', function(filename) {
  return '//cdn.shopify.com/s/files/' + (filename || '');
});

liquidEngine.registerFilter('stylesheet_tag', function(url) {
  return '<link rel="stylesheet" href="' + (url || '') + '">';
});

liquidEngine.registerFilter('script_tag', function(url) {
  return '<script src="' + (url || '') + '"><\/script>';
});

liquidEngine.registerFilter('handleize', function(str) {
  if (!str) return '';
  return String(str).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
});

liquidEngine.registerFilter('handle', function(str) {
  if (!str) return '';
  return String(str).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
});

liquidEngine.registerFilter('pluralize', function(count, singular, plural) {
  return Number(count) === 1 ? singular : plural;
});

liquidEngine.registerFilter('weight_with_unit', function(grams) {
  if (!grams) return '0 g';
  if (grams >= 1000) return (grams / 1000).toFixed(1) + ' kg';
  return grams + ' g';
});

liquidEngine.registerFilter('color_to_rgb', function(hex) {
  if (!hex) return 'rgb(0,0,0)';
  hex = hex.replace('#', '');
  var r = parseInt(hex.substring(0, 2), 16);
  var g = parseInt(hex.substring(2, 4), 16);
  var b = parseInt(hex.substring(4, 6), 16);
  return 'rgb(' + r + ', ' + g + ', ' + b + ')';
});

liquidEngine.registerFilter('color_lighten', function(hex, amount) {
  if (!hex) return hex;
  return hex;
});

liquidEngine.registerFilter('color_darken', function(hex, amount) {
  if (!hex) return hex;
  return hex;
});

liquidEngine.registerFilter('link_to', function(label, url) {
  return '<a href="' + (url || '#') + '">' + (label || '') + '</a>';
});

/* ─── Translation filter ─── */

var _translations = {
  'general.search': 'Buscar',
  'general.cart': 'Carrinho',
  'general.home': 'Início',
  'products.product.add_to_cart': 'Adicionar ao carrinho',
  'products.product.sold_out': 'Esgotado',
  'products.product.unavailable': 'Indisponível',
  'products.product.price.from': 'A partir de',
  'products.product.price.sale_price': 'Preço promocional',
  'products.product.price.regular_price': 'Preço original',
  'cart.general.title': 'Seu Carrinho',
  'cart.general.empty': 'Seu carrinho está vazio',
  'cart.general.subtotal': 'Subtotal',
  'cart.general.checkout': 'Finalizar compra',
  'cart.general.continue_shopping': 'Continuar comprando',
  'customer.account.title': 'Minha Conta',
  'customer.login.title': 'Entrar',
  'customer.register.title': 'Criar Conta'
};

liquidEngine.registerFilter('t', function(key) {
  return _translations[key] || key;
});

liquidEngine.registerFilter('json', function(value) {
  return JSON.stringify(value);
});

/* ─── Override renderCard for Liquid template support ─── */

var _baseUpdateContent = updateContent;

renderCard = function(index) {
  if (index < 0 || index >= cards.length) return;

  cleanupIntervals();
  var card = cards[index];
  var totalCards = cards.length;
  var progressPercent = ((index + 1) / totalCards) * 100;

  updateProgressBar(progressPercent, index + 1, totalCards);
  updateStepLabel(index + 1, totalCards, card.title);
  updateCardInfo(card);
  updateNavigation(index, totalCards);
  _baseUpdateContent(card);

  if (card.liquid_template) {
    liquidEngine.parseAndRender(card.liquid_template, MOCK_STORE)
      .then(function(html) {
        var previewBody = document.querySelector('.preview-body');
        if (previewBody) previewBody.innerHTML = html;
        initPreviewInteractions();
        triggerFadeAnimation();
      })
      .catch(function(err) {
        var previewBody = document.querySelector('.preview-body');
        if (previewBody) {
          previewBody.innerHTML = '<div style="color:#c62828;padding:12px;font-size:13px;">'
            + '<strong>Erro no Liquid:</strong><br>' + err.message + '</div>';
        }
        initPreviewInteractions();
        triggerFadeAnimation();
      });
  } else {
    initPreviewInteractions();
    triggerFadeAnimation();
  }
};
