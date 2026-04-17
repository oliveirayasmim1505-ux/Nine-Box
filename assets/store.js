/**
 * store.js — camada de persistência com localStorage
 * Todas as páginas usam DB.* para ler e escrever dados.
 */

const KEYS = {
  monitores:    'nb_monitores',
  avaliacoes:   'nb_avaliacoes',
  estagiarios:  'nb_estagiarios',
  avalEst:      'nb_aval_est',
  metas:        'nb_metas',
  frequencias:  'nb_frequencias',
  eventos:      'nb_eventos',
  notificacoes: 'nb_notificacoes',
  projetos:     'nb_projetos',
};

function _load(key, seed) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(seed));
  } catch { return JSON.parse(JSON.stringify(seed)); }
}

function _save(key, data) {
  try { localStorage.setItem(key, JSON.stringify(data)); } catch {}
}

function _nextId(arr) {
  return arr.length ? Math.max(...arr.map(x => x.id)) + 1 : 1;
}

const DB = {
  // ── getters ──────────────────────────────────────────────
  get monitores()    { return _load(KEYS.monitores,    monitoresSeed);    },
  get avaliacoes()   { return _load(KEYS.avaliacoes,   avaliacoesSeed);   },
  get estagiarios()  { return _load(KEYS.estagiarios,  estagiariosSeed);  },
  get avalEst()      { return _load(KEYS.avalEst,      avaliacoesEstSeed);},
  get metas()        { return _load(KEYS.metas,        metasSeed);        },
  get frequencias()  { return _load(KEYS.frequencias,  frequenciasSeed);  },
  get eventos()      { return _load(KEYS.eventos,      eventosSeed);      },
  get notificacoes() { return _load(KEYS.notificacoes, notificacoesSeed); },
  get projetos()     { return _load(KEYS.projetos,     projetosSeed);     },

  // ── monitores ────────────────────────────────────────────
  saveMonitor(m) {
    const list = this.monitores;
    const idx  = list.findIndex(x => x.id === m.id);
    if (idx >= 0) list[idx] = m; else list.push({ ...m, id: _nextId(list) });
    _save(KEYS.monitores, list);
  },

  // ── avaliações de monitores ───────────────────────────────
  addAvaliacaoMonitor(a) {
    const list = this.avaliacoes;
    list.push({ ...a, id: _nextId(list) });
    _save(KEYS.avaliacoes, list);
    // Recalcula médias do monitor
    this._recalcMonitor(a.monitorId);
  },
  _recalcMonitor(monitorId) {
    const avals = this.avaliacoes.filter(a => a.monitorId === monitorId);
    if (!avals.length) return;
    const m = this.monitores.find(x => x.id === monitorId);
    if (!m) return;
    m.didatica       = parseFloat((avals.reduce((s,a)=>s+a.didatica,0)      / avals.length).toFixed(2));
    m.disponibilidade= parseFloat((avals.reduce((s,a)=>s+a.disponibilidade,0)/ avals.length).toFixed(2));
    this.saveMonitor(m);
  },

  // ── estagiários ──────────────────────────────────────────
  saveEstagiario(e) {
    const list = this.estagiarios;
    const idx  = list.findIndex(x => x.id === e.id);
    if (idx >= 0) list[idx] = e; else list.push({ ...e, id: _nextId(list) });
    _save(KEYS.estagiarios, list);
  },

  // ── avaliações de estagiários ─────────────────────────────
  addAvaliacaoEst(a) {
    const list = this.avalEst;
    list.push({ ...a, id: _nextId(list) });
    _save(KEYS.avalEst, list);
    this._recalcEst(a.estagiarioId);
  },
  _recalcEst(estagiarioId) {
    const avals = this.avalEst.filter(a => a.estagiarioId === estagiarioId);
    if (!avals.length) return;
    const e = this.estagiarios.find(x => x.id === estagiarioId);
    if (!e) return;
    e.entrega     = parseFloat((avals.reduce((s,a)=>s+a.entrega,0)     / avals.length).toFixed(2));
    e.engajamento = parseFloat((avals.reduce((s,a)=>s+a.engajamento,0) / avals.length).toFixed(2));
    this.saveEstagiario(e);
  },

  // ── metas ─────────────────────────────────────────────────
  saveMeta(m) {
    const list = this.metas;
    const idx  = list.findIndex(x => x.id === m.id);
    if (idx >= 0) list[idx] = m; else list.push({ ...m, id: _nextId(list) });
    _save(KEYS.metas, list);
  },
  deleteMeta(id) {
    const list = this.metas.filter(x => x.id !== id);
    _save(KEYS.metas, list);
  },

  // ── frequências ───────────────────────────────────────────
  saveFrequencias(lista) { _save(KEYS.frequencias, lista); },
  upsertFreq(f) {
    const list = this.frequencias;
    const idx  = list.findIndex(x => x.estagiarioId === f.estagiarioId && x.data === f.data);
    if (idx >= 0) list[idx] = { ...list[idx], ...f };
    else list.push({ ...f, id: _nextId(list) });
    _save(KEYS.frequencias, list);
  },

  // ── eventos ───────────────────────────────────────────────
  addEvento(e) {
    const list = this.eventos;
    list.push({ ...e, id: _nextId(list) });
    _save(KEYS.eventos, list);
  },
  deleteEvento(id) {
    _save(KEYS.eventos, this.eventos.filter(x => x.id !== id));
  },

  // ── notificações ──────────────────────────────────────────
  marcarLida(id) {
    const list = this.notificacoes;
    const n = list.find(x => x.id === id);
    if (n) { n.lida = true; _save(KEYS.notificacoes, list); }
  },
  marcarTodasLidas() {
    const list = this.notificacoes.map(n => ({ ...n, lida: true }));
    _save(KEYS.notificacoes, list);
  },
  deleteNotif(id) {
    _save(KEYS.notificacoes, this.notificacoes.filter(x => x.id !== id));
  },
  addNotif(n) {
    const list = this.notificacoes;
    list.unshift({ ...n, id: _nextId(list), lida: false, data: new Date().toISOString().slice(0,10) });
    _save(KEYS.notificacoes, list);
  },

  // ── projetos ──────────────────────────────────────────────
  saveProjeto(p) {
    const list = this.projetos;
    const idx  = list.findIndex(x => x.id === p.id);
    if (idx >= 0) list[idx] = p; else list.push({ ...p, id: _nextId(list) });
    _save(KEYS.projetos, list);
  },

  // ── reset ─────────────────────────────────────────────────
  resetAll() {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k));
  },

  // ── helpers ───────────────────────────────────────────────
  getMonitorById(id)    { return this.monitores.find(m => m.id === id); },
  getEstagiarioById(id) { return this.estagiarios.find(e => e.id === id); },
  getProjetoById(id)    { return this.projetos.find(p => p.id === id); },

  getAvaliacoesByMonitor(mid)    { return this.avaliacoes.filter(a => a.monitorId === mid); },
  getAvaliacoesByEstagiario(eid) { return this.avalEst.filter(a => a.estagiarioId === eid); },
  getMetasByPessoa(tipo, id)     { return this.metas.filter(m => m.tipo === tipo && m.pessoaId === id); },
  getFreqByEstagiario(eid)       { return this.frequencias.filter(f => f.estagiarioId === eid); },
  getFreqByData(data)            { return this.frequencias.filter(f => f.data === data); },
  getPctPresenca(eid) {
    const f = this.getFreqByEstagiario(eid);
    return f.length ? Math.round(f.filter(x => x.presente).length / f.length * 100) : 0;
  },
};

// ── helpers globais de quadrante ─────────────────────────────
function nivel(v) { return v >= 4 ? 'alta' : v >= 2.5 ? 'media' : 'baixa'; }

function getQuadrante(x, y) {
  const xn = nivel(x), yn = nivel(y);
  const map = {
    'alta-alta':   { label:'⭐ Estrela',          cor:'#c3e6cb' },
    'media-alta':  { label:'Alto Potencial',       cor:'#d4edda' },
    'baixa-alta':  { label:'Enigma',               cor:'#fff3cd' },
    'alta-media':  { label:'Alto Desempenho',      cor:'#d4edda' },
    'media-media': { label:'Sólido',               cor:'#fff3cd' },
    'baixa-media': { label:'Risco',                cor:'#f8d7da' },
    'alta-baixa':  { label:'Especialista',         cor:'#fff3cd' },
    'media-baixa': { label:'Mediano',              cor:'#f8d7da' },
    'baixa-baixa': { label:'Crítico',              cor:'#f5c6cb' },
  };
  return map[`${xn}-${yn}`];
}

function getQuadranteMonitor(d, p) {
  const dn = nivel(d), pn = nivel(p);
  const map = {
    'alta-alta':   { label:'⭐ Monitor Ideal',     cor:'#c3e6cb' },
    'media-alta':  { label:'Bom Monitor',          cor:'#d4edda' },
    'baixa-alta':  { label:'Presente mas confuso', cor:'#fff3cd' },
    'alta-media':  { label:'Didático',             cor:'#d4edda' },
    'media-media': { label:'Regular',              cor:'#fff3cd' },
    'baixa-media': { label:'Precisa melhorar',     cor:'#f8d7da' },
    'alta-baixa':  { label:'Especialista ocupado', cor:'#fff3cd' },
    'media-baixa': { label:'Pouco presente',       cor:'#f8d7da' },
    'baixa-baixa': { label:'Ausente',              cor:'#f5c6cb' },
  };
  return map[`${dn}-${pn}`];
}

function starsHtml(n, max = 5) {
  n = Math.round(n);
  return '★'.repeat(n) + '☆'.repeat(max - n);
}

// ── helpers de UI ─────────────────────────────────────────────
function showToast(msg, type = 'default') {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.style.background = type === 'error' ? '#dc2626' : type === 'success' ? '#16a34a' : 'var(--dark)';
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3000);
}

function buildStars(containerId, key, ratings, onUpdate) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = '';
  for (let i = 1; i <= 5; i++) {
    const s = document.createElement('span');
    s.textContent = '★';
    s.dataset.val = i;
    s.addEventListener('click', () => {
      ratings[key] = i;
      el.querySelectorAll('span').forEach(x => x.classList.toggle('active', +x.dataset.val <= i));
      if (onUpdate) onUpdate();
    });
    el.appendChild(s);
  }
}

function validateForm(fields) {
  // fields: [{id, msg}]
  let ok = true;
  fields.forEach(({ id, msg }) => {
    const wrap = document.getElementById(id)?.closest('.form-group');
    const el   = document.getElementById(id);
    if (!el) return;
    const empty = !el.value || el.value.trim() === '';
    if (wrap) {
      wrap.classList.toggle('error', empty);
      let errEl = wrap.querySelector('.error-msg');
      if (!errEl) { errEl = document.createElement('div'); errEl.className = 'error-msg'; wrap.appendChild(errEl); }
      errEl.textContent = msg || 'Campo obrigatório';
    }
    if (empty) ok = false;
  });
  return ok;
}

function clearValidation(ids) {
  ids.forEach(id => {
    const wrap = document.getElementById(id)?.closest('.form-group');
    if (wrap) wrap.classList.remove('error');
  });
}
