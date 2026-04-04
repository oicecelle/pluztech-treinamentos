export const M4 = {
  '4-1': {
    modulo_titulo: 'Automações e IA',
    titulo: 'O que é automação e como ela funciona',
    video_url: '',
    conteudo: `
## Automação na prática

Automação é quando uma ação acontece automaticamente, sem intervenção humana, quando uma condição é atendida. Na Pluz Tech, usamos automações para tornar o processo mais eficiente — mas nunca para substituir o atendimento humano onde ele importa.

### Exemplos de automações que a Pluz Tech usa:

**Qualificação de leads fora do horário:**
Quando um lead manda mensagem às 23h e a assistente não está disponível, um fluxo automático coleta: nome, interesse, se já fez o procedimento. Quando você entra às 10h, já tem contexto.

**Confirmação de consultas:**
24h antes do agendamento, uma mensagem automática é enviada lembrando a paciente do horário.

**Reativação de inativos:**
Pacientes que não voltaram há X meses recebem uma mensagem automática com uma oferta ou convite para retorno.

> **Automação cuida do previsível. Você cuida do humano.**

## Como os fluxos funcionam

Um fluxo automático funciona assim:

1. **Gatilho:** algo acontece (lead manda mensagem, data de agendamento se aproxima, etc.)
2. **Condição:** o sistema verifica uma regra (é fora do horário? É a primeira mensagem?)
3. **Ação:** o sistema faz algo (envia mensagem, aplica etiqueta, notifica suporte)

## 📋 Exemplo real — Fluxo de qualificação

Às 22h, a Juliana manda: "Oi, quero informações sobre botox."

O fluxo automático responde automaticamente:
> "Oii Juliana! 🤎 Obrigada pelo seu contato! Nossos atendentes retornam em horário comercial. Para agilizar, me conta: você já fez botox antes?"

Juliana responde: "Não, seria a primeira vez."

O sistema registra: lead novo, interesse em botox, nunca realizou o procedimento.

Às 10h do dia seguinte, você abre a conversa e já sabe exatamente quem é a Juliana e o que ela quer.

## 💡 Dica prática

Quando você abrir uma conversa que passou por fluxo automático, leia o histórico completo antes de responder. Não repita perguntas que o fluxo já fez. A cliente vai achar que você não leu.

## ⚠️ Atenção

Automação não substitui atenção. Se a mensagem automática chegou errada, ou a cliente ficou sem resposta por mais tempo que o esperado, é você que vai resolver a situação com empatia.

## Resumo
- Automação cuida do previsível (qualificação, confirmações, reativações)
- Fluxos: gatilho → condição → ação
- Ao abrir uma conversa pós-automação, leia o histórico para não repetir perguntas
- Automação apoia, você resolve o humano
`
  },
  '4-2': {
    modulo_titulo: 'Automações e IA',
    titulo: 'O que a IA faz bem e o que ela não faz',
    video_url: '',
    conteudo: `
## Conhecer os limites da IA é poder usá-la melhor

A IA (Inteligência Artificial) é uma ferramenta poderosa — mas tem limitações bem definidas. Quando você entende o que ela faz bem e o que ela não faz, você usa de forma mais inteligente.

## O que a IA faz bem

### Processamento de padrões
A IA consegue identificar que uma mensagem "quanto custa o botox?" é sobre preço do procedimento X e vai sugerir a resposta correta de preço — rapidamente.

### Consistência
A IA não tem um dia ruim. A sugestão que ela dá às 10h da manhã tem o mesmo nível de qualidade que a sugestão às 17h. Você, ser humano, vai variar — por isso o copiloto é um apoio valioso nas horas de cansaço.

### Volume
A IA consegue "processar" dezenas de conversas simultaneamente para sugerir respostas. Você não consegue — mas com a IA te apoiando, você consegue atender mais conversas com mais qualidade.

### Memória de contexto
Com os scripts e informações da clínica bem cadastrados, o copiloto "lembra" de detalhes que você poderia esquecer — preço de um procedimento específico, o nome do profissional que realiza cada técnica.

## O que a IA não faz bem

### Empatia genuína
A IA pode gerar texto empático — mas não sente empatia. Uma cliente que manda mensagem chorando porque está insatisfeita com um resultado precisa de você, não de uma resposta gerada automaticamente.

### Julgamento em situações novas
Quando aparece uma situação não prevista em nenhum script, a IA não sabe o que fazer. Você usa bom senso.

### Perceber o não-dito
Uma cliente que está hesitante mas não diz exatamente por quê — você percebe pelo ritmo da conversa, pelas respostas vagas. A IA não percebe isso.

### Tomar decisões éticas
"Devo dar desconto para essa cliente?" A IA não pode decidir isso. Você (ou a supervisão) decide.

## 📋 Exemplo real — Onde o copiloto falha

Uma cliente mandou: "Tô muito mal, fiz o procedimento e meu rosto ficou estranho."

O copiloto sugeriu uma resposta padrão sobre agendamento de retorno.

Mas a mensagem claramente era de sofrimento e preocupação. A resposta certa era primeiro acolher: "Oi [nome], que pena saber disso. Me conta o que aconteceu para eu entender melhor e acionar a profissional 🤎"

**O copiloto viu a palavra "retorno" e sugeriu protocolo. Você viu uma pessoa precisando de apoio.**

## 💡 Dica prática

Use o copiloto para informações objetivas (preços, procedimentos, disponibilidade). Para conversas emocionalmente carregadas, confie mais em você do que no copiloto.

## ⚠️ Atenção

Nunca use a sugestão do copiloto em conversas de crise, reclamação grave ou situação delicada sem adaptar completamente para o tom humano e empático.

## Resumo
- IA faz bem: padrões, consistência, volume, memória de contexto
- IA não faz: empatia genuína, julgamento em situações novas, perceber o não-dito
- Use copiloto para objetivos (preços, procedimentos) e seu julgamento para o humano
- Em crises e situações delicadas, adapte sempre — não use a sugestão pura
`
  },
  '4-3': {
    modulo_titulo: 'Automações e IA',
    titulo: 'Gatilhos e fluxos automáticos',
    video_url: '',
    conteudo: `
## O que é um gatilho

Gatilho é o evento que "dispara" uma automação. Sem gatilho, nada acontece. O gatilho é sempre uma condição que, quando atendida, aciona o fluxo.

### Exemplos de gatilhos na Pluz Tech:

- **Mensagem recebida fora do horário de atendimento** → aciona fluxo de qualificação automática
- **Agendamento confirmado** → aciona mensagem de confirmação
- **24h antes do procedimento** → aciona lembrete automático
- **7 dias sem resposta do lead** → aciona follow-up automático
- **Paciente inativo há 60 dias** → aciona fluxo de reativação

## Tipos de fluxos que você vai encontrar

### Fluxo de primeiro contato (fora do horário)
Recebe o lead, coleta informações básicas e avisa que será atendido em horário comercial.

### Fluxo de confirmação de consulta
Enviado automaticamente quando o agendamento é feito. Confirma data, hora, endereço, preparativos.

### Fluxo de lembrete
24h (ou 2h) antes do procedimento, lembra a paciente.

### Fluxo de pós-procedimento
Enviado após o procedimento para verificar satisfação e abrir caminho para retorno.

### Fluxo de reativação
Para pacientes inativos — convite para voltar com uma oferta ou mensagem personalizada.

> **Você não configura esses fluxos — eles já estão rodando. Mas você precisa saber que existem para não criar confusão com o atendimento humano.**

## 📋 Exemplo real — Confusão de fluxo e atendimento humano

Uma cliente havia conversado com o fluxo automático à noite e confirmado interesse. De manhã, a assistente entrou na conversa e perguntou: "Oii! Em que posso te ajudar?"

A cliente ficou confusa: "Não foi você que me atendeu ontem?"

**A assistente não leu o histórico antes de responder.** Isso gerou desconfiança — a cliente achou que estava falando com outra pessoa ou um robô que não tinha memória.

Sempre leia o histórico antes de responder. Sempre.

## 💡 Dica prática

Quando você abrir uma conversa e ver que o fluxo automático já coletou informações (nome, interesse, histórico de procedimentos), use essas informações na sua primeira mensagem: "Oii [nome]! Vi aqui que você tem interesse em [procedimento], que ótimo! 🤎"

## ⚠️ Atenção

Nunca ignore informações coletadas pelo fluxo automático. Elas existem para você. Usar elas é respeitar o tempo que a cliente já dedicou a responder.

## Resumo
- Gatilho é o evento que dispara uma automação
- Fluxos existentes: primeiro contato, confirmação, lembrete, pós-procedimento, reativação
- Você não configura fluxos — mas precisa saber que existem
- Sempre leia o histórico antes de responder para não contradizer o fluxo
`
  },
  '4-4': {
    modulo_titulo: 'Automações e IA',
    titulo: 'Copiloto — sugestão de resposta em tempo real',
    video_url: '',
    conteudo: `
## Como funciona o copiloto na prática

O copiloto fica disponível no painel lateral do Chatwoot. Quando você está com uma conversa aberta, ele analisa:
- As últimas mensagens trocadas
- O perfil e scripts da clínica
- O histórico da conversa
- O que a cliente acabou de enviar

Com base nisso, ele gera uma sugestão de resposta que você pode usar como ponto de partida.

## O fluxo correto de uso

1. Cliente envia mensagem
2. Você lê a mensagem com atenção
3. Você olha a sugestão do copiloto
4. Você avalia: a sugestão está correta? Está no tom certo? Tem o nome certo?
5. Se sim, adapta levemente (personaliza com o nome, ajusta o tom)
6. Copia para o WhatsApp Web
7. Lê de novo antes de enviar
8. Envia

> **São 8 passos — não 3 (recebeu, copiou, enviou). O processo tem intenção.**

## Quando o copiloto ajuda muito

- Perguntas sobre preços e procedimentos (informações objetivas)
- Respostas de confirmação de agendamento
- Respostas a dúvidas recorrentes (o que é botox, qual é a diferença entre X e Y)
- Fechamento de conversa com próximos passos

## Quando o copiloto ajuda menos

- Clientes em situação de crise ou insatisfação
- Conversas emocionalmente carregadas
- Situações fora do script (pedidos incomuns, perguntas específicas sobre condição médica)
- Quando o contexto da conversa é muito específico

## 📋 Exemplo real — A mensagem interna enviada para cliente

A Marcelle enviou uma mensagem para a assistente explicando como usar o copiloto: "O copiloto vai te sugerir respostas, você precisa avaliar antes de enviar — não manda sem ler."

A assistente estava com várias conversas abertas. Ela confundiu a aba e copiou essa mensagem da Marcelle diretamente para o WhatsApp de uma cliente.

A cliente recebeu: "O copiloto vai te sugerir respostas, você precisa avaliar antes de enviar — não manda sem ler."

Silêncio. Confusão. Constrangimento.

**Leia o que você vai enviar. Sempre. Independente de onde veio.**

## 💡 Dica prática

Antes de colar qualquer mensagem no WhatsApp Web, leia uma vez completa. Parece óbvio — mas quando você está atendendo 5 conversas ao mesmo tempo, é fácil se distrair.

## ⚠️ Atenção

Se o copiloto sugerir algo com informações desatualizadas (preço errado, profissional diferente), não envie. Corrija ou consulte o suporte. A culpa de enviar informação errada é sua, não do copiloto.

## Resumo
- Copiloto analisa conversa e gera sugestão de resposta em tempo real
- Fluxo correto: recebe → lê → vê sugestão → avalia → adapta → copia → lê de novo → envia
- Copiloto ajuda muito em respostas objetivas; ajuda menos em situações emocionais
- Nunca envie qualquer mensagem sem ler primeiro
`
  },
  '4-5': {
    modulo_titulo: 'Automações e IA',
    titulo: 'Você + IA: o melhor dos dois mundos',
    video_url: '',
    conteudo: `
## A combinação perfeita

A Pluz Tech não é uma empresa de tecnologia que usa humanos como fallback. Nem é uma empresa de atendimento humano que usa tecnologia como enfeite. É uma empresa que **entende que humano e IA têm papéis complementares** — e explora essa combinação ao máximo.

### O que você traz que a IA não traz:
- Empatia real
- Julgamento situacional
- Criatividade na condução de conversa
- Percepção emocional
- Adaptação em tempo real ao humor e ao contexto

### O que a IA traz que você não traz (sozinha):
- Consistência 24h/7 dias
- Velocidade de processamento
- Memória de todos os scripts e informações
- Processamento de volume alto simultaneamente
- Ausência de fadiga

> **Juntos, vocês formam um atendente que é ao mesmo tempo eficiente e humano.**

## A evolução da sua relação com a IA

**No começo:** Você vai usar o copiloto com cuidado, checando cada sugestão, demorando mais para avaliar.

**Com o tempo:** Você vai desenvolver um "instinto" para saber quando a sugestão está boa e quando precisa de ajuste. O processo vai ficando mais fluido.

**No nível avançado:** Você e o copiloto vão trabalhar em sincronismo — ele sugere, você ajusta em segundos, o atendimento fica rápido e de alta qualidade ao mesmo tempo.

## 📋 Exemplo real — O melhor dos dois mundos em ação

Uma cliente entrou em contato perguntando sobre um pacote de procedimentos. O copiloto sugeriu uma resposta com os preços e detalhes do pacote — informação precisa e completa.

Mas a assistente percebeu pelo tom da mensagem que a cliente estava em dúvida — provavelmente comparando com outra clínica. Então ela adicionou: "Sei que existem várias opções por aí — o que a gente oferece aqui é [diferencial específico]. E a Dra. [nome] é referência em [procedimento] na região. Fica bom para ti agendar uma avaliação essa semana?"

O copiloto deu a informação. A assistente viu o contexto emocional e fechou com estratégia.

**Isso é o melhor dos dois mundos.**

## 💡 Dica prática

Não subestime o copiloto e não o superestime. Ele é um parceiro — trate-o como tal. Aproveite o que ele tem de melhor e complete com o que só você tem.

## ⚠️ Atenção

Nunca use a IA como desculpa para não pensar. "O copiloto disse" não é justificativa para uma resposta errada ou inadequada. Você é responsável pelo que é enviado.

## Resumo
- Você + IA é mais poderoso do que qualquer um dos dois sozinhos
- Você traz empatia, julgamento, percepção emocional
- A IA traz consistência, velocidade, volume e memória de scripts
- Com o tempo, a sinergia fica mais fluida e o atendimento fica mais rápido e qualificado
- Você é responsável pelo que é enviado — a IA é ferramenta, não desculpa
`
  },
}
