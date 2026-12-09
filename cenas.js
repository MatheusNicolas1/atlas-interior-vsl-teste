// VSL interativa · Atlas Interior (PT-PT, tratamento "tu").
// Narração: Raquel (OmniVoice, velocidade 1,1), um arquivo por cena em audio/<id>.mp3 e audio/<id>.json.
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
    pergunta: {
      imgs: ["ia-03", "usr-02", "pexels-37663846"],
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
      depois: { tipo: "seguir", prox: "apresentacao" },
    },
    cabeca: {
      imgs: ["prod-009", "prod-010", "pexels-38894730"],
      depois: { tipo: "seguir", prox: "apresentacao" },
    },
    limites: {
      imgs: ["usr-04", "pexels-3975588", "ia-04"],
      depois: { tipo: "seguir", prox: "apresentacao" },
    },
    apresentacao: {
      imgs: ["prod-000", "prod-001", "ia-01"],
      depois: { tipo: "seguir", prox: "problema" },
    },
    problema: {
      imgs: ["usr-05", "pexels-4498296", "prod-003"],
      depois: { tipo: "seguir", prox: "mecanismo" },
    },
    mecanismo: {
      imgs: ["prod-005", "prod-006", "pexels-6144299"],
      depois: { tipo: "seguir", prox: "uso" },
    },
    uso: {
      imgs: ["usr-06", "pexels-7445026", "ia-02"],
      depois: { tipo: "seguir", prox: "fichas" },
    },
    fichas: {
      imgs: ["prod-007", "prod-009", "prod-010", "prod-022", "prod-023"],
      depois: { tipo: "seguir", prox: "categorias" },
    },
    categorias: {
      imgs: ["prod-003", "prod-005", "usr-07", "pexels-8455696"],
      depois: { tipo: "seguir", prox: "bonus" },
    },
    bonus: {
      imgs: ["prod-112", "prod-115", "prod-116", "usr-08", "pexels-9031621"],
      depois: { tipo: "seguir", prox: "preco" },
    },
    preco: {
      imgs: ["ia-04", "usr-09", "pexels-30481063"],
      depois: { tipo: "seguir", prox: "garantia" },
    },
    garantia: {
      imgs: ["prod-006", "prod-001", "pexels-37663846"],
      depois: { tipo: "seguir", prox: "para_quem" },
    },
    para_quem: {
      imgs: ["prod-006", "usr-09", "pexels-9031621"],
      depois: { tipo: "seguir", prox: "fecho" },
    },
    fecho: {
      imgs: ["prod-000", "ia-01", "ia-03"],
      depois: { tipo: "cta", titulo: "{nome}, o teu guia está pronto", botao: "Quero as 48 fichas" },
    },
  },
};
