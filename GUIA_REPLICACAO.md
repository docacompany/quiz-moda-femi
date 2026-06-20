# Guia de Replicacao do Template de Quiz Doca Company

Este guia explica como replicar o quiz atual da Doca Company para novos nichos, mantendo a mesma base tecnica, visual premium, integracao com N8N, Google Tag Manager e pagina de obrigado interna.

O objetivo e permitir que novos quizzes sejam criados alterando principalmente o arquivo:

```txt
src/config/quiz.config.js
```

---

## 1. Visao geral do template

Este projeto e um template de quiz de captacao de leads construido com:

- Vite
- React
- Tailwind CSS
- JavaScript
- Google Tag Manager
- Webhook N8N
- Pagina de obrigado interna

O quiz atual foi criado para o nicho de frutas congeladas.

Configuracao atual:

```js
quizId: 'frutas_congeladas'
quizName: 'Diagnostico Doca - Frutas Congeladas'
origin: 'quiz_doca_frutas_congeladas'
page: 'quiz_frutas_congeladas'
gtmEvent: 'quiz_frutas_congeladas_concluido'
webhookEvent: 'lead_quiz_concluido'
```

A ideia do template e simples:

1. O usuario acessa a tela inicial.
2. Clica para comecar o diagnostico.
3. Responde uma pergunta por vez.
4. As respostas sao validadas.
5. O lead e enviado para o webhook N8N.
6. Se o envio for bem-sucedido, o evento e disparado no Data Layer.
7. O usuario ve a pagina de obrigado interna com resumo das respostas.

---

## 2. Como clonar o projeto para um novo nicho

Fluxo recomendado:

1. Duplique a pasta do projeto atual.
2. Renomeie a nova pasta com o nome do nicho.
3. Abra o projeto duplicado.
4. Altere principalmente `src/config/quiz.config.js`.
5. Ajuste elementos visuais do nicho em `src/components/FloatingFruits.jsx`, se necessario.
6. Rode localmente.
7. Teste envio para N8N.
8. Teste evento no GTM.
9. Rode build.
10. Publique na Vercel.

Exemplos de nomes de pasta:

```txt
quiz-frutas-congeladas
quiz-odontologia
quiz-moda-feminina
quiz-contabilidade
```

---

## 3. Estrutura principal de arquivos

Estrutura principal do projeto:

```txt
quiz-f-congeladas/
|-- index.html
|-- package.json
|-- postcss.config.js
|-- tailwind.config.js
|-- vite.config.js
|-- GUIA_REPLICACAO.md
`-- src/
    |-- App.jsx
    |-- main.jsx
    |-- styles.css
    |-- components/
    |   |-- FloatingFruits.jsx
    |   |-- LoadingState.jsx
    |   |-- OptionButton.jsx
    |   |-- ProgressBar.jsx
    |   |-- QuizContainer.jsx
    |   |-- QuizStep.jsx
    |   |-- StartScreen.jsx
    |   |-- TextInputStep.jsx
    |   `-- ThankYouPage.jsx
    |-- config/
    |   `-- quiz.config.js
    |-- services/
    |   `-- submitLead.js
    `-- utils/
        |-- formatPhone.js
        |-- pushDataLayerEvent.js
        `-- validateAnswer.js
```

Arquivos mais importantes para replicacao:

```txt
src/config/quiz.config.js
src/components/FloatingFruits.jsx
index.html
```

---

## 4. Arquivo principal de configuracao: src/config/quiz.config.js

Este e o arquivo mais importante do template.

Ele concentra:

- identificador do quiz
- nome do quiz
- origem
- pagina
- webhook
- evento do GTM
- cores
- textos da tela inicial
- mensagens de validacao
- progresso visual
- perguntas
- opcoes
- textos da pagina de obrigado

Exemplo atual:

```js
export const quizConfig = {
  quizId: 'frutas_congeladas',
  quizName: 'Diagnostico Doca - Frutas Congeladas',
  origin: 'quiz_doca_frutas_congeladas',
  page: 'quiz_frutas_congeladas',
  webhookUrl: 'https://nnwb.docacompany.com.br/webhook/72a6bbcd-3c50-421d-98db-6e6d3891e440',
  webhookEvent: 'lead_quiz_concluido',
  gtmEvent: 'quiz_frutas_congeladas_concluido',
  start: {
    badge: 'DIAGNOSTICO DOCA',
    headline: 'Somos a ultima assessoria de trafego pago que sua empresa de frutas congeladas vai precisar contratar.',
    highlights: ['ultima assessoria de trafego pago', 'frutas congeladas'],
    subheadline:
      'Responda algumas perguntas rapidas para entender mais sobre o momento atual do seu negocio e encontrar o melhor direcionamento.',
    button: 'Comecar diagnostico',
  },
  steps: [],
  thankYou: {},
};
```

---

## 5. Campos obrigatorios para alterar em cada novo nicho

Ao criar um novo quiz, sempre revise estes campos:

```js
quizId
quizName
origin
page
webhookUrl
webhookEvent
gtmEvent
start.badge
start.headline
start.highlights
start.subheadline
start.button
steps
thankYou.title
thankYou.summaryTitle
thankYou.finalMessage
```

Exemplo atual, frutas congeladas:

```js
quizId: 'frutas_congeladas'
quizName: 'Diagnostico Doca - Frutas Congeladas'
origin: 'quiz_doca_frutas_congeladas'
page: 'quiz_frutas_congeladas'
gtmEvent: 'quiz_frutas_congeladas_concluido'
webhookEvent: 'lead_quiz_concluido'
```

Exemplo ficticio, odontologia:

```js
quizId: 'odontologia'
quizName: 'Diagnostico Doca - Odontologia'
origin: 'quiz_doca_odontologia'
page: 'quiz_odontologia'
gtmEvent: 'quiz_odontologia_concluido'
webhookEvent: 'lead_quiz_concluido'
```

Exemplo ficticio, moda feminina:

```js
quizId: 'moda_feminina'
quizName: 'Diagnostico Doca - Moda Feminina'
origin: 'quiz_doca_moda_feminina'
page: 'quiz_moda_feminina'
gtmEvent: 'quiz_moda_feminina_concluido'
webhookEvent: 'lead_quiz_concluido'
```

Exemplo ficticio, contabilidade:

```js
quizId: 'contabilidade'
quizName: 'Diagnostico Doca - Contabilidade'
origin: 'quiz_doca_contabilidade'
page: 'quiz_contabilidade'
gtmEvent: 'quiz_contabilidade_concluido'
webhookEvent: 'lead_quiz_concluido'
```

---

## 6. Como alterar perguntas e opcoes

As perguntas ficam no array:

```js
steps: []
```

Cada pergunta segue este formato:

```js
{
  id: 'principal_canal_vendas',
  label: 'Principal canal de vendas',
  question: 'Qual o principal canal de vendas da sua empresa?',
  type: 'single_choice',
  required: true,
  options: ['Indicacao', 'Representantes', 'Instagram & WhatsApp', 'Trafego Pago'],
}
```

Tipos usados atualmente:

```txt
single_choice
text
phone
```

Pergunta de escolha unica:

```js
{
  id: 'maior_desafio_comercial',
  label: 'Maior desafio comercial',
  question: 'Qual o maior desafio comercial hoje?',
  type: 'single_choice',
  required: true,
  options: [
    'Gerar mais oportunidades de vendas',
    'Gerar oportunidades mais qualificadas',
    'Vender com mais constancia',
  ],
}
```

Campo de texto:

```js
{
  id: 'nome',
  label: 'Nome',
  question: 'Qual o seu nome?',
  type: 'text',
  required: true,
  placeholder: 'Digite seu nome',
}
```

Campo de telefone:

```js
{
  id: 'whatsapp',
  label: 'WhatsApp',
  question: 'Qual o seu WhatsApp?',
  type: 'phone',
  required: true,
  placeholder: '(00) 00000-0000',
}
```

Campo de Instagram com normalizacao:

```js
{
  id: 'instagram_empresa',
  label: 'Instagram da empresa',
  question: 'Qual o Instagram da empresa?',
  type: 'text',
  required: true,
  placeholder: '@suaempresa',
  normalize: 'instagram',
}
```

Importante:

- O `id` vira o nome do campo enviado para o N8N.
- O `label` aparece no resumo da pagina de obrigado.
- O `question` aparece como pergunta para o usuario.
- O `required: true` ativa validacao obrigatoria.

---

## 7. Como alterar headline, subheadline e tela inicial

A tela inicial e configurada em:

```js
start: {
  badge: '',
  headline: '',
  highlights: [],
  subheadline: '',
  button: '',
}
```

Exemplo atual:

```js
start: {
  badge: 'DIAGNOSTICO DOCA',
  headline: 'Somos a ultima assessoria de trafego pago que sua empresa de frutas congeladas vai precisar contratar.',
  highlights: ['ultima assessoria de trafego pago', 'frutas congeladas'],
  subheadline:
    'Responda algumas perguntas rapidas para entender mais sobre o momento atual do seu negocio e encontrar o melhor direcionamento.',
  button: 'Comecar diagnostico',
}
```

Para destacar partes da headline, inclua os trechos exatos em `highlights`.

Exemplo para odontologia:

```js
headline: 'Somos a ultima assessoria de trafego pago que sua clinica odontologica vai precisar contratar.',
highlights: ['ultima assessoria de trafego pago', 'clinica odontologica'],
```

---

## 8. Como alterar webhook/N8N

O webhook fica em:

```js
webhookUrl: 'https://...'
```

Arquivo que faz o envio:

```txt
src/services/submitLead.js
```

Funcao:

```js
submitLead(config, answers)
```

Formato enviado para o N8N:

```js
{
  quiz_id: config.quizId,
  quiz_nome: config.quizName,
  origem: config.origin,
  evento: config.webhookEvent,
  ...answers,
  pagina: config.page,
  timestamp: new Date().toISOString(),
  user_agent: navigator.userAgent,
  url_origem: window.location.href,
}
```

Para outro nicho, altere apenas:

```js
webhookUrl
webhookEvent
quizId
quizName
origin
page
steps
```

Se o mesmo fluxo N8N for usado para todos os quizzes, pode manter o mesmo `webhookUrl`.

Se cada nicho tiver um workflow proprio, use uma URL diferente.

---

## 9. Como alterar evento do Google Tag Manager

O evento personalizado fica em:

```js
gtmEvent: 'quiz_frutas_congeladas_concluido'
```

Exemplos:

```js
gtmEvent: 'quiz_odontologia_concluido'
gtmEvent: 'quiz_moda_feminina_concluido'
gtmEvent: 'quiz_contabilidade_concluido'
```

O ID do GTM fica no `index.html`.

ID atual:

```txt
GTM-TG6JK7S8
```

Altere o ID do GTM somente se o novo projeto usar outro container.

---

## 10. Como funciona o dataLayer.push

Arquivo:

```txt
src/utils/pushDataLayerEvent.js
```

Funcao:

```js
pushDataLayerEvent(config, answers)
```

Payload atual:

```js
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
```

Quando dispara:

- Somente depois do webhook responder com sucesso.
- Nao dispara se o N8N falhar.
- Nao dispara duplicado, pois `App.jsx` usa `eventPushedRef`.

Protecao contra duplicidade em `App.jsx`:

```js
if (!eventPushedRef.current) {
  pushDataLayerEvent(quizConfig, nextAnswers);
  eventPushedRef.current = true;
}
```

---

## 11. Como configurar o acionador no GTM

No Google Tag Manager:

1. Abra o container correto.
2. Va em `Acionadores`.
3. Crie um novo acionador.
4. Escolha `Evento personalizado`.
5. No nome do evento, use exatamente o valor de `gtmEvent`.

Exemplo atual:

```txt
quiz_frutas_congeladas_concluido
```

Exemplos para outros nichos:

```txt
quiz_odontologia_concluido
quiz_moda_feminina_concluido
quiz_contabilidade_concluido
```

Depois:

1. Associe esse acionador a tag desejada.
2. Teste no modo Preview do GTM.
3. Conclua o quiz.
4. Confirme se o evento aparece no DebugView/Preview.

---

## 12. Como funciona a pagina de obrigado interna

Componente:

```txt
src/components/ThankYouPage.jsx
```

A pagina de obrigado e interna.

Nao existe redirecionamento externo.

Fluxo:

1. Usuario termina o quiz.
2. App envia dados para o webhook.
3. Webhook responde com sucesso.
4. App dispara evento no Data Layer.
5. App muda a tela para `THANK_YOU`.

Texto principal vem de:

```js
thankYou.title
```

Titulo do resumo vem de:

```js
thankYou.summaryTitle
```

Mensagem final vem de:

```js
thankYou.finalMessage
```

---

## 13. Como alterar o resumo das respostas

O resumo da pagina de obrigado e gerado automaticamente com base em:

```js
config.steps
```

O componente percorre todas as perguntas:

```js
config.steps.map((step) => ...)
```

Para cada pergunta, ele exibe:

- `step.label`
- `answers[step.id]`

Portanto, para alterar o resumo:

1. Ajuste o `label` de cada pergunta em `steps`.
2. Ajuste o `id` com cuidado, pois ele tambem muda o campo enviado para o N8N.
3. Remova perguntas do array se nao quiser que aparecam.
4. Adicione perguntas no array se quiser incluir no resumo.

Exemplo:

```js
{
  id: 'faturamento_mensal',
  label: 'Faturamento mensal',
  question: 'Qual a media de faturamento mensal da empresa?',
  type: 'single_choice',
  required: true,
  options: ['Ate 50 mil', '50 a 100 mil', 'Mais de 100 mil'],
}
```

No resumo aparecera:

```txt
Faturamento mensal
Resposta escolhida pelo lead
```

---

## 14. Como alterar os elementos visuais e animacoes do nicho

Arquivo:

```txt
src/components/FloatingFruits.jsx
```

No quiz atual, esse componente cria:

- morangos
- abacaxis
- frutas vermelhas
- cristais de gelo
- folhas
- particulas frias

Os elementos sao SVG inline, sem assets externos.

O movimento usa:

```js
requestAnimationFrame
```

Cada objeto animado tem configuracoes como:

```js
{
  id: 'strawberry-top',
  type: 'strawberry',
  xRatio: 0.82,
  yRatio: 0.1,
  vx: -32,
  vy: 22,
  size: 112,
  rotation: -8,
  rotationSpeed: 2.8,
  opacity: 0.78,
  blur: 0,
  depth: 'crisp',
}
```

Para outro nicho:

1. Troque os SVGs por elementos do novo mercado.
2. Ajuste `fruitComponents`.
3. Ajuste `desktopFruitConfig`.
4. Ajuste `mobileFruitConfig`.
5. Mantenha `pointer-events: none`.
6. Mantenha os elementos atras do conteudo.

Exemplos:

Odontologia:

- dentes abstratos
- brilho clinico
- formas circulares suaves
- linhas finas premium

Moda feminina:

- tecidos abstratos
- silhuetas elegantes
- cabides minimalistas
- brilhos sutis

Contabilidade:

- formas geometricas
- graficos abstratos
- documentos premium
- linhas discretas

Evite:

- emojis
- imagens infantis
- elementos grandes sobre a headline
- excesso de cores
- movimento rapido demais

---

## 15. Arquivos que podem ser alterados com seguranca

Arquivos normalmente seguros para replicacao:

```txt
src/config/quiz.config.js
src/components/FloatingFruits.jsx
src/styles.css
tailwind.config.js
index.html
```

Use estes arquivos para alterar:

- nicho
- textos
- perguntas
- opcoes
- webhook
- evento GTM
- visual de fundo
- cores
- titulo da pagina
- description
- ID do GTM, se necessario

---

## 16. Arquivos que nao devem ser mexidos sem necessidade

Evite alterar em replicacoes simples:

```txt
src/App.jsx
src/services/submitLead.js
src/utils/formatPhone.js
src/utils/validateAnswer.js
src/utils/pushDataLayerEvent.js
src/components/QuizContainer.jsx
src/components/QuizStep.jsx
src/components/OptionButton.jsx
src/components/TextInputStep.jsx
src/components/ProgressBar.jsx
src/components/LoadingState.jsx
src/components/ThankYouPage.jsx
src/components/StartScreen.jsx
```

Esses arquivos fazem parte da logica base:

- controle de etapas
- avancar e voltar
- validacao
- mascara de telefone
- envio para webhook
- controle de loading
- erro de envio
- disparo do Data Layer
- pagina de obrigado
- barra de progresso
- componentes base do quiz

So altere se houver uma mudanca real de produto ou UX.

---

## 17. Padrao recomendado de nomes

Use nomes consistentes e sem espacos.

Padrao recomendado:

```txt
quizId: nome_do_nicho
quizName: Diagnostico Doca - Nome do Nicho
origin: quiz_doca_nome_do_nicho
page: quiz_nome_do_nicho
gtmEvent: quiz_nome_do_nicho_concluido
webhookEvent: lead_quiz_concluido
```

Exemplo atual:

```js
quizId: 'frutas_congeladas'
quizName: 'Diagnostico Doca - Frutas Congeladas'
origin: 'quiz_doca_frutas_congeladas'
page: 'quiz_frutas_congeladas'
gtmEvent: 'quiz_frutas_congeladas_concluido'
webhookEvent: 'lead_quiz_concluido'
```

Exemplos ficticios:

```js
gtmEvent: 'quiz_odontologia_concluido'
gtmEvent: 'quiz_moda_feminina_concluido'
gtmEvent: 'quiz_contabilidade_concluido'
```

Para IDs de perguntas, use snake_case:

```txt
tipo_empresa
principal_canal_vendas
maior_desafio_comercial
faturamento_mensal
```

---

## 18. Checklist antes de publicar

Antes de publicar um novo quiz, confirme:

- [ ] Alterei `quizId`
- [ ] Alterei `quizName`
- [ ] Alterei `origin`
- [ ] Alterei `page`
- [ ] Alterei `gtmEvent`
- [ ] Alterei `headline`
- [ ] Alterei `subheadline`
- [ ] Alterei os destaques em `start.highlights`
- [ ] Alterei perguntas
- [ ] Alterei opcoes
- [ ] Revisei labels do resumo
- [ ] Revisei webhook
- [ ] Testei envio para N8N
- [ ] Testei evento no modo Preview do GTM
- [ ] Testei pagina de obrigado
- [ ] Testei resumo das respostas
- [ ] Testei mascara de WhatsApp
- [ ] Testei validacoes obrigatorias
- [ ] Testei desktop
- [ ] Testei mobile
- [ ] Rodei `npm run build`
- [ ] Publiquei na Vercel
- [ ] Configurei subdominio
- [ ] Testei o dominio final publicado

---

## 19. Comandos do projeto

Instalar dependencias:

```bash
npm install
```

Rodar localmente:

```bash
npm run dev
```

Rodar em porta especifica:

```bash
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Gerar build de producao:

```bash
npm run build
```

Visualizar build:

```bash
npm run preview
```

No Windows/PowerShell, se `npm` for bloqueado pela politica de execucao, use:

```bash
npm.cmd install
npm.cmd run dev
npm.cmd run build
```

Scripts atuais do `package.json`:

```json
{
  "dev": "vite --host 127.0.0.1",
  "build": "vite build",
  "preview": "vite preview --host 127.0.0.1"
}
```

---

## 20. Publicacao na Vercel com subdominio

Fluxo recomendado:

1. Suba o projeto para um repositorio Git.
2. Acesse a Vercel.
3. Importe o repositorio.
4. Framework Preset: `Vite`.
5. Build Command:

```bash
npm run build
```

6. Output Directory:

```txt
dist
```

7. Publique o projeto.
8. Configure o dominio ou subdominio.

Exemplos de subdominios:

```txt
frutas-congeladas.docacompany.com.br
odontologia.docacompany.com.br
moda-feminina.docacompany.com.br
contabilidade.docacompany.com.br
```

Depois de publicar:

1. Abra o dominio final.
2. Responda o quiz completo.
3. Confirme recebimento no N8N.
4. Confirme evento no GTM Preview.
5. Confirme pagina de obrigado.
6. Confirme resumo das respostas.

---

## Observacao final

Para replicacoes simples, o fluxo ideal e:

1. Alterar `src/config/quiz.config.js`.
2. Alterar visual do nicho em `src/components/FloatingFruits.jsx`, se necessario.
3. Testar localmente.
4. Testar N8N.
5. Testar GTM.
6. Publicar na Vercel.

Evite mexer na logica base se o objetivo for apenas criar um novo quiz com outro nicho.
