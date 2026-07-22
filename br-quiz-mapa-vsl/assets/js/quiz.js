/**
 * ASTRELAR QUIZ — quiz.js FINAL v7
 * Seta oculta em botões escondidos. Nova etapa 13.
 */

const Quiz = {
  // Sub-etapas de intake (1a-1e) mapeadas em % de progresso
  // Etapas originais reindexadas para acomodar as 5 novas sub-etapas
  progressos: {
    '1a':4, '1b':8, '1c':12, '1d':16, '1e':20,
    1:4,  // fallback para o step-1 (caso cookie redirect)
    2:24, 3:30, '2c':34,
    4:38, 5:46, 7:54, '7b':60,
    8:66, 9:72, 10:78, 11:84, 13:92, 12:100
  }
};

document.addEventListener('DOMContentLoaded', () => {
  iniciarTimerUrgencia();
  iniciarContadorPessoas();
// iniciarTimerSorteio(); ← remover esta linha

  var etapaInicial = window.QUIZ_ETAPA_INICIAL || 1;

  if (etapaInicial === 12) {
    // Lead já chegou na oferta antes — vai direto para a etapa 12
    mostrarEtapa(12);
  } else if (etapaInicial > 1) {
    // PHP processou o formulário — mostra loading e depois revela
    mostrarEtapa(2);
    animarLoadingEtapa2();
  } else {
    // Início normal — inicializa o intake de sub-etapas
    mostrarEtapa(1);
    if (typeof intakeInit === 'function') intakeInit();
  }
});

function mostrarEtapa(n) {
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('step-' + n);
  if (el) el.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Envia tempo gasto na etapa anterior (antes de trocar)
  if (window._quizEtapaAtual !== undefined && window._quizEtapaEntrou) {
    const seg = Math.floor(Date.now() / 1000) - window._quizEtapaEntrou;
    if (seg > 0) trackTempoEtapa(window._quizEtapaAtual, seg);
  }
  // Registra entrada na nova etapa
  window._quizEtapaAtual  = n;
  window._quizEtapaEntrou = Math.floor(Date.now() / 1000);
  // Oculta barra de progresso na etapa 1 e na etapa 12
  if (n === 1 || n === 12) {
    document.body.classList.add('hide-progress');
  } else {
    document.body.classList.remove('hide-progress');
  }
  const pct = Quiz.progressos[n] !== undefined ? Quiz.progressos[n] : 100;
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressPct').textContent = pct + '%';
  const stepMap = { 1:1, 2:2, 3:3, '2c':3, 4:4, 5:5, 7:6, '7b':6, 8:7, 9:8, 10:9, 11:10, 13:11, 12:12 };
  document.getElementById('stepNum').textContent = stepMap[n] !== undefined ? stepMap[n] : '—';
  // Analytics
  trackEtapa(n, 'step');
  // Analytics + Cookie: marca conclusão ao chegar na oferta
  if (n === 12) {
    marcarConcluido();
    // Registra tempo na etapa 12 quando usuário sair da página
    window.addEventListener('beforeunload', function() {
      if (window._quizEtapaAtual === 12 && window._quizEtapaEntrou) {
        const seg = Math.floor(Date.now() / 1000) - window._quizEtapaEntrou;
        if (seg > 0) trackTempoEtapa(12, seg);
      }
    });
  }
}
function avancar(n) { mostrarEtapa(n); }

// ── Revela botão E seta juntos ──
function revelarBotao(btnId, wrapId) {
  const btn  = document.getElementById(btnId);
  const wrap = document.getElementById(wrapId);
  if (wrap) wrap.classList.remove('seta-oculta');
  if (btn)  { btn.style.display = 'block'; btn.style.animation = 'fadeInUp .5s ease'; }
}

// ── Etapa 2: anima itens e revela botão ──
async function animarLoadingEtapa2() {
  const items = document.querySelectorAll('#step-2 .loading-item.li-auto');
  items.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(-12px)';
    el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
  });
  // Garante que botão e seta estejam ocultos no início
  const wrap = document.getElementById('wrap-revelar-e2');
  if (wrap) wrap.classList.add('seta-oculta');
  const btnR = document.getElementById('btn-revelar-e2');
  if (btnR) btnR.style.display = 'none';

  for (let i = 0; i < items.length; i++) {
    await wait(800 + i * 650);
    items[i].style.opacity = '1';
    items[i].style.transform = 'translateX(0)';
  }
  await wait(500);
  revelarBotao('btn-revelar-e2', 'wrap-revelar-e2');
}

// ── Etapa 3 → 2c: loading lunar ──
async function loadingLunar() {
  mostrarEtapa('2c');
  const items = document.querySelectorAll('#step-2c .loading-item');
  items.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(-12px)';
    el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
  });
  const wrap = document.getElementById('wrap-revelar-lunar');
  if (wrap) wrap.classList.add('seta-oculta');
  const btn = document.getElementById('btn-revelar-lunar');
  if (btn) btn.style.display = 'none';

  for (let i = 0; i < items.length; i++) {
    await wait(700 + i * 550);
    items[i].style.opacity = '1';
    items[i].style.transform = 'translateX(0)';
    const dot = items[i].querySelector('.dot-spin');
    if (dot) { await wait(300); dot.classList.replace('dot-spin', 'dot-ok'); }
  }
  await wait(400);
  revelarBotao('btn-revelar-lunar', 'wrap-revelar-lunar');
}

// ── Etapa 7 → 7b: loading bloqueios ──
async function loadingBloqueios() {
  mostrarEtapa('7b');
  const items = document.querySelectorAll('#step-7b .loading-item');
  items.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(-12px)';
    el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
  });
  const wrap = document.getElementById('wrap-revelar-bloqueios');
  if (wrap) wrap.classList.add('seta-oculta');
  const btn = document.getElementById('btn-revelar-bloqueios');
  if (btn) btn.style.display = 'none';

  for (let i = 0; i < items.length; i++) {
    await wait(750 + i * 580);
    items[i].style.opacity = '1';
    items[i].style.transform = 'translateX(0)';
    const dot = items[i].querySelector('.dot-spin');
    if (dot) { await wait(300); dot.classList.replace('dot-spin', 'dot-ok'); }
  }
  await wait(400);
  revelarBotao('btn-revelar-bloqueios', 'wrap-revelar-bloqueios');
}

// ── Timers ──
/*
function iniciarTimerUrgencia() {
  const el = document.getElementById('urgency-timer');
  if (!el) return;
  const tick = () => {
    const now = new Date(), fim = new Date(now);
    fim.setHours(23, 59, 59, 0);
    let s = Math.max(0, Math.floor((fim - now) / 1000));
    el.textContent = fmt(Math.floor(s/3600))+':'+fmt(Math.floor(s%3600/60))+':'+fmt(s%60);
  };
  tick(); setInterval(tick, 1000);
}
  */

function iniciarTimerUrgencia() {
  const CHAVE = 'ast_urgency_s';
  let s = parseInt(sessionStorage.getItem(CHAVE), 10);
  if (!s || s <= 0 || s > 19 * 60) s = 19 * 60;

  const tick = () => {
    if (s <= 0) { s = 19 * 60; }
    const display = fmt(Math.floor(s / 60)) + ':' + fmt(s % 60);
    const urgency = document.getElementById('urgency-timer');
    const sorteio = document.querySelectorAll('.sorteio-timer');
    if (urgency) urgency.textContent = display;
    sorteio.forEach(el => el.textContent = 'Termina em: ' + display);
    sessionStorage.setItem(CHAVE, s);
    s--;
  };
  tick(); setInterval(tick, 1000);
}

function iniciarContadorPessoas() {
  const el = document.getElementById('pessoas-counter');
  if (!el) return;
  let base = 24 + Math.floor(Math.random() * 8);
  el.textContent = base;
  setInterval(() => {
    const delta = Math.random() < 0.5 ? 1 : -1;
    base = Math.min(35, Math.max(18, base + delta));
    el.textContent = base;
  }, 8000);
}


function iniciarTimerSorteio() {
  // REMOVIDA — timer do sorteio agora é controlado por iniciarTimerUrgencia()
}

function wait(ms) { return new Promise(r => setTimeout(r, ms)); }
function fmt(n)   { return String(n).padStart(2, '0'); }

const _s = document.createElement('style');
_s.textContent = '@keyframes fadeInUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}';
document.head.appendChild(_s);

// ── ANALYTICS: envia hit para php/analytics.php ──────────────
function _quizBaseURL() {
  const s = window.location.href.split('?')[0];
  return s.endsWith('/') ? s : s.substring(0, s.lastIndexOf('/') + 1);
}

function trackEtapa(etapa, tipo) {
  if (!window.ANALYTICS_ATIVO) return;
  try {
    const fd = new FormData();
    fd.append('etapa', String(etapa));
    fd.append('tipo',  tipo || 'step');
    fetch(_quizBaseURL() + 'php/analytics.php', {
      method:'POST', body:fd
    }).catch(function(){});
  } catch(e) {}
}

// Envia tempo gasto na etapa anterior do quiz principal (tipo=tempo, bypass sessão única)
function trackTempoEtapa(etapa, tempo) {
  if (!window.ANALYTICS_ATIVO || tempo <= 0) return;
  try {
    const fd = new FormData();
    fd.append('etapa', String(etapa));
    fd.append('tipo',  'tempo');
    fd.append('tempo', tempo);
    fetch(_quizBaseURL() + 'php/analytics.php', {
      method:'POST', body:fd
    }).catch(function(){});
  } catch(e) {}
}

// Track de entrada nas sub-etapas de intake (registra chegada)
function trackEtapaIntake(subEtapa) {
  if (!window.ANALYTICS_ATIVO) return;
  try {
    const fd = new FormData();
    fd.append('etapa', subEtapa);
    fd.append('tipo', 'intake');
    if (window._intake) {
      if (window._intake.signo)  fd.append('signo',  window._intake.signo.slug);
      if (window._intake.decada) fd.append('decada', window._intake.decada);
    }
    fetch(_quizBaseURL() + 'php/analytics.php', {
      method:'POST', body:fd
    }).catch(function(){});
  } catch(e) {}
}

// Track de tempo — hit separado que NÃO conta como novo acesso no funil
// Usa tipo=tempo para bypass da sessão única no PHP
function trackTempoIntake(subEtapa, tempo) {
  if (!window.ANALYTICS_ATIVO || tempo <= 0) return;
  try {
    const fd = new FormData();
    fd.append('etapa', subEtapa);
    fd.append('tipo', 'tempo');
    fd.append('tempo', tempo);
    fetch(_quizBaseURL() + 'php/analytics.php', {
      method:'POST', body:fd
    }).catch(function(){});
  } catch(e) {}
}

// ── COOKIE: seta cookie quando lead chega na etapa 12 ────────
function marcarConcluido() {
  if (window.QUIZ_COOKIE_REDIRECT !== true) return;
  try {
    // 1) document.cookie imediato — garante que o cookie existe ANTES de qualquer F5
    var dias = 30;
    var exp  = new Date(Date.now() + dias * 864e5).toUTCString();
    document.cookie = (window.QUIZ_COOKIE_NOME || 'ast_quiz_completo')
      + '=1; expires=' + exp + '; path=/; SameSite=Lax';
    // 2) set-cookie.php como reforço server-side (HttpOnly)
    fetch(_quizBaseURL() + 'php/set-cookie.php', { method: 'POST' })
      .catch(function(){});
  } catch(e) {}
}
