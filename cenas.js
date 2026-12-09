// VSL interativa · Atlas Interior (PT-PT, tratamento "tu").
// Narração: Raquel (OmniVoice, velocidade 1,1), um arquivo por cena em audio/<id>.mp3 e audio/<id>.json.
// Nomes: audio/nomes/<nome sem acento>.mp3 (fala o nome antes da cena quando "nome: true").
// cartao: texto grande que aparece animado no começo da cena.
// Checkout: Payment Link da Stripe. Por enquanto é o de TESTE (conta "Área restrita de Meta Construtor").
window.VSL = {
  produto: "Atlas Interior",
  checkout: "https://buy.stripe.com/test_eVq28r85Q0kDfky4kT5Ne00",
  capa: "img/ia-01.jpg",
  capaTexto: "Um dia cheio deixa marcas no corpo",
  inicio: "abertura",
  destaque: "#f5cf6b",
  botaoCor: "linear-gradient(135deg, #5f7a52, #8fa67f)",
  botaoTexto: "#ffffff",
  aviso: "Conteúdo educativo de bem-estar. Não substitui consulta com profissional de saúde.",
  tag: false,
  nomes: ["Ana", "Maria", "Joana", "Inês", "Beatriz", "Sofia", "Catarina", "Mariana", "Rita", "Sara",
          "Carla", "Helena", "Teresa", "Filipa", "Marta", "Leonor", "Susana", "Cláudia", "Patrícia", "Andreia"],
  cenas: {
    abertura: {
      imgs: ["ia-02", "usr-01", "pexels-30481063"],
      depois: { tipo: "nome", prox: "pergunta" },
    },
    // Pergunta 1: o que pesa
    pergunta: {
      imgs: ["ia-03", "usr-02", "pexels-37663846"],
      nome: true,
      depois: {
        tipo: "pergunta",
        titulo: "O que pesa mais no teu dia?",
        opcoes: [
          { txt: "Ombros e pescoço travados", prox: "ombros" },
          { txt: "A cabeça não desliga à noite", prox: "cabeca" },
          { txt: "Dizer não sem sentir culpa", prox: "limites" },
        ],
      },
    },
    ombros: {
      imgs: ["prod-022", "prod-023", "usr-03"],
      cartao: "Ombros em pausa",
      depois: { tipo: "seguir", prox: "apresentacao" },
    },
    cabeca: {
      imgs: ["prod-009", "prod-010", "pexels-38894730"],
      cartao: "Mente em pausa",
      depois: { tipo: "seguir", prox: "apresentacao" },
    },
    limites: {
      imgs: ["usr-04", "pexels-3975588", "ia-04"],
      cartao: "Dizer não, com calma",
      depois: { tipo: "seguir", prox: "apresentacao" },
    },
    apresentacao: {
      imgs: ["prod-000", "prod-001", "ia-01"],
      depois: { tipo: "seguir", prox: "problema" },
    },
    problema: {
      imgs: ["usr-05", "pexels-4498296", "prod-003"],
      cartao: "Hábitos guardados",
      depois: { tipo: "seguir", prox: "q2" },
    },
    // Pergunta 2: tempo disponível
    q2: {
      imgs: ["usr-06", "pexels-7445026", "ia-02"],
      nome: true,
      depois: {
        tipo: "pergunta",
        titulo: "Quanto tempo tens por dia?",
        opcoes: [
          { txt: "2 minutos", prox: "tempo_2" },
          { txt: "5 minutos", prox: "tempo_5" },
          { txt: "10 minutos", prox: "tempo_10" },
        ],
      },
    },
    tempo_2: {
      imgs: ["usr-07", "pexels-8455696"],
      cartao: "2 minutos chegam",
      depois: { tipo: "seguir", prox: "mecanismo" },
    },
    tempo_5: {
      imgs: ["prod-003", "prod-005", "pexels-6144299"],
      cartao: "5 minutos completos",
      depois: { tipo: "seguir", prox: "mecanismo" },
    },
    tempo_10: {
      imgs: ["prod-112", "pexels-9031621"],
      cartao: "10 minutos, duas fichas",
      depois: { tipo: "seguir", prox: "mecanismo" },
    },
    mecanismo: {
      imgs: ["prod-005", "prod-006", "pexels-6144299"],
      cartao: "Uma ficha, um momento",
      depois: { tipo: "seguir", prox: "uso" },
    },
    uso: {
      imgs: ["usr-06", "pexels-7445026", "ia-02"],
      depois: { tipo: "seguir", prox: "q3" },
    },
    // Pergunta 3: por onde começar
    q3: {
      imgs: ["ia-03", "usr-03", "pexels-38894730"],
      nome: true,
      depois: {
        tipo: "pergunta",
        titulo: "Por onde queres começar?",
        opcoes: [
          { txt: "Corpo", prox: "formato_corpo" },
          { txt: "Emoções", prox: "formato_emocoes" },
          { txt: "Sono", prox: "formato_sono" },
        ],
      },
    },
    formato_corpo: {
      imgs: ["prod-022", "prod-023"],
      cartao: "Fichas do corpo",
      depois: { tipo: "seguir", prox: "fichas" },
    },
    formato_emocoes: {
      imgs: ["prod-009", "prod-010"],
      cartao: "Fichas de emoções",
      depois: { tipo: "seguir", prox: "fichas" },
    },
    formato_sono: {
      imgs: ["prod-006", "usr-05"],
      cartao: "Fichas de sono",
      depois: { tipo: "seguir", prox: "fichas" },
    },
    fichas: {
      imgs: ["prod-007", "prod-009", "prod-010", "prod-022", "prod-023"],
      cartao: "48 fichas",
      depois: { tipo: "seguir", prox: "categorias" },
    },
    categorias: {
      imgs: ["prod-003", "prod-005", "usr-07", "pexels-8455696"],
      depois: { tipo: "seguir", prox: "bonus" },
    },
    bonus: {
      imgs: ["prod-112", "prod-115", "prod-116", "usr-08", "pexels-9031621"],
      cartao: "Bónus incluído",
      depois: { tipo: "seguir", prox: "q4" },
    },
    // Pergunta 4: quando começar
    q4: {
      imgs: ["ia-04", "usr-09"],
      nome: true,
      depois: {
        tipo: "pergunta",
        titulo: "Quando queres começar?",
        opcoes: [
          { txt: "Hoje mesmo", prox: "inicio_hoje" },
          { txt: "Esta semana", prox: "inicio_semana" },
          { txt: "Quando puder", prox: "inicio_depois" },
        ],
      },
    },
    inicio_hoje: {
      imgs: ["prod-000", "ia-01"],
      cartao: "Começa hoje",
      depois: { tipo: "seguir", prox: "preco" },
    },
    inicio_semana: {
      imgs: ["prod-001", "pexels-30481063"],
      cartao: "Uma ficha por dia",
      depois: { tipo: "seguir", prox: "preco" },
    },
    inicio_depois: {
      imgs: ["usr-08", "pexels-37663846"],
      cartao: "No teu ritmo",
      depois: { tipo: "seguir", prox: "preco" },
    },
    preco: {
      imgs: ["ia-04", "usr-09", "pexels-30481063"],
      cartao: "18,99 €",
      depois: { tipo: "seguir", prox: "garantia" },
    },
    garantia: {
      imgs: ["prod-006", "prod-001", "pexels-37663846"],
      cartao: "14 dias para desistir",
      depois: { tipo: "seguir", prox: "para_quem" },
    },
    para_quem: {
      imgs: ["prod-006", "usr-09", "pexels-9031621"],
      depois: { tipo: "seguir", prox: "fecho" },
    },
    fecho: {
      imgs: ["prod-000", "ia-01", "ia-03"],
      nome: true,
      cartao: "O teu guia",
      depois: { tipo: "cta", titulo: "{nome}, o teu guia está pronto", botao: "Quero as 48 fichas" },
    },
  },
};
