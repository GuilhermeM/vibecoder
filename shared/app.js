/* ============================================
   Vibecoder — Shared App Logic
   ============================================ */

const SELECTORS = {
  progressFill: 'progressFill',
  progressText: 'progressText',
  stepLabel: 'stepLabel',
  readTime: 'readTime',
  practiceTime: 'practiceTime',
  btnBack: 'btnBack',
  btnNext: 'btnNext',
  contentArea: 'contentArea',
};

let currentCard = 0;
let cards = [];

/**
 * Loads the cards from a JSON file and renders the first card.
 * @param {string} jsonPath - Path to the cards.json file
 */
async function loadCards(jsonPath) {
  const response = await fetch(jsonPath);
  cards = await response.json();
  renderCard(0);
}

/**
 * Renders a card at the given index.
 * @param {number} index - Zero-based card index
 */
function renderCard(index) {
  if (index < 0 || index >= cards.length) return;

  cleanupIntervals();
  const card = cards[index];
  const totalCards = cards.length;
  const progressPercent = ((index + 1) / totalCards) * 100;

  updateProgressBar(progressPercent, index + 1, totalCards);
  updateStepLabel(index + 1, totalCards, card.title);
  updateCardInfo(card);
  updateNavigation(index, totalCards);
  updateContent(card);
  initPreviewInteractions();
  triggerFadeAnimation();
}

/**
 * Updates the progress bar width and text.
 */
function updateProgressBar(percent, current, total) {
  const fill = document.getElementById(SELECTORS.progressFill);
  const text = document.getElementById(SELECTORS.progressText);

  fill.style.width = percent + '%';
  text.textContent = current + '/' + total;
}

/**
 * Updates the step label below the header.
 */
function updateStepLabel(current, total, title) {
  const label = document.getElementById(SELECTORS.stepLabel);
  label.textContent = 'Card ' + current + ' de ' + total + ' \u2014 ' + title;
}

/**
 * Updates reading time and practice time info.
 */
function updateCardInfo(card) {
  document.getElementById(SELECTORS.readTime).textContent = card.read + ' leitura';
  document.getElementById(SELECTORS.practiceTime).textContent = card.practice;
}

/**
 * Updates navigation button states.
 */
function updateNavigation(index, total) {
  const btnBack = document.getElementById(SELECTORS.btnBack);
  const btnNext = document.getElementById(SELECTORS.btnNext);

  btnBack.disabled = index === 0;
  btnNext.textContent = index === total - 1 ? 'Finalizar' : 'Avan\u00e7ar';
}

/**
 * Renders the 3-panel content area (explanation, terminal, preview).
 */
function updateContent(card) {
  const area = document.getElementById(SELECTORS.contentArea);

  area.innerHTML = `
    <div class="explanation-card">${card.explanation}</div>
    <div class="terminal-card">
      <div class="terminal-titlebar">
        <div class="terminal-dot red"></div>
        <div class="terminal-dot yellow"></div>
        <div class="terminal-dot green"></div>
        <span class="terminal-filename">${card.filename}</span>
      </div>
      <div class="terminal-body"><pre>${card.code}</pre></div>
    </div>
    <div class="preview-card">
      <div class="preview-titlebar">
        <div class="preview-url-bar">
          <span class="lock">&#128274;</span> localhost:3000
        </div>
      </div>
      <div class="preview-body">${card.preview}</div>
    </div>`;
}

/**
 * Triggers the fade-in animation by resetting it.
 */
function triggerFadeAnimation() {
  const area = document.getElementById(SELECTORS.contentArea);
  area.style.animation = 'none';
  area.offsetHeight; // force reflow
  area.style.animation = 'fadeIn 0.35s ease';
}

/**
 * Advances to the next card.
 */
function nextCard() {
  if (currentCard < cards.length - 1) {
    currentCard++;
    renderCard(currentCard);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/**
 * Goes back to the previous card.
 */
function prevCard() {
  if (currentCard > 0) {
    currentCard--;
    renderCard(currentCard);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/**
 * Handles keyboard navigation (arrows and space).
 * Skips navigation when focus is inside an interactive preview input.
 */
function handleKeyboardNavigation(event) {
  var tag = event.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (event.key === 'ArrowRight' || event.key === ' ') {
    event.preventDefault();
    nextCard();
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    prevCard();
  }
}

document.addEventListener('keydown', handleKeyboardNavigation);

/* ============================================
   Interactive Preview System
   ============================================
   Cards with [data-preview] on the .preview-body
   get wired up after innerHTML injection.
   This avoids inline onclick/oninput escaping issues.
   ============================================ */

var _activeIntervals = [];

function cleanupIntervals() {
  _activeIntervals.forEach(function(id) { clearInterval(id); });
  _activeIntervals = [];
  // also cleanup any timeouts stored globally
  if (window._prev70id) { clearTimeout(window._prev70id); window._prev70id = null; }
  if (window._prev71id) { clearInterval(window._prev71id); window._prev71id = null; }
}

function initPreviewInteractions() {
  var body = document.querySelector('.preview-body');
  if (!body) return;

  // Wire up all elements with data-action
  body.querySelectorAll('[data-action]').forEach(function(el) {
    var action = el.dataset.action;
    var handler = PREVIEW_ACTIONS[action];
    if (handler) {
      el.addEventListener('click', handler);
    }
  });

  // Wire up inputs with data-oninput
  body.querySelectorAll('[data-oninput]').forEach(function(el) {
    var action = el.dataset.oninput;
    var handler = PREVIEW_ACTIONS[action];
    if (handler) {
      el.addEventListener('input', handler);
    }
  });

  // Wire up inputs with data-onchange
  body.querySelectorAll('[data-onchange]').forEach(function(el) {
    var action = el.dataset.onchange;
    var handler = PREVIEW_ACTIONS[action];
    if (handler) {
      el.addEventListener('change', handler);
    }
  });

  // Wire up inputs with data-onkeydown
  body.querySelectorAll('[data-onkeydown]').forEach(function(el) {
    var action = el.dataset.onkeydown;
    var handler = PREVIEW_ACTIONS[action];
    if (handler) {
      el.addEventListener('keydown', handler);
    }
  });

  // Wire up forms with data-onsubmit
  body.querySelectorAll('[data-onsubmit]').forEach(function(el) {
    var action = el.dataset.onsubmit;
    var handler = PREVIEW_ACTIONS[action];
    if (handler) {
      el.addEventListener('submit', handler);
    }
  });

  // Card 47: initialize textContent side from input value
  var tcInput = document.getElementById('prev47-input');
  var tcDiv = document.getElementById('prev47-tc');
  if (tcInput && tcDiv) {
    tcDiv.textContent = tcInput.value;
  }

  // Reset global state for togglable cards
  window._prev55c = 0;
  window._prev56 = false;
}

/**
 * Registry of all preview interaction handlers.
 * Keys match data-action / data-oninput / data-onkeydown values.
 */
var PREVIEW_ACTIONS = {

  /* ---- Card 44: querySelector ---- */
  'qs-titulo': function() {
    _qsReset();
    var el = document.getElementById('prev44-titulo');
    if (el) { el.style.border = '2px dashed #1565c0'; el.style.background = '#e3f2fd'; }
    _qsResult('querySelector("#titulo") → &lt;h1&gt;Olá Mundo&lt;/h1&gt;');
  },
  'qs-desc': function() {
    _qsReset();
    var el = document.getElementById('prev44-desc');
    if (el) { el.style.border = '2px dashed #43a047'; el.style.background = '#e8f5e9'; }
    _qsResult('querySelector(".desc") → &lt;p&gt;Texto descritivo&lt;/p&gt;');
  },
  'qs-btn': function() {
    _qsReset();
    var el = document.getElementById('prev44-btn');
    if (el) { el.style.border = '2px dashed #e64a19'; el.style.background = '#fbe9e7'; }
    _qsResult('querySelector("button") → &lt;button&gt;Clique&lt;/button&gt;');
  },

  /* ---- Card 45: querySelectorAll ---- */
  'qsa-run': function() {
    var items = document.querySelectorAll('.prev45-item');
    items.forEach(function(el) {
      el.style.border = '2px solid transparent';
      el.style.color = '#333';
      el.style.background = '';
    });
    var result = document.getElementById('prev45-result');
    if (result) result.textContent = 'Executando forEach...';
    var i = 0;
    function next() {
      if (i < items.length) {
        items[i].style.border = '2px dashed #1565c0';
        items[i].style.color = '#1565c0';
        items[i].style.background = '#e3f2fd';
        i++;
        setTimeout(next, 400);
      } else if (result) {
        result.textContent = '→ NodeList(' + items.length + ') — todos destacados!';
      }
    }
    setTimeout(next, 200);
  },

  /* ---- Card 46: getElementById ---- */
  'gid-byid': function() {
    var el = document.getElementById('prev46-titulo');
    if (el) { el.style.border = '3px solid #f57c00'; el.style.background = '#fff3e0'; }
    var r = document.getElementById('prev46-result');
    if (r) { r.innerHTML = '<span style="color:#f57c00">getElementById("titulo") ✓</span> — encontrou!'; }
  },
  'gid-byqs': function() {
    var el = document.getElementById('prev46-titulo');
    if (el) { el.style.border = '3px solid #1565c0'; el.style.background = '#e3f2fd'; }
    var r = document.getElementById('prev46-result');
    if (r) { r.innerHTML = '<span style="color:#1565c0">querySelector("#titulo") ✓</span> — encontrou!'; }
  },

  /* ---- Card 47: textContent vs innerHTML ---- */
  'tc-ih-input': function(e) {
    var v = e.target.value;
    var tc = document.getElementById('prev47-tc');
    var ih = document.getElementById('prev47-ih');
    if (tc) tc.textContent = v;
    if (ih) ih.innerHTML = v;
  },

  /* ---- Card 48: classList ---- */
  'cl-add': function() {
    var el = document.getElementById('prev48-titulo');
    if (el) { el.style.background = '#ffeb3b'; el.style.color = '#333'; el.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)'; }
    _clUpdate();
  },
  'cl-remove': function() {
    var el = document.getElementById('prev48-titulo');
    if (el) { el.style.background = 'transparent'; el.style.color = '#333'; el.style.boxShadow = 'none'; }
    _clUpdate();
  },
  'cl-toggle': function() {
    var el = document.getElementById('prev48-titulo');
    if (!el) return;
    if (el.dataset.ativo === 'true') {
      el.style.border = 'none'; el.style.transform = 'scale(1)'; el.dataset.ativo = 'false';
    } else {
      el.style.border = '3px solid #ff9800'; el.style.transform = 'scale(1.05)'; el.dataset.ativo = 'true';
    }
    _clUpdate();
  },

  /* ---- Card 49: modo escuro ---- */
  'dark-toggle': function() {
    var el = document.getElementById('prev49');
    var t = document.getElementById('prev49title');
    var p = document.getElementById('prev49text');
    var b = document.getElementById('prev49btn');
    if (!el) return;
    if (el.dataset.dark === 'true') {
      el.style.background = '#fff'; t.style.color = '#333'; p.style.color = '#555';
      b.textContent = 'Ativar modo escuro'; el.dataset.dark = 'false';
    } else {
      el.style.background = '#1a1a2e'; t.style.color = '#e0e0e0'; p.style.color = '#aaa';
      b.textContent = 'Desativar modo escuro'; el.dataset.dark = 'true';
    }
  },

  /* ---- Card 50: createElement ---- */
  'ce-create': function() {
    var mem = document.getElementById('prev50-mem');
    if (mem) { mem.innerHTML = '&lt;p&gt; criado!'; mem.style.color = '#e65100'; mem.style.fontWeight = 'bold'; }
  },
  'ce-append': function() {
    var mem = document.getElementById('prev50-mem');
    if (!mem || mem.textContent === 'vazio') return;
    var page = document.getElementById('prev50-page');
    if (page) { page.innerHTML = '&lt;p&gt;Olá!&lt;/p&gt;'; page.style.color = '#2e7d32'; page.style.fontWeight = 'bold'; }
    if (mem) { mem.innerHTML = 'vazio'; mem.style.color = '#888'; mem.style.fontWeight = 'normal'; }
  },

  /* ---- Card 51: appendChild ---- */
  'ac-add': function() {
    var frutas = ['Maçã','Banana','Laranja','Uva','Manga'];
    var ul = document.getElementById('prev51-lista');
    if (!ul || ul.children.length >= frutas.length) return;
    var li = document.createElement('li');
    li.textContent = frutas[ul.children.length];
    li.style.cssText = 'padding:4px 0;color:#333;opacity:0;transition:opacity 0.3s;';
    var badge = document.createElement('span');
    badge.textContent = 'appendChild ✓';
    badge.style.cssText = 'font-size:10px;background:#e8f5e9;color:#2e7d32;padding:1px 5px;border-radius:3px;margin-left:6px;';
    li.appendChild(badge);
    ul.appendChild(li);
    setTimeout(function() { li.style.opacity = '1'; }, 50);
  },
  'ac-clear': function() {
    var ul = document.getElementById('prev51-lista');
    if (ul) ul.innerHTML = '';
  },

  /* ---- Card 52: remove ---- */
  'rm-remove': function() {
    var el = document.getElementById('prev52-aviso');
    var st = document.getElementById('prev52-status');
    if (el) {
      el.style.opacity = '0'; el.style.transform = 'scale(0.95)';
      setTimeout(function() { el.remove(); if (st) { st.textContent = 'aviso.remove() — elemento removido!'; st.style.color = '#c62828'; } }, 300);
    } else if (st) {
      st.textContent = 'Já foi removido! Clique em Resetar.';
    }
  },
  'rm-reset': function() {
    var c = document.getElementById('prev52-container');
    var st = document.getElementById('prev52-status');
    if (c) c.innerHTML = '<div id="prev52-aviso" style="background:#ffebee;border:2px solid #ef9a9a;border-radius:6px;padding:12px 20px;color:#c62828;font-weight:bold;margin-bottom:12px;transition:all 0.3s;">Mensagem temporária!</div>';
    if (st) { st.textContent = 'Elemento restaurado!'; st.style.color = '#2e7d32'; }
  },

  /* ---- Card 53: setAttribute/getAttribute ---- */
  'sa-get': function() {
    var link = document.getElementById('prev53-link');
    var r = document.getElementById('prev53-result');
    if (link && r) {
      var v = link.getAttribute('href');
      r.textContent = 'getAttribute("href") → "' + (v || '') + '"';
      r.style.color = '#1565c0';
    }
  },
  'sa-set': function() {
    var link = document.getElementById('prev53-link');
    var attrs = document.getElementById('prev53-attrs');
    var r = document.getElementById('prev53-result');
    if (link) { link.setAttribute('href', 'https://vibecoder.com'); link.style.color = '#1565c0'; }
    if (attrs) attrs.textContent = 'href="https://vibecoder.com"';
    if (r) { r.textContent = 'setAttribute("href", "vibecoder.com") ✓'; r.style.color = '#2e7d32'; }
  },
  'sa-remove': function() {
    var link = document.getElementById('prev53-link');
    var attrs = document.getElementById('prev53-attrs');
    var r = document.getElementById('prev53-result');
    if (link) { link.removeAttribute('href'); link.style.color = '#999'; }
    if (attrs) attrs.textContent = '(sem href)';
    if (r) { r.textContent = 'removeAttribute("href") — link desativado!'; r.style.color = '#c62828'; }
  },

  /* ---- Card 55: addEventListener ---- */
  'ae-click': function() {
    if (!window._prev55c) window._prev55c = 0;
    window._prev55c++;
    var log = document.getElementById('prev55-log');
    if (log) {
      log.innerHTML += '<div style="color:#ffb74d">Clicado! (' + window._prev55c + 'x)</div>';
      log.scrollTop = log.scrollHeight;
    }
  },

  /* ---- Card 56: click toggle ---- */
  'ct-toggle': function() {
    window._prev56 = !window._prev56;
    var btn = document.getElementById('prev56-btn');
    var status = document.getElementById('prev56-status');
    var info = document.getElementById('prev56-info');
    if (window._prev56) {
      if (btn) { btn.textContent = 'Desligar'; btn.style.background = '#4caf50'; }
      if (status) { status.textContent = 'Ligado!'; status.style.color = '#4caf50'; }
      if (info) info.textContent = 'ligado = true';
    } else {
      if (btn) { btn.textContent = 'Ligar'; btn.style.background = '#9e9e9e'; }
      if (status) { status.textContent = 'Desligado'; status.style.color = '#9e9e9e'; }
      if (info) info.textContent = 'ligado = false';
    }
  },

  /* ---- Card 57: submit event ---- */
  'sf-submit': function(e) {
    e.preventDefault();
    var nome = document.getElementById('prev57-nome');
    var result = document.getElementById('prev57-result');
    if (!nome || !result) return;
    var v = nome.value.trim();
    if (!v) {
      result.textContent = 'Preencha seu nome!';
      result.style.color = '#c62828'; result.style.background = '#ffebee';
    } else {
      result.textContent = 'Olá, ' + v + '! Formulário enviado com sucesso.';
      result.style.color = '#2e7d32'; result.style.background = '#e8f5e9';
    }
  },

  /* ---- Card 58: input/change ---- */
  'ic-input': function(e) {
    var prev = document.getElementById('prev58-preview');
    var ev = document.getElementById('prev58-event');
    if (prev) prev.textContent = e.target.value;
    if (ev) { ev.textContent = 'evento input disparado!'; ev.style.color = '#2e7d32'; }
  },
  'ic-change': function() {
    var ch = document.getElementById('prev58-change');
    if (ch) { ch.textContent = 'evento change disparado!'; ch.style.color = '#e65100'; }
  },

  /* ---- Card 59: keydown ---- */
  'kd-key': function(e) {
    var log = document.getElementById('prev59-log');
    if (!log) return;
    if (e.key === 'Enter') {
      log.innerHTML += '<div>Tecla: <span style="color:#ffb74d">"Enter"</span> ← ação!</div>';
      e.preventDefault();
    } else if (e.key === 'Escape') {
      log.innerHTML += '<div>Tecla: <span style="color:#ef5350">"Escape"</span> ← limpar!</div>';
      e.target.value = '';
    } else if (e.key.length === 1) {
      log.innerHTML += '<div>Tecla: <span style="color:#f48fb1">"' + e.key + '"</span></div>';
    } else {
      log.innerHTML += '<div>Tecla: <span style="color:#64b5f6">"' + e.key + '"</span></div>';
    }
    log.scrollTop = log.scrollHeight;
  },

  /* ---- Card 60: event.target ---- */
  'et-click': function(e) {
    if (e.target.tagName !== 'LI') return;
    var items = e.target.parentNode.querySelectorAll('li');
    items.forEach(function(li) {
      li.style.background = '#f5f5f5';
      li.style.borderLeft = '3px solid #e0e0e0';
      li.style.fontWeight = 'normal';
      li.textContent = li.dataset.text;
    });
    e.target.style.background = '#e3f2fd';
    e.target.style.borderLeft = '3px solid #1565c0';
    e.target.style.fontWeight = 'bold';
    e.target.textContent = e.target.dataset.text + ' ← clicado!';
    var r = document.getElementById('prev60-result');
    if (r) r.textContent = 'event.target.textContent → "' + e.target.dataset.text + '"';
  },

  /* ---- Card 66: localStorage ---- */
  'ls-set': function() {
    var log = document.getElementById('prev66-log');
    if (!log) return;
    try {
      localStorage.setItem('prev66_nome', 'João');
      log.innerHTML += '<div><span style="color:#79C0FF">&gt;</span> localStorage.setItem("nome", "João")</div><div style="color:#2FBF71">✓ Salvo!</div>';
    } catch (err) {
      log.innerHTML += '<div style="color:#f85149">Erro: ' + err.message + '</div>';
    }
    log.scrollTop = log.scrollHeight;
  },
  'ls-get': function() {
    var log = document.getElementById('prev66-log');
    if (!log) return;
    var v = localStorage.getItem('prev66_nome');
    log.innerHTML += '<div><span style="color:#79C0FF">&gt;</span> localStorage.getItem("nome")</div><div style="color:#2FBF71">' + (v ? '"' + v + '"' : 'null') + '</div>';
    log.scrollTop = log.scrollHeight;
  },
  'ls-remove': function() {
    var log = document.getElementById('prev66-log');
    if (!log) return;
    localStorage.removeItem('prev66_nome');
    log.innerHTML += '<div><span style="color:#79C0FF">&gt;</span> localStorage.removeItem("nome")</div><div style="color:#2FBF71">✓ Removido!</div>';
    log.scrollTop = log.scrollHeight;
  },

  /* ---- Card 67: objects in localStorage ---- */
  'lo-save': function() {
    var inp = document.getElementById('prev67-input');
    var log = document.getElementById('prev67-log');
    if (!inp || !log) return;
    var v = inp.value.trim();
    if (!v) return;
    var tarefas = JSON.parse(localStorage.getItem('prev67_tarefas') || '[]');
    tarefas.push({ texto: v, feita: false });
    localStorage.setItem('prev67_tarefas', JSON.stringify(tarefas));
    inp.value = '';
    log.innerHTML += '<div><span style="color:#79C0FF">&gt;</span> tarefas.push({texto: "' + v + '"})</div><div><span style="color:#79C0FF">&gt;</span> localStorage.setItem("tarefas", JSON.stringify(tarefas))</div><div style="color:#2FBF71">Salvo! (' + tarefas.length + ' tarefa' + (tarefas.length > 1 ? 's' : '') + ')</div>';
    log.scrollTop = log.scrollHeight;
  },
  'lo-load': function() {
    var log = document.getElementById('prev67-log');
    if (!log) return;
    var tarefas = JSON.parse(localStorage.getItem('prev67_tarefas') || '[]');
    log.innerHTML += '<div><span style="color:#79C0FF">&gt;</span> JSON.parse(localStorage.getItem("tarefas"))</div><div style="color:#2FBF71">' + JSON.stringify(tarefas) + '</div>';
    log.scrollTop = log.scrollHeight;
  },

  /* ---- Card 70: setTimeout ---- */
  'st-start': function() {
    var log = document.getElementById('prev70-log');
    if (!log) return;
    log.innerHTML += '<div><span style="color:#79C0FF">&gt;</span> setTimeout(fn, 2000)</div><div style="color:#8B949E;font-style:italic">Esperando 2 segundos...</div>';
    log.scrollTop = log.scrollHeight;
    window._prev70id = setTimeout(function() {
      log.innerHTML += '<div style="color:#2FBF71">Pronto! ✓ (2s depois)</div>';
      log.scrollTop = log.scrollHeight;
      window._prev70id = null;
    }, 2000);
  },
  'st-clear': function() {
    if (window._prev70id) {
      clearTimeout(window._prev70id);
      window._prev70id = null;
      var log = document.getElementById('prev70-log');
      if (log) {
        log.innerHTML += '<div style="color:#F0883E">clearTimeout(id) — cancelado!</div>';
        log.scrollTop = log.scrollHeight;
      }
    }
  },

  /* ---- Card 71: setInterval ---- */
  'si-start': function() {
    if (window._prev71id) return;
    window._prev71c = 0;
    var log = document.getElementById('prev71-log');
    if (!log) return;
    log.innerHTML = '<div><span style="color:#79C0FF">&gt;</span> setInterval(fn, 1000)</div>';
    window._prev71id = setInterval(function() {
      window._prev71c++;
      log.innerHTML += '<div style="color:#2FBF71">Tick: ' + window._prev71c + '</div>';
      log.scrollTop = log.scrollHeight;
      if (window._prev71c >= 20) {
        clearInterval(window._prev71id);
        window._prev71id = null;
        log.innerHTML += '<div style="color:#F0883E">Auto-parou (limite 20)</div>';
      }
    }, 1000);
    _activeIntervals.push(window._prev71id);
  },
  'si-stop': function() {
    if (window._prev71id) {
      clearInterval(window._prev71id);
      window._prev71id = null;
      var log = document.getElementById('prev71-log');
      if (log) {
        log.innerHTML += '<div style="color:#F0883E">clearInterval(id) — Parou!</div>';
        log.scrollTop = log.scrollHeight;
      }
    }
  }
};

/* Helpers */
function _qsReset() {
  ['prev44-titulo','prev44-desc','prev44-btn'].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) { el.style.border = 'none'; el.style.background = ''; }
  });
}
function _qsResult(html) {
  var r = document.getElementById('prev44-result');
  if (r) r.innerHTML = html;
}
function _clUpdate() {
  var el = document.getElementById('prev48-titulo');
  var r = document.getElementById('prev48-classes');
  if (!el || !r) return;
  var cls = [];
  if (el.style.background === 'rgb(255, 235, 59)') cls.push('destaque');
  if (el.dataset.ativo === 'true') cls.push('ativo');
  r.textContent = 'classList: [' + cls.join(', ') + ']';
}
