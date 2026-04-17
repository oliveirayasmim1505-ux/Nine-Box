/**
 * data.js — dados iniciais (seeds)
 * Toda a lógica de acesso fica em store.js
 */

// ── MONITORES ────────────────────────────────────────────────
const monitoresSeed = [
  { id:1,  nome:"Larissa",  iniciais:"LA", cor:"#27ae60", didatica:4.8, disponibilidade:4.9 },
  { id:2,  nome:"Gabriel",  iniciais:"GA", cor:"#16a085", didatica:4.5, disponibilidade:4.7 },
  { id:3,  nome:"Beatriz",  iniciais:"BE", cor:"#8e44ad", didatica:4.2, disponibilidade:4.6 },
  { id:4,  nome:"Felipe",   iniciais:"FE", cor:"#2980b9", didatica:4.0, disponibilidade:4.4 },
  { id:5,  nome:"Natália",  iniciais:"NA", cor:"#1abc9c", didatica:4.6, disponibilidade:3.1 },
  { id:6,  nome:"Camila",   iniciais:"CA", cor:"#d35400", didatica:3.2, disponibilidade:3.4 },
  { id:7,  nome:"Henrique", iniciais:"HE", cor:"#7f8c8d", didatica:3.0, disponibilidade:3.2 },
  { id:8,  nome:"Rodrigo",  iniciais:"RO", cor:"#e67e22", didatica:2.1, disponibilidade:4.2 },
  { id:9,  nome:"Isabela",  iniciais:"IS", cor:"#f39c12", didatica:4.3, disponibilidade:2.0 },
  { id:10, nome:"Priscila", iniciais:"PR", cor:"#95a5a6", didatica:2.8, disponibilidade:2.5 },
  { id:11, nome:"André",    iniciais:"AN", cor:"#7f8c8d", didatica:3.1, disponibilidade:2.3 },
  { id:12, nome:"Thiago",   iniciais:"TH", cor:"#c0392b", didatica:2.0, disponibilidade:3.0 },
  { id:13, nome:"Vinícius", iniciais:"VI", cor:"#e74c3c", didatica:1.8, disponibilidade:1.5 },
];

// ── AVALIAÇÕES DE MONITORES ──────────────────────────────────
const avaliacoesSeed = [
  { id:1,  monitorId:1,  estagiario:"João Silva",        didatica:5, disponibilidade:5, comentario:"Melhor monitora da turma!",                       data:"2026-03-10" },
  { id:2,  monitorId:1,  estagiario:"Maria Souza",       didatica:5, disponibilidade:5, comentario:"Explica muito bem e sempre responde rápido.",      data:"2026-03-11" },
  { id:3,  monitorId:1,  estagiario:"Pedro Lima",        didatica:4, disponibilidade:5, comentario:"Ótima monitora.",                                  data:"2026-03-12" },
  { id:4,  monitorId:2,  estagiario:"Ana Costa",         didatica:5, disponibilidade:5, comentario:"Muito paciente e didático.",                       data:"2026-03-10" },
  { id:5,  monitorId:2,  estagiario:"Lucas Ferreira",    didatica:4, disponibilidade:4, comentario:"Bom monitor.",                                     data:"2026-03-13" },
  { id:6,  monitorId:3,  estagiario:"Carla Mendes",      didatica:4, disponibilidade:5, comentario:"Sempre disponível.",                               data:"2026-03-11" },
  { id:7,  monitorId:4,  estagiario:"Rafael Nunes",      didatica:4, disponibilidade:4, comentario:"Explica bem.",                                     data:"2026-03-14" },
  { id:8,  monitorId:5,  estagiario:"Juliana Pires",     didatica:5, disponibilidade:3, comentario:"Explica muito bem mas some depois.",               data:"2026-03-12" },
  { id:9,  monitorId:6,  estagiario:"Marcos Teixeira",   didatica:3, disponibilidade:3, comentario:"Regular.",                                         data:"2026-03-10" },
  { id:10, monitorId:7,  estagiario:"Patrícia Oliveira", didatica:3, disponibilidade:3, comentario:"Poderia melhorar.",                                data:"2026-03-15" },
  { id:11, monitorId:8,  estagiario:"Eduardo Kato",      didatica:2, disponibilidade:4, comentario:"Está presente mas não explica bem.",               data:"2026-03-11" },
  { id:12, monitorId:9,  estagiario:"Isabela Matos",     didatica:4, disponibilidade:2, comentario:"Quando aparece ajuda muito.",                      data:"2026-03-13" },
  { id:13, monitorId:10, estagiario:"Thiago Braga",      didatica:3, disponibilidade:2, comentario:"Difícil de encontrar.",                            data:"2026-03-14" },
  { id:14, monitorId:11, estagiario:"Camila Vaz",        didatica:3, disponibilidade:2, comentario:"Aparece pouco.",                                   data:"2026-03-12" },
  { id:15, monitorId:12, estagiario:"Bruno Leal",        didatica:2, disponibilidade:3, comentario:"Precisa melhorar bastante.",                       data:"2026-03-10" },
  { id:16, monitorId:13, estagiario:"Fernanda Rocha",    didatica:2, disponibilidade:1, comentario:"Quase nunca aparece.",                             data:"2026-03-15" },
];

// ── ESTAGIÁRIOS ──────────────────────────────────────────────
const estagiariosSeed = [
  { id:1,  nome:"João Silva",        iniciais:"JS", cor:"#2980b9", engajamento:4.8, entrega:4.7, turma:"Turma A" },
  { id:2,  nome:"Maria Souza",       iniciais:"MS", cor:"#8e44ad", engajamento:4.5, entrega:4.6, turma:"Turma A" },
  { id:3,  nome:"Pedro Lima",        iniciais:"PL", cor:"#27ae60", engajamento:4.2, entrega:4.3, turma:"Turma B" },
  { id:4,  nome:"Ana Costa",         iniciais:"AC", cor:"#16a085", engajamento:3.8, entrega:4.5, turma:"Turma B" },
  { id:5,  nome:"Lucas Ferreira",    iniciais:"LF", cor:"#1abc9c", engajamento:4.6, entrega:3.2, turma:"Turma A" },
  { id:6,  nome:"Carla Mendes",      iniciais:"CM", cor:"#e67e22", engajamento:3.0, entrega:3.4, turma:"Turma C" },
  { id:7,  nome:"Rafael Nunes",      iniciais:"RN", cor:"#d35400", engajamento:3.2, entrega:3.1, turma:"Turma C" },
  { id:8,  nome:"Juliana Pires",     iniciais:"JP", cor:"#f39c12", engajamento:4.3, entrega:2.0, turma:"Turma B" },
  { id:9,  nome:"Marcos Teixeira",   iniciais:"MT", cor:"#7f8c8d", engajamento:2.5, entrega:2.8, turma:"Turma A" },
  { id:10, nome:"Patrícia Oliveira", iniciais:"PO", cor:"#95a5a6", engajamento:2.8, entrega:2.5, turma:"Turma C" },
  { id:11, nome:"Eduardo Kato",      iniciais:"EK", cor:"#c0392b", engajamento:2.0, entrega:3.0, turma:"Turma B" },
  { id:12, nome:"Isabela Matos",     iniciais:"IM", cor:"#e74c3c", engajamento:1.9, entrega:2.1, turma:"Turma C" },
  { id:13, nome:"Thiago Braga",      iniciais:"TB", cor:"#bdc3c7", engajamento:1.5, entrega:1.8, turma:"Turma A" },
];

// ── AVALIAÇÕES DE ESTAGIÁRIOS ────────────────────────────────
const avaliacoesEstSeed = [
  { id:1,  estagiarioId:1,  orientador:"Prof. Carlos",  engajamento:5, entrega:5, comentario:"Excelente aluno, muito proativo.",                      data:"2026-03-10" },
  { id:2,  estagiarioId:1,  orientador:"Prof. Sandra",  engajamento:5, entrega:4, comentario:"Ótimo desempenho.",                                     data:"2026-03-14" },
  { id:3,  estagiarioId:2,  orientador:"Prof. Carlos",  engajamento:4, entrega:5, comentario:"Entrega impecável.",                                    data:"2026-03-11" },
  { id:4,  estagiarioId:3,  orientador:"Prof. Sandra",  engajamento:4, entrega:4, comentario:"Boa evolução.",                                         data:"2026-03-12" },
  { id:5,  estagiarioId:4,  orientador:"Prof. Ricardo", engajamento:4, entrega:5, comentario:"Muito dedicada.",                                       data:"2026-03-10" },
  { id:6,  estagiarioId:5,  orientador:"Prof. Carlos",  engajamento:5, entrega:3, comentario:"Muito engajado mas precisa melhorar entregas.",         data:"2026-03-13" },
  { id:7,  estagiarioId:6,  orientador:"Prof. Ricardo", engajamento:3, entrega:3, comentario:"Regular.",                                             data:"2026-03-11" },
  { id:8,  estagiarioId:7,  orientador:"Prof. Sandra",  engajamento:3, entrega:3, comentario:"Precisa de mais foco.",                                data:"2026-03-14" },
  { id:9,  estagiarioId:8,  orientador:"Prof. Carlos",  engajamento:4, entrega:2, comentario:"Engajado mas não entrega.",                            data:"2026-03-12" },
  { id:10, estagiarioId:9,  orientador:"Prof. Ricardo", engajamento:2, entrega:3, comentario:"Abaixo do esperado.",                                  data:"2026-03-15" },
  { id:11, estagiarioId:10, orientador:"Prof. Sandra",  engajamento:3, entrega:2, comentario:"Precisa melhorar.",                                    data:"2026-03-10" },
  { id:12, estagiarioId:11, orientador:"Prof. Carlos",  engajamento:2, entrega:3, comentario:"Situação preocupante.",                                data:"2026-03-13" },
  { id:13, estagiarioId:12, orientador:"Prof. Ricardo", engajamento:2, entrega:2, comentario:"Crítico.",                                             data:"2026-03-11" },
  { id:14, estagiarioId:13, orientador:"Prof. Sandra",  engajamento:1, entrega:2, comentario:"Requer atenção urgente.",                              data:"2026-03-15" },
];

// ── METAS ────────────────────────────────────────────────────
const metasSeed = [
  { id:1, tipo:'monitor',    pessoaId:8,  meta:"Melhorar explicação dos conceitos básicos",      prazo:"2026-05-01", status:"aberta" },
  { id:2, tipo:'monitor',    pessoaId:12, meta:"Aumentar disponibilidade para atendimento",       prazo:"2026-04-15", status:"aberta" },
  { id:3, tipo:'monitor',    pessoaId:13, meta:"Comparecer às sessões de monitoria regularmente", prazo:"2026-04-30", status:"aberta" },
  { id:4, tipo:'estagiario', pessoaId:9,  meta:"Entregar todos os exercícios até o prazo",        prazo:"2026-05-10", status:"aberta" },
  { id:5, tipo:'estagiario', pessoaId:12, meta:"Participar ativamente das aulas práticas",        prazo:"2026-05-01", status:"concluida" },
  { id:6, tipo:'estagiario', pessoaId:13, meta:"Melhorar frequência e pontualidade",              prazo:"2026-04-20", status:"aberta" },
];

// ── FREQUÊNCIAS ──────────────────────────────────────────────
const frequenciasSeed = [
  { id:1,  estagiarioId:1,  data:"2026-04-07", presente:true,  justificativa:"" },
  { id:2,  estagiarioId:2,  data:"2026-04-07", presente:true,  justificativa:"" },
  { id:3,  estagiarioId:3,  data:"2026-04-07", presente:false, justificativa:"Consulta médica" },
  { id:4,  estagiarioId:4,  data:"2026-04-07", presente:true,  justificativa:"" },
  { id:5,  estagiarioId:5,  data:"2026-04-07", presente:true,  justificativa:"" },
  { id:6,  estagiarioId:6,  data:"2026-04-07", presente:false, justificativa:"" },
  { id:7,  estagiarioId:7,  data:"2026-04-07", presente:true,  justificativa:"" },
  { id:8,  estagiarioId:8,  data:"2026-04-07", presente:true,  justificativa:"" },
  { id:9,  estagiarioId:9,  data:"2026-04-07", presente:false, justificativa:"" },
  { id:10, estagiarioId:10, data:"2026-04-07", presente:true,  justificativa:"" },
  { id:11, estagiarioId:11, data:"2026-04-07", presente:false, justificativa:"Problema familiar" },
  { id:12, estagiarioId:12, data:"2026-04-07", presente:true,  justificativa:"" },
  { id:13, estagiarioId:13, data:"2026-04-07", presente:false, justificativa:"" },
  { id:14, estagiarioId:1,  data:"2026-04-08", presente:true,  justificativa:"" },
  { id:15, estagiarioId:2,  data:"2026-04-08", presente:true,  justificativa:"" },
  { id:16, estagiarioId:3,  data:"2026-04-08", presente:true,  justificativa:"" },
  { id:17, estagiarioId:4,  data:"2026-04-08", presente:false, justificativa:"" },
  { id:18, estagiarioId:5,  data:"2026-04-08", presente:true,  justificativa:"" },
  { id:19, estagiarioId:9,  data:"2026-04-08", presente:false, justificativa:"Sem justificativa" },
  { id:20, estagiarioId:13, data:"2026-04-08", presente:false, justificativa:"" },
];

// ── EVENTOS ──────────────────────────────────────────────────
const eventosSeed = [
  { id:1,  titulo:"Entrega — Relatório Parcial",        data:"2026-04-18", tipo:"entrega",      turma:"Todas",   descricao:"Entrega do relatório parcial de todos os projetos." },
  { id:2,  titulo:"Reunião de Orientação — Turma A",    data:"2026-04-22", tipo:"reuniao",      turma:"Turma A", descricao:"Reunião semanal com o Prof. Carlos." },
  { id:3,  titulo:"Reunião de Orientação — Turma B",    data:"2026-04-23", tipo:"reuniao",      turma:"Turma B", descricao:"Reunião semanal com a Prof. Sandra." },
  { id:4,  titulo:"Apresentação de Projetos — Turma C", data:"2026-05-05", tipo:"apresentacao", turma:"Turma C", descricao:"Apresentação dos projetos em andamento para a banca." },
  { id:5,  titulo:"Prazo — Autoavaliação de Monitores", data:"2026-05-10", tipo:"prazo",        turma:"Todas",   descricao:"Deadline para envio das autoavaliações." },
  { id:6,  titulo:"Semana de Monitoria",                data:"2026-05-12", tipo:"evento",       turma:"Todas",   descricao:"Semana dedicada a oficinas e capacitações de monitores." },
  { id:7,  titulo:"Defesa Final — Turma A",             data:"2026-06-20", tipo:"apresentacao", turma:"Turma A", descricao:"Defesa final dos projetos da Turma A." },
  { id:8,  titulo:"Defesa Final — Turma B",             data:"2026-06-24", tipo:"apresentacao", turma:"Turma B", descricao:"Defesa final dos projetos da Turma B." },
  { id:9,  titulo:"Defesa Final — Turma C",             data:"2026-07-01", tipo:"apresentacao", turma:"Turma C", descricao:"Defesa final dos projetos da Turma C." },
  { id:10, titulo:"Encerramento do Semestre",           data:"2026-07-10", tipo:"evento",       turma:"Todas",   descricao:"Cerimônia de encerramento e certificação." },
];

// ── NOTIFICAÇÕES ─────────────────────────────────────────────
const notificacoesSeed = [
  { id:1, tipo:"alerta", titulo:"Vinícius com baixo desempenho",     mensagem:"Monitor Vinícius está com média 1.6, abaixo do mínimo.",         data:"2026-04-15", lida:false },
  { id:2, tipo:"alerta", titulo:"Thiago Braga — frequência crítica", mensagem:"Estagiário Thiago Braga acumula 3 faltas sem justificativa.",     data:"2026-04-15", lida:false },
  { id:3, tipo:"info",   titulo:"Nova avaliação registrada",          mensagem:"Fernanda Rocha avaliou o monitor Vinícius com nota 2.",           data:"2026-04-14", lida:false },
  { id:4, tipo:"prazo",  titulo:"Entrega em 3 dias",                  mensagem:"Relatório Parcial vence em 18/04. Lembre os estagiários.",        data:"2026-04-15", lida:false },
  { id:5, tipo:"info",   titulo:"Projeto concluído",                  mensagem:"Guia de Boas Práticas de Monitoria foi marcado como concluído.",  data:"2026-04-13", lida:true  },
  { id:6, tipo:"prazo",  titulo:"Meta vencendo em breve",             mensagem:"A meta de Thiago Braga vence em 20/04. Verificar andamento.",     data:"2026-04-12", lida:true  },
  { id:7, tipo:"alerta", titulo:"Isabela Matos — Crítico no grid",   mensagem:"Estagiária Isabela Matos está no quadrante Crítico do Nine Box.", data:"2026-04-11", lida:true  },
  { id:8, tipo:"info",   titulo:"Reunião Turma A confirmada",         mensagem:"Reunião de orientação da Turma A confirmada para 22/04.",         data:"2026-04-10", lida:true  },
];

// ── PROJETOS ─────────────────────────────────────────────────
const projetosSeed = [
  {
    id:1, titulo:"Sistema de Avaliação de Monitores",
    descricao:"Desenvolver plataforma web para avaliação contínua de monitores pelos estagiários.",
    area:"TI", orientadorId:"Prof. Carlos", status:"em_andamento", progresso:65,
    inicio:"2026-02-01", fim:"2026-06-30", turma:"Turma A", membros:[1,2,9],
    tarefas:[
      { id:1, titulo:"Levantamento de requisitos",    responsavel:1, status:"concluida",    prazo:"2026-02-15" },
      { id:2, titulo:"Prototipagem das telas",        responsavel:2, status:"concluida",    prazo:"2026-03-01" },
      { id:3, titulo:"Desenvolvimento do front-end",  responsavel:1, status:"em_andamento", prazo:"2026-04-30" },
      { id:4, titulo:"Integração com banco de dados", responsavel:9, status:"pendente",     prazo:"2026-05-20" },
      { id:5, titulo:"Testes e validação",            responsavel:2, status:"pendente",     prazo:"2026-06-15" },
    ]
  },
  {
    id:2, titulo:"Análise de Desempenho Acadêmico",
    descricao:"Estudo quantitativo do desempenho de turmas com uso de métricas e gráficos comparativos.",
    area:"Pedagogia", orientadorId:"Prof. Sandra", status:"em_andamento", progresso:40,
    inicio:"2026-03-01", fim:"2026-07-15", turma:"Turma B", membros:[3,4,11],
    tarefas:[
      { id:6, titulo:"Coleta de dados históricos", responsavel:3,  status:"concluida",    prazo:"2026-03-20" },
      { id:7, titulo:"Criação de planilhas",        responsavel:4,  status:"em_andamento", prazo:"2026-04-10" },
      { id:8, titulo:"Análise estatística",         responsavel:11, status:"pendente",     prazo:"2026-05-30" },
      { id:9, titulo:"Relatório final",             responsavel:3,  status:"pendente",     prazo:"2026-07-01" },
    ]
  },
  {
    id:3, titulo:"App de Frequência Digital",
    descricao:"Aplicativo mobile para registro de presença com QR Code e notificações automáticas.",
    area:"TI", orientadorId:"Prof. Ricardo", status:"planejamento", progresso:10,
    inicio:"2026-04-01", fim:"2026-08-31", turma:"Turma C", membros:[6,7,10,12],
    tarefas:[
      { id:10, titulo:"Definição de escopo",          responsavel:6,  status:"concluida",    prazo:"2026-04-10" },
      { id:11, titulo:"Design do app",                responsavel:7,  status:"em_andamento", prazo:"2026-05-01" },
      { id:12, titulo:"Desenvolvimento iOS/Android",  responsavel:10, status:"pendente",     prazo:"2026-07-01" },
      { id:13, titulo:"Testes com usuários",          responsavel:12, status:"pendente",     prazo:"2026-08-15" },
    ]
  },
  {
    id:4, titulo:"Guia de Boas Práticas de Monitoria",
    descricao:"Documento colaborativo com orientações para monitores iniciantes.",
    area:"Educação", orientadorId:"Prof. Carlos", status:"concluido", progresso:100,
    inicio:"2026-01-15", fim:"2026-03-31", turma:"Turma A", membros:[5,8],
    tarefas:[
      { id:14, titulo:"Pesquisa bibliográfica", responsavel:5, status:"concluida", prazo:"2026-02-01" },
      { id:15, titulo:"Redação do guia",        responsavel:8, status:"concluida", prazo:"2026-03-10" },
      { id:16, titulo:"Revisão e publicação",   responsavel:5, status:"concluida", prazo:"2026-03-28" },
    ]
  },
];
