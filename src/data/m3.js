export const M3 = {
  '3-1': {
    modulo_titulo: 'Ferramentas',
    titulo: 'Chatwoot — visão geral e navegação',
    video_url: '',
    conteudo: `
## O que é o Chatwoot

O Chatwoot é a ferramenta central de monitoramento da Pluz Tech. Ele **espelha** as conversas do WhatsApp em tempo real — tudo que acontece no WhatsApp Web aparece no Chatwoot. Suporte e supervisão usam o Chatwoot para acompanhar o atendimento sem precisar ter acesso ao celular.

Como assistente, você **não precisa atender pelo Chatwoot** — você atende pelo WhatsApp Web. Mas é importante entender o Chatwoot porque ele é o "olho" da supervisão.

## A interface do Chatwoot

### Colunas principais:
- **Inbox (Caixa de entrada):** todas as conversas ativas
- **Conversas por etiqueta:** filtros para organizar o fluxo
- **Busca:** localizar uma conversa específica por nome ou número
- **Copiloto:** painel de sugestão de resposta em tempo real

### Status das conversas:
- **Aberta:** conversa ativa, lead em atendimento
- **Resolvida:** conversa encerrada (agendamento feito, dúvida resolvida)
- **Pendente:** aguarda ação — lead qualificado mas ainda não atendido

> **O Chatwoot é o espelho. O WhatsApp Web é o palco onde você atua.**

## Para que o Chatwoot serve para você

Mesmo atendendo pelo WhatsApp Web, o Chatwoot pode te ser útil para:
- Ver o histórico de conversas com uma cliente específica
- Verificar etiquetas que foram aplicadas a uma conversa
- Acessar o copiloto de sugestão de resposta
- Verificar notas deixadas pelo suporte ou supervisão numa conversa

## 📋 Exemplo real — Etiquetas que salvam

Uma cliente entrou em contato dizendo que já tinha conversado antes sobre um pacote de procedimentos. A assistente não tinha histórico. Ao verificar no Chatwoot, viu que a conversa anterior tinha a etiqueta "interessada em pacote" e havia uma nota do suporte com os detalhes do pacote discutido.

Em vez de fazer a cliente repetir tudo, a assistente disse: "Ooii! Sim, já encontrei aqui o que a gente tinha conversado 🤎 Vou te passar um resumo..."

A cliente ficou impressionada com a continuidade do atendimento.

## 💡 Dica prática

Antes de iniciar o atendimento de uma conversa, cheque rapidamente o histórico no Chatwoot. Pode haver contexto importante que vai tornar o atendimento muito mais preciso.

## ⚠️ Atenção

Não confunda Chatwoot com WhatsApp Web. Você não envia mensagens pelo Chatwoot. Você acompanha e monitora. O envio é sempre pelo WhatsApp Web.

## Resumo
- Chatwoot espelha as conversas do WhatsApp em tempo real
- Suporte e supervisão usam o Chatwoot para acompanhar o atendimento
- Assistentes atendem pelo WhatsApp Web, não pelo Chatwoot
- Use o Chatwoot para histórico, etiquetas e contexto das conversas
`
  },
  '3-2': {
    modulo_titulo: 'Ferramentas',
    titulo: 'Chatwoot — macros, etiquetas e copiloto',
    video_url: '',
    conteudo: `
## Macros

Macros são ações automáticas que podem ser executadas em uma conversa no Chatwoot com um clique. Elas são configuradas pela supervisão e executadas pelo suporte ou por você quando necessário.

Exemplos de macros:
- "Marcar como resolvida + aplicar etiqueta Agendado"
- "Enviar mensagem de boas-vindas automaticamente"
- "Aplicar etiqueta Retorno + mover para fila de acompanhamento"

> **Você não vai criar macros — mas precisa saber que elas existem e como elas afetam o fluxo das conversas.**

## Etiquetas

Etiquetas são marcadores coloridos que categorizam as conversas. A supervisão define as etiquetas usadas em cada cliente. Exemplos comuns:

- 🟢 **Lead novo** — primeira vez que entra em contato
- 🔵 **Agendado** — procedimento agendado com sucesso
- 🟡 **Interessado** — demonstrou interesse mas não agendou ainda
- 🔴 **Objeção de preço** — cliente apresentou objeção de valor
- ⚫ **Cancelou** — cancelou agendamento
- 🟣 **Pós-procedimento** — cliente que já realizou e está em acompanhamento

### Por que etiquetas importam?

Elas permitem que qualquer pessoa da equipe que abra a conversa saiba imediatamente em que estágio ela está — sem precisar ler toda a história.

## Copiloto

O copiloto é um dos recursos mais poderosos do Chatwoot para as assistentes. Ele aparece como um painel lateral que sugere respostas baseadas:
- No histórico da conversa
- No perfil da clínica (scripts e informações cadastradas)
- No contexto da mensagem recebida

### Como usar o copiloto corretamente:
1. Receba a mensagem da cliente
2. Leia a sugestão do copiloto
3. Avalie se ela está correta e adequada ao contexto
4. **Adapte** se necessário (nome da cliente, tom, detalhes específicos)
5. Copie para o WhatsApp Web e envie

## 📋 Exemplo real — Usando o copiloto com inteligência

Cliente: "Oi, quanto custa o preenchimento labial?"

Copiloto sugere: "Olá! O preenchimento labial custa R$ 450 e é realizado com ácido hialurônico."

Mas você percebeu que: (1) a cliente não usou saudação formal, (2) ela está num horário de início de manhã. Você adapta:

"Oii, bom diaa! 🤎 O preenchimento labial aqui é feito com ácido hialurônico de alta qualidade — valor R$ 450. Me conta um pouquinho: você já fez preenchimento antes ou seria a primeira vez?"

O copiloto deu a informação. Você deu o acolhimento.

## 💡 Dica prática

Nunca copie a sugestão do copiloto e envie sem ler. Leia, adapte ao contexto, depois envie. O copiloto acelera — você finaliza com qualidade.

## ⚠️ Atenção

O copiloto pode sugerir informações desatualizadas se os scripts da clínica não forem atualizados. Se a sugestão parecer estranha, não envie — cheque com o suporte antes.

## Resumo
- Macros: ações automáticas configuradas pela supervisão
- Etiquetas: categorizam conversas para toda a equipe ter contexto rápido
- Copiloto: sugere respostas em tempo real — você lê, adapta e envia
- Nunca envie a sugestão do copiloto sem ler e avaliar
`
  },
  '3-3': {
    modulo_titulo: 'Ferramentas',
    titulo: 'WhatsApp Web — funcionalidades essenciais',
    video_url: '',
    conteudo: `
## O WhatsApp Web é o seu palco

É aqui que o atendimento acontece de fato. Você vai passar a maior parte do seu turno no WhatsApp Web, respondendo mensagens, conduzindo conversas, acompanhando pacientes.

Dominar o WhatsApp Web não é só saber "como abrir" — é saber usar todos os recursos que tornam o atendimento mais eficiente.

## Funcionalidades que você precisa dominar

### Atalhos de teclado
- **Ctrl + N:** nova conversa
- **Ctrl + F:** buscar conversa ou mensagem
- **Ctrl + Shift + ]:** próxima conversa
- **Ctrl + Shift + [:** conversa anterior

### Responder a uma mensagem específica
Passe o mouse sobre a mensagem e clique na seta. A cliente vai ver que você está respondendo especificamente àquela mensagem — isso demonstra atenção.

### Marcar mensagens com estrela
Para mensagens importantes que você precisa retomar (uma pergunta que você vai buscar resposta, uma informação que precisa confirmar).

### Encaminhar mensagens
Útil para mostrar cardápios de procedimentos, listas de preços ou arquivos que a clínica disponibilizou.

### Áudio e vídeo
Em geral, a Pluz Tech **não usa áudios** para responder clientes. A comunicação é por texto. A menos que o cliente da clínica especifique diferente.

## Organização das conversas

### Fixar conversas importantes
Fixe as conversas mais ativas no topo para acesso rápido.

### Arquivar conversas encerradas
Conversas de pacientes que já foram atendidos e não têm ação pendente devem ser arquivadas para manter o fluxo limpo.

> **Fluxo de trabalho limpo = menos chance de esquecer alguém.**

## 📋 Exemplo real — A mensagem trocada

Uma assistente estava atendendo duas clínicas em abas diferentes do mesmo perfil do WhatsApp Web. Ela copiou uma resposta que era para a cliente "Ana" da clínica de estética e enviou para o número de uma cliente da clínica de dermatologia — inclusive com o nome "Ana" errado.

A cliente respondeu: "Você me chamou de Ana, meu nome é Fernanda."

**Use perfis diferentes do Chrome para cada cliente. Esse erro é evitável.**

## 💡 Dica prática

Configure o WhatsApp Web para mostrar notificações na área de trabalho. Assim você não precisa ficar alternando para ver se chegou mensagem — ela aparece no canto da tela.

## ⚠️ Atenção

Nunca use o WhatsApp pessoal para atender clientes das clínicas. O WhatsApp que você usa é o da clínica, acessado via WhatsApp Web. Esses são mundos separados.

## Resumo
- WhatsApp Web é onde o atendimento acontece de fato
- Domine os atalhos de teclado para ganhar velocidade
- Use resposta direcionada para demonstrar atenção
- Use perfis diferentes do Chrome para clientes diferentes
- Nunca use WhatsApp pessoal para atender clientes das clínicas
`
  },
  '3-4': {
    modulo_titulo: 'Ferramentas',
    titulo: 'Bitrix24 — comunicação interna',
    video_url: '',
    conteudo: `
## Por que não usamos WhatsApp pessoal para trabalho

Antes de falar do Bitrix24, é importante entender por que a Pluz Tech **não usa WhatsApp pessoal** para comunicação interna da equipe.

O WhatsApp pessoal:
- Mistura vida pessoal com trabalho
- Não tem histórico organizado por tarefa
- Não tem estrutura de departamentos
- Mensagens se perdem no volume de conversas pessoais
- É informal demais para uma operação profissional

**O Bitrix24 resolve tudo isso.**

## O que é o Bitrix24

O Bitrix24 é a ferramenta de comunicação interna da Pluz Tech. É como um "WhatsApp corporativo + gerenciador de tarefas + mural de avisos" em um único lugar.

## Onde você vai usar o Bitrix24

### Chat interno
Para falar com suporte, supervisão ou colegas sobre questões do trabalho. Cada canal tem um propósito — não envie mensagens no canal errado.

### Avisos da equipe
A supervisão e o administrativo postam avisos importantes aqui. Cheque no início do turno.

### Pedir suporte
Quando você precisa que o suporte busque uma informação ou faça um agendamento, a sinalização é feita pelo Bitrix24 — não pelo WhatsApp pessoal.

### Anotações de conversas
Situações relevantes que aconteceram no atendimento e que a equipe precisa saber.

## 📋 Exemplo real — Pedido de suporte correto

**Jeito errado:**
> "Oi, preciso de ajuda com uma cliente."

**Jeito certo:**
> "Suporte, preciso verificar a disponibilidade de horário para harmonização facial na agenda da Dra. [Nome] para a cliente [Nome] — ela quer agendar para esta semana, preferencialmente terça ou quarta à tarde. WhatsApp: [número]"

O primeiro exemplo não tem contexto. O suporte vai precisar perguntar tudo de novo, perdendo tempo. O segundo tem tudo que precisa.

## 💡 Dica prática

Ao pedir algo no Bitrix24, sempre inclua: o nome da cliente, o número do WhatsApp, o que ela quer, o prazo (se houver) e qualquer contexto relevante. Quanto mais contexto, mais rápido o suporte resolve.

## ⚠️ Atenção

Nunca use o Bitrix24 para conversas pessoais. Ele é uma ferramenta profissional — use como tal.

## Resumo
- WhatsApp pessoal não é usado para comunicação interna da equipe
- Bitrix24 é a ferramenta de comunicação interna: chat, avisos, pedidos de suporte
- Sempre peça suporte com contexto completo: cliente, número, necessidade, prazo
- Cheque os avisos do Bitrix24 no início de cada turno
`
  },
  '3-5': {
    modulo_titulo: 'Ferramentas',
    titulo: 'Plataformas de agendamento (visão geral)',
    video_url: '',
    conteudo: `
## Cada cliente, uma plataforma

Os clientes da Pluz Tech usam diferentes plataformas para gerenciar suas agendas. Não existe uma plataforma padrão — cada clínica escolhe a que melhor atende sua necessidade.

As mais comuns que você vai encontrar:
- **Simples Dental** — muito usado por clínicas odontológicas e médicas
- **Nubimetrics / Wix Bookings** — para estética e salões
- **Agendfy** — plataforma específica para negócios de beleza e saúde
- **Google Agenda** — clientes menores às vezes usam
- **Planilhas próprias** — alguns ainda gerenciam manualmente

> **Você não faz os agendamentos — o suporte faz.** Mas você precisa entender como as plataformas funcionam para sinalizar corretamente.

## O que você precisa saber sobre as plataformas

### O que perguntar à cliente para o suporte conseguir agendar:
- Nome completo
- Procedimento desejado
- Profissional de preferência (se o cliente tiver mais de uma)
- Data e horário de preferência (com alternativas)
- Se é primeira vez ou retorno
- Número de contato (confirmação)

### Como sinalizar para o suporte
Quando a cliente confirmar o interesse em agendar, você sinaliza no Bitrix24 com todas essas informações. O suporte verifica a disponibilidade e retorna para você confirmar com a cliente.

## 📋 Exemplo real — O agendamento com valor errado

Uma assistente estava atendendo uma cliente que queria fazer botox. O preço correto era R$ 1.000. Mas a assistente havia confundido com outro procedimento e comunicou à cliente que o valor seria R$ 500.

A cliente chegou na clínica esperando pagar R$ 500. A clínica cobrou R$ 1.000. A cliente ficou furiosa, a clínica ficou insatisfeita com a Pluz Tech, foi necessária uma gestão de crise completa.

**Nunca passe valores sem confirmar. Quando tiver dúvida, pergunte ao suporte antes de informar à cliente.**

## 💡 Dica prática

Sempre que for passar informações de procedimento (valor, tempo de duração, preparativos), confirme com o suporte se essas informações estão atualizadas. Clínicas mudam preços com frequência.

## ⚠️ Atenção

Nunca prometa horários sem confirmar disponibilidade. "Tenho certeza que tem horário na quarta" sem verificar é um risco enorme — e quando não tiver, a responsabilidade vai ser sua.

## Resumo
- Cada cliente usa uma plataforma de agendamento diferente
- Quem faz os agendamentos é o suporte — você sinaliza com as informações
- Informações necessárias: nome, procedimento, profissional, data/hora de preferência
- Nunca passe valores ou horários sem confirmar com o suporte
`
  },
}
