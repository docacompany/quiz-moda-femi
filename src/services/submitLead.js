export async function submitLead(config, answers) {
  const payload = {
    quiz_id: config.quizId,
    quiz_nome: config.quizName,
    origem: config.origin,
    evento: config.webhookEvent,
    ...answers,
    pagina: config.page,
    timestamp: new Date().toISOString(),
    user_agent: navigator.userAgent,
    url_origem: window.location.href,
  };

  const response = await fetch(config.webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Webhook returned ${response.status}`);
  }

  return payload;
}
