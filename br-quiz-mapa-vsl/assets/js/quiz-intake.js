/**
 * ASTRELAR — quiz-intake.js
 * Controla as sub-etapas de entrada: Signo → Dia → Década → Ano → Nome → POST
 * Não altera nada do quiz.js existente.
 * Deve ser carregado ANTES do quiz.js (ou junto, na mesma ordem do HTML).
 */

// ── Dados dos signos com datas de transição ──────────────────
const INTAKE_SIGNOS = [
  { slug:'aries',       nome:'Áries',       simbolo:'♈', mes1:3, d1:21, mes2:4, d2:19 },
  { slug:'tauro',       nome:'Touro',       simbolo:'♉', mes1:4, d1:20, mes2:5, d2:20 },
  { slug:'geminis',     nome:'Gêmeos',     simbolo:'♊', mes1:5, d1:21, mes2:6, d2:20 },
  { slug:'cancer',      nome:'Câncer',        simbolo:'♋', mes1:6, d1:21, mes2:7, d2:22 },
  { slug:'leo',         nome:'Leão',         simbolo:'♌', mes1:7, d1:23, mes2:8, d2:22 },
  { slug:'virgo',       nome:'Virgem',         simbolo:'♍', mes1:8, d1:23, mes2:9, d2:22 },
  { slug:'libra',       nome:'Libra',         simbolo:'♎', mes1:9, d1:23, mes2:10,d2:22 },
  { slug:'escorpio',    nome:'Escorpião',    simbolo:'♏', mes1:10,d1:23, mes2:11,d2:21 },
  { slug:'sagitario',   nome:'Sagitário',   simbolo:'♐', mes1:11,d1:22, mes2:12,d2:21 },
  { slug:'capricornio', nome:'Capricórnio', simbolo:'♑', mes1:12,d1:22, mes2:1, d2:19 },
  { slug:'acuario',     nome:'Aquário',     simbolo:'♒', mes1:1, d1:20, mes2:2, d2:18 },
  { slug:'piscis',      nome:'Peixes',        simbolo:'♓', mes1:2, d1:19, mes2:3, d2:20 },
];

const MESES_NOME = ['','Janeiro','Fevereiro','Março','Abril','Maio','Junho',
                    'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];

// Estado interno das sub-etapas
const _intake = {
  signo:  null,
  dia:    null,
  mes:    null,
  decada: null,
  ano:    null,
  nome:   null,
};
// Expõe globalmente para o quiz.js poder ler no trackEtapaIntake
window._intake = _intake;

// Controle de tempo: registra quando cada sub-etapa foi exibida
const _intakeTempos = {};
function _intakeIniciarTempo(sub) {
  _intakeTempos[sub] = Math.floor(Date.now() / 1000);
}
function _intakeGetTempo(sub) {
  if (!_intakeTempos[sub]) return 0;
  return Math.floor(Date.now() / 1000) - _intakeTempos[sub];
}

// Sub-etapa atual: 'signo' | 'dia' | 'decada' | 'ano' | 'nome'
let _intakeSub = 'signo';

// ── Inicialização ────────────────────────────────────────────
function intakeInit() {
  _intakeSub = 'signo';
  _intake.signo = _intake.dia = _intake.mes = _intake.decada = _intake.ano = _intake.nome = null;
  intakeRender(null);
}

// ── Render principal: troca o conteúdo interno do #step-1 ────
function intakeRender(subAnterior) {
  const container = document.getElementById('intake-container');
  if (!container) return;

  // Envia tempo gasto na sub-etapa anterior via hit especial tipo=tempo
  // (não conta como novo acesso — bypass da sessão única)
  const trackMap = { signo:'1a', dia:'1b', decada:'1c', ano:'1d', nome:'1e' };
  if (subAnterior && typeof trackTempoIntake === 'function') {
    const tempo = _intakeGetTempo(subAnterior);
    if (tempo > 0) trackTempoIntake(trackMap[subAnterior], tempo);
  }

  if (_intakeSub === 'signo')  { container.innerHTML = intakeHTMLSigno(); }
  if (_intakeSub === 'dia')    { container.innerHTML = intakeHTMLDia(); }
  if (_intakeSub === 'decada') { container.innerHTML = intakeHTMLDecada(); }
  if (_intakeSub === 'ano')    { container.innerHTML = intakeHTMLAno(); }
  if (_intakeSub === 'nome')   { container.innerHTML = intakeHTMLNome(); }

  // Inicia contagem de tempo para a nova sub-etapa
  _intakeIniciarTempo(_intakeSub);

  // Track de entrada (registra chegada, sem tempo)
  if (typeof trackEtapaIntake === 'function') {
    trackEtapaIntake(trackMap[_intakeSub]);
  }
}

// ── Tela 1: Signo ────────────────────────────────────────────
function intakeHTMLSigno() {
  let btns = INTAKE_SIGNOS.map(s => `
    <button class="intake-signo-btn" onclick="intakeEscolherSigno('${s.slug}')">
      <span class="signo-simbolo">${s.simbolo}</span>
      <span class="signo-nome">${s.nome}</span>
    </button>
  `).join('');

  return `
  <h1 class="step-title step1-headline" style="text-align:center;">Seu Signo pode estar bloqueando <span class="destaque"><b>seu Dinheiro</b></span>, afetando <span class="destaque"><b>seu Amor</b></span> e fazendo sua vida repetir ciclos negativos que afetam <span class="destaque"><b>sua Sorte e sua Felicidade.</b></span></h1>
    
<div style="padding:4px; max-width:580px; margin-top:5px; background-color:#fffde9; border-radius:unset;">

  <p style="font-size:14px; font-weight:600; color:#534AB7; margin:0 0 5px; display:flex; align-items:center; gap:6px;">
    ⏱️ Em 90 segundos você vai descobrir:
  </p>

  <div style="display:flex; flex-direction:column; gap:4px;">

    <div style="display:flex; align-items:center; gap:4px;">
      <div style="width:25px; height:25px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0; font-size:16px;">✦️</div>
      <p style="margin:0; font-size:14px; color:#1a1230; line-height:1.4;">
        <strong>Signo Lunar e Ascendente:</strong> emoções ocultas e como o mundo te vê
      </p>
    </div>

    <div style="display:flex; align-items:center; gap:4px;">
      <div style="width:25px; height:25px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0; font-size:16px;">🔓</div>
      <p style="margin:0; font-size:14px; color:#1a1230; line-height:1.4;">
        <strong>Bloqueios do seu Signo:</strong> dinheiro, amor, sorte e felicidade
      </p>
    </div>

    <div style="display:flex; align-items:center; gap:4px;">
      <div style="width:25px; height:25px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0; font-size:16px;">🍀</div>
      <p style="margin:0; font-size:14px; color:#1a1230; line-height:1.4;">
        <strong>Números da Sorte:</strong> de acordo com a energia do seu Signo
      </p>
    </div>

  </div>
</div>


	
<div style="
  background: linear-gradient(135deg, #f5f0ff 0%, #ede8ff 50%, #fdf6e3 100%);
  border: 1.5px solid #b8a9f0;
  border-radius: 18px;
  box-shadow: 0 8px 32px rgba(83,74,183,0.13), 0 2px 8px rgba(83,74,183,0.08);
  padding: 10px;
  margin-top: unset;
">
  <div style="margin:0 0 12px; text-align:center; line-height:1;">
    <p style="margin:0; font-size:20px; font-weight:900; color:#0f2a1a; line-height:1.15;">
      ↓ Escolha <b style="color:#f28c00;">seu Signo</b> abaixo ↓
    </p>
  </div>
  <div class="intake-signos-grid">${btns}</div>
  
</div>
<p class="intake-nota">🔒 Mais de 3.847 pessoas já fizeram essa análise 100% gratuita</p>
	
	
  `;
}

function intakeEscolherSigno(slug) {
  _intake.signo = INTAKE_SIGNOS.find(s => s.slug === slug);
  const _prev1 = 'signo';
  _intakeSub = 'dia';
  intakeRender(_prev1);
}

// ── Tela 2: Dia (2 colunas com os meses do signo) ────────────
function intakeHTMLDia() {
  const s = _intake.signo;

  // Gera os dias de cada mês do signo
  const col1 = intakeDiasColuna(s.mes1, s.d1, null);       // do d1 até fim do mês
  const col2 = intakeDiasColuna(s.mes2, 1,    s.d2);        // do 1 até d2

  return `
    <p class="intake-titulo">Qual é o seu dia de nascimento?</p>
    <div class="intake-dias-wrap">
      <div class="intake-mes-col">
        <div class="intake-mes-header">${MESES_NOME[s.mes1]}</div>
        <div class="intake-dias-grid">${col1}</div>
      </div>
      <div class="intake-mes-col">
        <div class="intake-mes-header">${MESES_NOME[s.mes2]}</div>
        <div class="intake-dias-grid">${col2}</div>
      </div>
    </div>
    <div class="intake-volver-wrap">
      <button class="intake-volver-btn" onclick="intakeVoltar('signo')">← Voltar</button>
    </div>
  `;
}

// Gera botões de dias de um mês entre dInicio e dFim
function intakeDiasColuna(mes, dInicio, dFim) {
  // Se dFim é null, vai até o último dia do mês
  const ultimoDia = dFim || diasNoMes(mes);
  let html = '';
  for (let d = dInicio; d <= ultimoDia; d++) {
    const dd = String(d).padStart(2, '0');
    html += `<button class="intake-dia-btn" onclick="intakeEscolherDia(${d},${mes})">${dd}</button>`;
  }
  return html;
}

function diasNoMes(mes) {
  // Usa ano não-bissexto como referência (fevereiro = 28)
  return new Date(2001, mes, 0).getDate();
}

function intakeEscolherDia(dia, mes) {
  _intake.dia = dia;
  _intake.mes = mes;
  const _prev2 = 'dia';
  _intakeSub = 'decada';
  intakeRender(_prev2);
}

// ── Tela 3: Década ───────────────────────────────────────────
function intakeHTMLDecada() {
  const decadas = [1910,1920,1930,1940,1950,1960,1970,1980,1990,2000,2010,2020];
  const btns = decadas.map(d =>
    `<button class="intake-ano-btn" onclick="intakeEscolherDecada(${d})">${d}</button>`
  ).join('');

  return `
    <p class="intake-titulo">Em qual década você nasceu?</p>
    <div class="intake-grid-linha">${btns}</div>
    <div class="intake-volver-wrap">
      <button class="intake-volver-btn" onclick="intakeVoltar('dia')">← Voltar</button>
    </div>
  `;
}

function intakeEscolherDecada(decada) {
  _intake.decada = decada;
  const _prev3 = 'decada';
  _intakeSub = 'ano';
  intakeRender(_prev3);
}

// ── Tela 4: Ano ──────────────────────────────────────────────
function intakeHTMLAno() {
  const anoAtual = new Date().getFullYear();
  const inicio = _intake.decada;
  const fim = Math.min(inicio + 9, anoAtual);
  let btns = '';
  for (let a = inicio; a <= fim; a++) {
    btns += `<button class="intake-ano-btn" onclick="intakeEscolherAno(${a})">${a}</button>`;
  }

  return `
    <p class="intake-titulo">Em qual ano você nasceu?</p>
    <div class="intake-grid-linha">${btns}</div>
    <div class="intake-volver-wrap">
      <button class="intake-volver-btn" onclick="intakeVoltar('decada')">← Voltar</button>
    </div>
  `;
}

function intakeEscolherAno(ano) {
  _intake.ano = ano;
  const _prev4 = 'ano';
  _intakeSub = 'nome';
  intakeRender(_prev4);
  // Foca automaticamente no campo de nome
  setTimeout(() => {
    const inp = document.getElementById('intake-nome-input');
    if (inp) inp.focus();
  }, 100);
}

// ── Tela 5: Nome ─────────────────────────────────────────────
function intakeHTMLNome() {
  return `
    <p class="intake-titulo">Qual é o seu primeiro nome?</p>
    <div class="intake-nome-wrap">
      <input id="intake-nome-input" class="intake-nome-input" type="text"
             placeholder="Digite seu nome..."
             autocomplete="given-name"
             onkeydown="if(event.key==='Enter'){intakeSubmit();}" />
      <div id="intake-erro" class="intake-erro">Por favor, digite seu primeiro nome.</div>
      <button class="intake-continuar-btn" onclick="intakeSubmit()">Clique para continuar</button>
    </div>
    <div class="intake-volver-wrap">
      <button class="intake-volver-btn" onclick="intakeVoltar('ano')">← Voltar</button>
    </div>
  `;
}

// ── Voltar para sub-etapa anterior ───────────────────────────
function intakeVoltar(para) {
  _intakeSub = para;
  intakeRender(null);
}

// ── Submit: valida e envia o formulário POST ─────────────────
function intakeSubmit() {
  const inp = document.getElementById('intake-nome-input');
  const erro = document.getElementById('intake-erro');
  if (!inp) return;

  const nome = inp.value.trim();
  if (!nome) {
    if (erro) erro.classList.add('visible');
    inp.focus();
    return;
  }
  if (erro) erro.classList.remove('visible');

  _intake.nome = nome;

  // Envia tempo gasto na etapa Nome antes de submeter
  if (typeof trackTempoIntake === 'function') {
    const tempo = _intakeGetTempo('nome');
    if (tempo > 0) trackTempoIntake('1e', tempo);
  }

  // Monta e envia o formulário POST (mesmo padrão do formulário original)
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = '';

  const campos = {
    nome:     _intake.nome,
    data_dia: _intake.dia,
    data_mes: _intake.mes,
    data_ano: _intake.ano,
  };

  Object.entries(campos).forEach(([name, value]) => {
    const input = document.createElement('input');
    input.type  = 'hidden';
    input.name  = name;
    input.value = value;
    form.appendChild(input);
  });

  document.body.appendChild(form);
  form.submit();
}

// ── Expõe para uso global ─────────────────────────────────────
window.intakeInit           = intakeInit;
window.intakeEscolherSigno  = intakeEscolherSigno;
window.intakeEscolherDia    = intakeEscolherDia;
window.intakeEscolherDecada = intakeEscolherDecada;
window.intakeEscolherAno    = intakeEscolherAno;
window.intakeVoltar         = intakeVoltar;
window.intakeSubmit         = intakeSubmit;
