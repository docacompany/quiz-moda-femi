export function pushDataLayerEvent(config, answers) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: config.gtmEvent,
    quiz_id: config.quizId,
    quiz_nome: config.quizName,
    origem: config.origin,
    lead_nome: answers.nome,
    lead_whatsapp: answers.whatsapp,
    instagram_empresa: answers.instagram_empresa,
    faturamento_mensal: answers.faturamento_mensal,
    maior_desafio_comercial: answers.maior_desafio_comercial,
    timestamp: new Date().toISOString(),
  });
}
