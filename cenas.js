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
  inicio: "video_inicio",
  destaque: "#f5cf6b",
  // trilha de fundo, sintetizada (original, sem licença de terceiro); volume baixo para não tomar a narração
  musica: { src: "audio/fundo-relaxamento.mp3", volume: 0.6 },
  botaoCor: "linear-gradient(135deg, #5f7a52, #8fa67f)",
  botaoTexto: "#ffffff",
  aviso: "Conteúdo educativo de bem-estar. Não substitui consulta com profissional de saúde.",
  tag: false,
  nomes: ["Ana", "Maria", "Joana", "Inês", "Beatriz", "Sofia", "Catarina", "Mariana", "Rita", "Sara",
          "Carla", "Helena", "Teresa", "Filipa", "Marta", "Leonor", "Susana", "Cláudia", "Patrícia", "Andreia"],
  cenas: {
    abertura: {
      imgs: ["vid:v12-conforto", "ia-01", "un-deitada-sono"],
      depois: { tipo: "nome", prox: "pergunta" },
    },
    // Pergunta 1: o que pesa
    pergunta: {
      imgs: ["vid:v04-estresse", "un-cha-banco", "un-cafe-janela"],
      nome: true,
      depois: {
        tipo: "pergunta",
        titulo: "Onde é que o teu dia ficou guardado?",
        opcoes: [
          { txt: "Nos ombros", prox: "ombros" },
          { txt: "Na cabeça à noite", prox: "cabeca" },
          { txt: "Numa preocupação que não sai", prox: "limites" },
        ],
      },
    },
    ombros: {
      imgs: ["vid:v01-ombros", "un-caderno-escrita", "canva-01"],
      cartao: "Ombros em pausa",
      depois: { tipo: "seguir", prox: "apresentacao" },
    },
    cabeca: {
      imgs: ["vid:v05-sono", "un-caderno-janela", "un-pescoco-pausa"],
      cartao: "Mente em pausa",
      depois: { tipo: "seguir", prox: "apresentacao" },
    },
    limites: {
      imgs: ["vid:v11-diario", "un-mao-pescoco", "canva-02"],
      cartao: "Dizer não, com calma",
      depois: { tipo: "seguir", prox: "apresentacao" },
    },
    apresentacao: {
      imgs: ["vid:v09-yoga", "canva-03", "ia-02"],
      depois: { tipo: "seguir", prox: "problema" },
    },
    problema: {
      imgs: ["vid:v08-velas", "canva-04", "un-vinho-cama"],
      cartao: "Hábitos guardados",
      depois: { tipo: "seguir", prox: "video_meio" },
    },
    video_inicio: { video: "midia/canva-inicio.mp4", depois: { tipo: "seguir", prox: "abertura" } },
    video_meio: { video: "midia/canva-meio.mp4", depois: { tipo: "seguir", prox: "q2" } },
    video_fim: { video: "midia/canva-fim.mp4", depois: { tipo: "seguir", prox: "fecho" } },
    // Pergunta 2: tempo disponível
    q2: {
      imgs: ["vid:v10-chuva", "un-cafe-azul", "un-gratidao-papel"],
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
      imgs: ["vid:v14-yoga", "canva-01", "un-deitada-sono"],
      cartao: "2 minutos chegam",
      depois: { tipo: "seguir", prox: "mecanismo" },
    },
    tempo_5: {
      imgs: ["vid:v13-cha", "canva-02", "un-cha-banco"],
      cartao: "5 minutos completos",
      depois: { tipo: "seguir", prox: "mecanismo" },
    },
    tempo_10: {
      imgs: ["vid:v02-respira", "canva-03", "un-cafe-janela"],
      cartao: "10 minutos, duas fichas",
      depois: { tipo: "seguir", prox: "mecanismo" },
    },
    mecanismo: {
      imgs: ["vid:v03-respira", "canva-04", "ia-03"],
      cartao: "Uma ficha, um momento",
      depois: { tipo: "seguir", prox: "uso" },
    },
    uso: {
      imgs: ["vid:v07-cha", "un-caderno-escrita", "un-caderno-janela"],
      depois: { tipo: "seguir", prox: "q3" },
    },
    // Pergunta 3: por onde começar
    q3: {
      imgs: ["vid:v06-sono", "canva-01", "un-pescoco-pausa"],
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
      imgs: ["vid:v14-yoga", "canva-02", "un-mao-pescoco"],
      cartao: "Fichas do corpo",
      depois: { tipo: "seguir", prox: "fichas" },
    },
    formato_emocoes: {
      imgs: ["vid:v11-diario", "canva-03", "ia-04"],
      cartao: "Fichas de emoções",
      depois: { tipo: "seguir", prox: "fichas" },
    },
    formato_sono: {
      imgs: ["vid:v05-sono", "canva-04", "un-vinho-cama"],
      cartao: "Fichas de sono",
      depois: { tipo: "seguir", prox: "fichas" },
    },
    fichas: {
      imgs: ["vid:v08-velas", "canva-01", "un-cafe-azul"],
      cartao: "48 fichas",
      depois: { tipo: "seguir", prox: "categorias" },
    },
    categorias: {
      imgs: ["vid:v10-chuva", "canva-02", "ia-02"],
      depois: { tipo: "seguir", prox: "bonus" },
    },
    bonus: {
      imgs: ["vid:v12-conforto", "canva-03", "un-gratidao-papel"],
      cartao: "Bónus incluído",
      depois: { tipo: "seguir", prox: "q4" },
    },
    // Pergunta 4: quando começar
    q4: {
      imgs: ["vid:v03-respira", "un-deitada-sono", "un-cha-banco"],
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
      imgs: ["vid:v01-ombros", "canva-04", "ia-01"],
      cartao: "Começa hoje",
      depois: { tipo: "seguir", prox: "para_quem" },
    },
    inicio_semana: {
      imgs: ["vid:v13-cha", "canva-01", "un-cafe-janela"],
      cartao: "Uma ficha por dia",
      depois: { tipo: "seguir", prox: "para_quem" },
    },
    inicio_depois: {
      imgs: ["vid:v06-sono", "un-caderno-escrita", "un-caderno-janela"],
      cartao: "No teu ritmo",
      depois: { tipo: "seguir", prox: "para_quem" },
    },
    para_quem: {
      imgs: ["vid:v04-estresse", "un-pescoco-pausa", "ia-03"],
      depois: { tipo: "seguir", prox: "video_fim" },
    },
    fecho: {
      imgs: ["vid:v12-conforto", "canva-02", "ia-01"],
      nome: true,
      cartao: "O teu guia",
      depois: { tipo: "cta", titulo: "{nome}, começa pela ficha que fala com o teu dia", botao: "Quero as 48 fichas", pequeno: "Garantia de 14 dias" },
    },
  },
};
