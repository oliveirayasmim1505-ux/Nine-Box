/**
 * nav.js — navegação com grupos e badge de notificações
 * Usa caminhos absolutos relativos à raiz do projeto (nine-box/)
 */

// Detecta o prefixo de caminho até a raiz do projeto
function _rootPrefix() {
  const path = window.location.pathname;
  // Se estiver em pages/subpasta/ → precisa de ../../
  // Se estiver em pages/          → precisa de ../
  // Se estiver na raiz            → sem prefixo
  if (path.includes('/pages/analise/')     ||
      path.includes('/pages/monitores/')   ||
      path.includes('/pages/estagiarios/') ||
      path.includes('/pages/projetos/'))   return '../../';
  if (path.includes('/pages/'))            return '../';
  return '';
}

const NAV_GROUPS = [
  {
    label: 'Monitores',
    pages: [
      { label: '🔲 Nine Box',  href: 'pages/monitores/nine-box.html' },
      { label: '📝 Avaliar',   href: 'pages/monitores/avaliar.html' },
      { label: '📊 Dashboard', href: 'pages/monitores/dashboard.html' },
      { label: '👤 Perfil',    href: 'pages/monitores/perfil.html' },
      { label: '📋 Histórico', href: 'pages/monitores/historico.html' },
    ]
  },
  {
    label: 'Estagiários',
    pages: [
      { label: '🎓 Nine Box',  href: 'pages/estagiarios/nine-box.html' },
      { label: '✏️ Avaliar',   href: 'pages/estagiarios/avaliar.html' },
      { label: '🧑 Perfil',    href: 'pages/estagiarios/perfil.html' },
      { label: '✅ Frequência',href: 'pages/projetos/frequencia.html' },
    ]
  },
  {
    label: 'Projetos',
    pages: [
      { label: '📁 Projetos',  href: 'pages/projetos/lista.html' },
      { label: '📅 Agenda',    href: 'pages/projetos/agenda.html' },
    ]
  },
  {
    label: 'Análise',
    pages: [
      { label: '📈 Comparativo', href: 'pages/analise/comparativo.html' },
      { label: '🎯 Metas',       href: 'pages/analise/metas.html' },
      { label: '📄 Relatório',   href: 'pages/analise/relatorio.html' },
      { label: '🔔 Notif.',      href: 'pages/analise/notificacoes.html', badge: true },
    ]
  },
  {
    label: 'Sistema',
    pages: [
      { label: '🏠 Início',  href: 'pages/home.html' },
      { label: '⚙️ Admin',   href: 'pages/analise/admin.html' },
    ]
  },
];

function renderNav(activeFile) {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const prefix = _rootPrefix();

  let naoLidas = 0;
  try {
    if (typeof DB !== 'undefined') {
      naoLidas = DB.notificacoes.filter(n => !n.lida).length;
    }
  } catch {}

  nav.innerHTML = NAV_GROUPS.map(group => {
    const links = group.pages.map(p => {
      const fullHref = prefix + p.href;
      // Verifica se é a página ativa comparando o final do path
      const isActive = window.location.pathname.endsWith(activeFile) ||
                       window.location.pathname.endsWith('/' + activeFile);
      const active = p.href.endsWith(activeFile) ? 'active' : '';
      const badge  = (p.badge && naoLidas > 0)
        ? `<span class="notif-badge">${naoLidas}</span>` : '';
      return `<a href="${fullHref}" class="${active}">${p.label}${badge}</a>`;
    }).join('');
    return `<div class="nav-group"><span class="nav-label">${group.label}</span>${links}</div>`;
  }).join('');
}
