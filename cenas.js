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
      imgs: ["vid:v12-conforto", "ia-01", "usr-01"],
      depois: { tipo: "nome", prox: "pergunta" },
    },
    // Pergunta 1: o que pesa
    pergunta: {
      imgs: ["vid:v04-estresse", "usr-02", "pexels-30481063"],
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
      imgs: ["vid:v01-ombros", "pexels-3975588", "prod-003"],
      cartao: "Ombros em pausa",
      depois: { tipo: "seguir", prox: "apresentacao" },
    },
    cabeca: {
      imgs: ["vid:v05-sono", "usr-04", "pexels-8455696"],
      cartao: "Mente em pausa",
      depois: { tipo: "seguir", prox: "apresentacao" },
    },
    limites: {
      imgs: ["vid:v11-diario", "usr-05", "prod-005"],
      cartao: "Dizer não, com calma",
      depois: { tipo: "seguir", prox: "apresentacao" },
    },
    apresentacao: {
      imgs: ["vid:v09-yoga", "prod-009", "ia-02"],
      depois: { tipo: "seguir", prox: "problema" },
    },
    problema: {
      imgs: ["vid:v08-velas", "prod-010", "pexels-4498296"],
      cartao: "Hábitos guardados",
      depois: { tipo: "seguir", prox: "q2" },
    },
    // Pergunta 2: tempo disponível
    q2: {
      imgs: ["vid:v10-chuva", "usr-06", "pexels-6144299"],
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
      imgs: ["vid:v14-yoga", "prod-022", "pexels-9031621"],
      cartao: "2 minutos chegam",
      depois: { tipo: "seguir", prox: "mecanismo" },
    },
    tempo_5: {
      imgs: ["vid:v13-cha", "prod-023", "usr-07"],
      cartao: "5 minutos completos",
      depois: { tipo: "seguir", prox: "mecanismo" },
    },
    tempo_10: {
      imgs: ["vid:v02-respira", "prod-048", "pexels-38894730"],
      cartao: "10 minutos, duas fichas",
      depois: { tipo: "seguir", prox: "mecanismo" },
    },
    mecanismo: {
      imgs: ["vid:v03-respira", "prod-085", "ia-03"],
      cartao: "Uma ficha, um momento",
      depois: { tipo: "seguir", prox: "uso" },
    },
    uso: {
      imgs: ["vid:v07-cha", "usr-03", "pexels-37663846"],
      depois: { tipo: "seguir", prox: "q3" },
    },
    // Pergunta 3: por onde começar
    q3: {
      imgs: ["vid:v06-sono", "prod-112", "pexels-7445026"],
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
      imgs: ["vid:v14-yoga", "prod-115", "usr-09"],
      cartao: "Fichas do corpo",
      depois: { tipo: "seguir", prox: "fichas" },
    },
    formato_emocoes: {
      imgs: ["vid:v11-diario", "prod-116", "ia-04"],
      cartao: "Fichas de emoções",
      depois: { tipo: "seguir", prox: "fichas" },
    },
    formato_sono: {
      imgs: ["vid:v05-sono", "prod-007", "usr-06"],
      cartao: "Fichas de sono",
      depois: { tipo: "seguir", prox: "fichas" },
    },
    fichas: {
      imgs: ["vid:v08-velas", "prod-001", "pexels-30481063"],
      cartao: "48 fichas",
      depois: { tipo: "seguir", prox: "categorias" },
    },
    categorias: {
      imgs: ["vid:v10-chuva", "prod-000", "ia-02"],
      depois: { tipo: "seguir", prox: "bonus" },
    },
    bonus: {
      imgs: ["vid:v12-conforto", "prod-003", "pexels-9031621"],
      cartao: "Bónus incluído",
      depois: { tipo: "seguir", prox: "q4" },
    },
    // Pergunta 4: quando começar
    q4: {
      imgs: ["vid:v03-respira", "usr-08", "pexels-37663846"],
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
      imgs: ["vid:v01-ombros", "prod-000", "ia-01"],
      cartao: "Começa hoje",
      depois: { tipo: "seguir", prox: "para_quem" },
    },
    inicio_semana: {
      imgs: ["vid:v13-cha", "prod-001", "pexels-30481063"],
      cartao: "Uma ficha por dia",
      depois: { tipo: "seguir", prox: "para_quem" },
    },
    inicio_depois: {
      imgs: ["vid:v06-sono", "usr-08", "pexels-37663846"],
      cartao: "No teu ritmo",
      depois: { tipo: "seguir", prox: "para_quem" },
    },
    para_quem: {
      imgs: ["vid:v04-estresse", "usr-01", "ia-03"],
      depois: { tipo: "seguir", prox: "fecho" },
    },
    fecho: {
      imgs: ["vid:v12-conforto", "prod-000", "ia-01"],
      nome: true,
      cartao: "O teu guia",
      depois: { tipo: "cta", titulo: "{nome}, o teu guia está pronto", botao: "Quero meu guia", pequeno: "Garantia de 14 dias" },
    },
  },
};
