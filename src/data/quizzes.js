export const QUIZZES = {
  '1': {
    titulo: 'Avaliação — Bem-vinda à Pluz Tech',
    questoes: [
      {
        pergunta: 'Uma cliente manda a primeira mensagem: "Oi, quero saber sobre botox." O que você faz primeiro?',
        opcoes: [
          { texto: 'Manda imediatamente a tabela de preços completa', correta: false, explicacao: 'Jogar informação sem contexto é frio e pode assustar a cliente. Primeiro, acolhe.' },
          { texto: 'Responde com saudação calorosa e uma pergunta qualificadora', correta: true, explicacao: 'Correto! A saudação calorosa cria conexão e a pergunta qualificadora dá contexto para a conversa.' },
          { texto: 'Pergunta se ela já tem o dinheiro para pagar', correta: false, explicacao: 'Perguntar sobre dinheiro logo de cara é invasivo e quebra o relacionamento antes de começar.' },
          { texto: 'Pede para ela esperar enquanto busca o suporte', correta: false, explicacao: 'Você pode responder a saudação inicial por conta própria — busca suporte quando precisar de informações específicas.' },
        ]
      },
      {
        pergunta: 'A Pluz Tech foi criada principalmente para resolver qual dor de mercado?',
        opcoes: [
          { texto: 'Falta de marketing digital para clínicas de estética', correta: false, explicacao: 'A Pluz Tech não é uma agência de marketing — é uma assistência de vendas via WhatsApp.' },
          { texto: 'Profissionais de estética que não têm tempo para atender leads com qualidade enquanto executam procedimentos', correta: true, explicacao: 'Exatamente! A Pluz Tech nasceu para resolver essa dor específica: o médico ou esteticista não pode parar um procedimento para responder o WhatsApp.' },
          { texto: 'Falta de tecnologia nas clínicas de estética', correta: false, explicacao: 'O problema não era falta de tecnologia — era falta de atendimento estratégico e humanizado.' },
          { texto: 'Preços altos dos procedimentos estéticos', correta: false, explicacao: 'A Pluz Tech não atua em precificação — atua em atendimento e conversão.' },
        ]
      },
      {
        pergunta: 'Você está atendendo o WhatsApp de uma clínica e recebe uma mensagem de alguém famoso. O que você faz?',
        opcoes: [
          { texto: 'Atende com atenção especial, diferente dos outros clientes', correta: false, explicacao: 'O padrão Pluz Tech deve ser o mesmo para todos — altíssimo. Não existe "atenção especial" para famosos porque todos recebem atenção máxima.' },
          { texto: 'Comenta no Bitrix24 para a equipe saber que está atendendo alguém famoso', correta: false, explicacao: 'Discrição é fundamental. Comentar sobre pacientes famosos viola o sigilo profissional.' },
          { texto: 'Atende com o mesmo padrão de excelência de sempre', correta: true, explicacao: 'Correto! O padrão Pluz Tech não muda dependendo de quem é. Você não sabe quem está do outro lado — trate todos com excelência.' },
          { texto: 'Avisa a profissional da clínica imediatamente', correta: false, explicacao: 'Não é necessário avisar — a não ser que seja uma situação que exija protocolo especial (como entrada discreta), e isso seria orientado pela supervisão.' },
        ]
      },
      {
        pergunta: 'Qual é o diferencial central da Pluz Tech em relação a chatbots e automações puras?',
        opcoes: [
          { texto: 'A Pluz Tech é mais barata do que chatbots', correta: false, explicacao: 'O diferencial não é preço — é qualidade de atendimento.' },
          { texto: 'A Pluz Tech combina IA com atendimento humano empático e estratégico', correta: true, explicacao: 'Exatamente! A IA auxilia em eficiência e consistência, mas o atendimento humanizado é insubstituível para criar conexão e converter leads.' },
          { texto: 'A Pluz Tech usa mais tecnologia do que os concorrentes', correta: false, explicacao: 'Tecnologia é uma ferramenta, não o diferencial. O diferencial é a combinação de humano + IA.' },
          { texto: 'A Pluz Tech atende 24 horas por dia', correta: false, explicacao: 'O horário de atendimento tem início e fim — o diferencial é a qualidade do atendimento humano durante esse horário.' },
        ]
      },
      {
        pergunta: 'Por que a Pluz Tech tem uma cultura tão forte de home office?',
        opcoes: [
          { texto: 'Para economizar custos com aluguel de escritório', correta: false, explicacao: 'Embora haja esse benefício, não é a razão principal da cultura de home office.' },
          { texto: 'Porque a Marcelle acredita que pessoas que trabalham confortavelmente produzem melhor, e construiu a empresa para que ninguém precisasse passar pelos desafios do trabalho presencial', correta: true, explicacao: 'Correto! A história da Marcelle em Madureira é o símbolo disso — ela construiu intencionalmente uma operação que protege sua equipe do desgaste do deslocamento.' },
          { texto: 'Porque é mais fácil controlar as assistentes à distância', correta: false, explicacao: 'A cultura Pluz Tech é baseada em confiança, não em controle.' },
          { texto: 'Porque as clínicas estão em cidades diferentes', correta: false, explicacao: 'A localização dos clientes não é a razão da cultura de home office.' },
        ]
      },
    ]
  },
  '2': {
    titulo: 'Avaliação — Home Office e Contratação',
    questoes: [
      {
        pergunta: 'São 10h05 e você ainda está preparando seu ambiente de trabalho. O que você deveria ter feito?',
        opcoes: [
          { texto: 'Chegado às 10h já com tudo pronto para atender', correta: true, explicacao: 'Às 10h você está pronta — não "chegando". O preparo acontece antes do horário, não depois.' },
          { texto: 'Avisado à supervisão que ia atrasar 5 minutos', correta: false, explicacao: 'O aviso seria necessário se você fosse atrasar mais do que alguns minutos, mas o ideal é estar pronta na hora.' },
          { texto: 'Verificado primeiro o Bitrix24 antes de abrir o WhatsApp', correta: false, explicacao: 'Verificar o Bitrix24 é correto — mas deve ser feito antes das 10h, como parte do ritual de início de turno.' },
          { texto: 'Entrado assim mesmo e começado o atendimento imediatamente', correta: false, explicacao: 'Entrar no meio do preparo, sem verificar avisos e sem estar organizada, aumenta o risco de erros.' },
        ]
      },
      {
        pergunta: 'Você está com dor de cabeça forte e não vai conseguir trabalhar hoje. O que você faz?',
        opcoes: [
          { texto: 'Entra um pouco mais tarde e avisa quando estiver melhor', correta: false, explicacao: 'A equipe precisa saber com antecedência para se organizar — não depois que o turno já começou.' },
          { texto: 'Avisa no Bitrix24 antes do início do turno, mesmo que seja de madrugada ou de manhã cedo', correta: true, explicacao: 'Correto! Avisar com antecedência é respeito com a equipe. A equipe depende de você — quanto antes souberem, melhor conseguem se organizar.' },
          { texto: 'Não avisa e espera para ver se melhora', correta: false, explicacao: 'Não avisar não é opção. A equipe vai ficar sem resposta e os leads sem atendimento.' },
          { texto: 'Manda uma mensagem para a supervisora pelo WhatsApp pessoal', correta: false, explicacao: 'A comunicação de trabalho deve acontecer pelo Bitrix24, não pelo WhatsApp pessoal.' },
        ]
      },
      {
        pergunta: 'Você mora com a família e eles frequentemente te interrompem durante o trabalho. Qual é a melhor solução?',
        opcoes: [
          { texto: 'Trabalhar no quarto com a porta fechada e explicar à família seus horários de trabalho', correta: true, explicacao: 'Correto! Criar limites físicos (porta fechada) e comunicar à família seus horários é a solução mais eficaz e sustentável.' },
          { texto: 'Pedir transferência para um turno em que a família não está em casa', correta: false, explicacao: 'Pedir mudança de turno por causa de organização doméstica não é adequado — a solução é estabelecer limites com a família.' },
          { texto: 'Aceitar as interrupções e compensar trabalhando mais rápido nos intervalos', correta: false, explicacao: 'Interrupções constantes comprometem a qualidade do atendimento — não se compensa com velocidade.' },
          { texto: 'Não mencionar que é um problema, para não parecer que não consegue trabalhar em casa', correta: false, explicacao: 'Esconder problemas que afetam o desempenho é muito pior do que reportar e buscar solução.' },
        ]
      },
      {
        pergunta: 'Por que organizar as abas do navegador antes de começar o turno é importante?',
        opcoes: [
          { texto: 'Para deixar o computador mais rápido', correta: false, explicacao: 'O benefício principal não é de performance do computador.' },
          { texto: 'Para evitar confundir conversas de clientes diferentes e perder eficiência no atendimento', correta: true, explicacao: 'Exato! Abas desorganizadas levam a erros de destinatário (mensagem para a cliente errada) e perda de tempo procurando o que precisa.' },
          { texto: 'Para a supervisão ver que você está trabalhando', correta: false, explicacao: 'A organização das abas é para sua própria eficiência, não para demonstração à supervisão.' },
          { texto: 'É um requisito técnico do Chatwoot', correta: false, explicacao: 'Não é um requisito técnico — é uma boa prática de organização.' },
        ]
      },
      {
        pergunta: 'Você percebe que está cometendo mais erros no final do turno. O que você deve fazer?',
        opcoes: [
          { texto: 'Trabalhar mais rápido para terminar o turno logo', correta: false, explicacao: 'Acelerar quando já está cansada aumenta ainda mais os erros. A solução é o oposto.' },
          { texto: 'Redobrar a atenção nas últimas horas e fazer pausas estratégicas para resetar o foco', correta: true, explicacao: 'Correto! A maioria dos erros acontece no final do turno por fadiga. Pausas estratégicas e atenção redobrada são as melhores ferramentas.' },
          { texto: 'Parar de usar o copiloto porque ele causa confusão quando você está cansada', correta: false, explicacao: 'O copiloto pode ser especialmente útil quando você está cansada — desde que você continue lendo antes de enviar.' },
          { texto: 'Avisar a supervisão que vai encerrar o turno mais cedo', correta: false, explicacao: 'Encerrar o turno mais cedo não é uma opção por conta própria sem autorização.' },
        ]
      },
    ]
  },
  '3': {
    titulo: 'Avaliação — Ferramentas',
    questoes: [
      {
        pergunta: 'Qual é a função principal do Chatwoot no fluxo de trabalho das assistentes?',
        opcoes: [
          { texto: 'É onde as assistentes enviam mensagens para as clientes', correta: false, explicacao: 'Mensagens são enviadas pelo WhatsApp Web, não pelo Chatwoot.' },
          { texto: 'É o espelho das conversas do WhatsApp para que suporte e supervisão possam monitorar', correta: true, explicacao: 'Exato! O Chatwoot replica as conversas em tempo real para que a equipe de suporte e supervisão possa acompanhar.' },
          { texto: 'É onde os leads são qualificados automaticamente', correta: false, explicacao: 'A qualificação automática é feita por fluxos de automação, não diretamente pelo Chatwoot.' },
          { texto: 'É o sistema de agendamento da clínica', correta: false, explicacao: 'O Chatwoot não é sistema de agendamento — cada clínica usa sua própria plataforma.' },
        ]
      },
      {
        pergunta: 'O copiloto sugeriu uma resposta para a cliente. O que você faz?',
        opcoes: [
          { texto: 'Copia e cola direto no WhatsApp Web sem ler', correta: false, explicacao: 'Nunca envie sem ler. Esse é um dos erros mais sérios da Pluz Tech — pode resultar em enviar informações erradas ou inadequadas.' },
          { texto: 'Lê a sugestão, avalia se está correta e adequada ao contexto, adapta se necessário, e então envia pelo WhatsApp Web', correta: true, explicacao: 'Correto! O processo completo é: lê, avalia, adapta, copia para o WhatsApp Web, lê de novo, envia.' },
          { texto: 'Ignora o copiloto e responde sempre por conta própria', correta: false, explicacao: 'O copiloto é uma ferramenta valiosa — ignorá-lo completamente seria desperdiçar um recurso que acelera e melhora o atendimento.' },
          { texto: 'Pergunta ao suporte se a sugestão do copiloto está certa antes de enviar', correta: false, explicacao: 'Para perguntas padrão cobertas pelo script, você deve avaliar a sugestão por conta própria — perguntar ao suporte para cada mensagem seria muito lento.' },
        ]
      },
      {
        pergunta: 'Você está atendendo dois clientes em abas diferentes e quase manda a mensagem do cliente A para uma cliente do cliente B. O que isso indica?',
        opcoes: [
          { texto: 'Que o Chatwoot precisa ser atualizado', correta: false, explicacao: 'O problema não é técnico — é de organização de trabalho.' },
          { texto: 'Que você precisa usar perfis separados do Chrome para cada cliente', correta: true, explicacao: 'Correto! Perfis separados do Chrome para cada cliente evitam exatamente esse tipo de confusão — as abas ficam visualmente e operacionalmente separadas.' },
          { texto: 'Que você está atendendo clientes demais ao mesmo tempo', correta: false, explicacao: 'O número de clientes não é o problema — a organização das abas é.' },
          { texto: 'Que você deveria avisar a supervisão sobre o problema', correta: false, explicacao: 'A solução é operacional (perfis separados), não requer aviso à supervisão nesse momento.' },
        ]
      },
      {
        pergunta: 'Para que serve o Bitrix24 no dia a dia da assistente?',
        opcoes: [
          { texto: 'Para enviar mensagens para as clientes das clínicas', correta: false, explicacao: 'Clientes das clínicas são atendidas pelo WhatsApp Web. O Bitrix24 é para comunicação interna da equipe Pluz Tech.' },
          { texto: 'Para comunicação interna da equipe: avisos, pedidos ao suporte, feedbacks e anotações', correta: true, explicacao: 'Correto! O Bitrix24 é o canal oficial de comunicação interna — substituindo o WhatsApp pessoal com muito mais organização e histórico.' },
          { texto: 'Para fazer agendamentos nas plataformas dos clientes', correta: false, explicacao: 'O suporte faz os agendamentos nas plataformas. O Bitrix24 é onde você sinaliza o pedido ao suporte.' },
          { texto: 'Para monitorar a qualidade do atendimento', correta: false, explicacao: 'O monitoramento de qualidade é feito pela supervisão via Chatwoot.' },
        ]
      },
      {
        pergunta: 'Uma cliente te perguntou se há horário disponível na quinta-feira. O que você faz?',
        opcoes: [
          { texto: '"Sim, temos horário na quinta!" — para demonstrar agilidade', correta: false, explicacao: 'Confirmar horário sem verificar pode criar uma expectativa que não pode ser cumprida — é um erro sério.' },
          { texto: 'Sinaliza ao suporte para verificar e diz à cliente "vou confirmar a disponibilidade para ti e já retorno 🤎"', correta: true, explicacao: 'Correto! Você nunca confirma horário sem verificar. A frase "vou confirmar" compra tempo enquanto o suporte verifica.' },
          { texto: 'Acessa a plataforma de agendamento da clínica para verificar você mesma', correta: false, explicacao: 'Quem acessa a plataforma de agendamento é o suporte — não a assistente.' },
          { texto: 'Pede para a cliente ligar diretamente para a clínica para verificar', correta: false, explicacao: 'Redirecionar a cliente para outro canal quebra a experiência de atendimento que a Pluz Tech oferece.' },
        ]
      },
    ]
  },
  '4': {
    titulo: 'Avaliação — Automações e IA',
    questoes: [
      {
        pergunta: 'Você abriu uma conversa e percebeu que o fluxo automático já coletou o nome e o interesse da cliente. Qual é sua primeira ação?',
        opcoes: [
          { texto: '"Oii! Como posso te ajudar?" — começando do zero', correta: false, explicacao: 'Ignorar as informações já coletadas pelo fluxo faz a cliente repetir o que já disse — demonstra falta de atenção.' },
          { texto: 'Ler o histórico completo e usar as informações coletadas na sua abertura: "Oii [nome], vi que você tem interesse em [procedimento]..."', correta: true, explicacao: 'Correto! As informações coletadas pelo fluxo automático existem para você usar. Usá-las demonstra atenção e poupa o tempo da cliente.' },
          { texto: 'Ignorar o histórico e começar como se fosse a primeira mensagem', correta: false, explicacao: 'Ignorar o histórico e começar do zero gera confusão e frustração para a cliente.' },
          { texto: 'Agradecer pela paciência de ter respondido ao fluxo automático', correta: false, explicacao: 'Mencionar o fluxo automático pode gerar perguntas sobre como o sistema funciona — o ideal é ser natural.' },
        ]
      },
      {
        pergunta: 'O copiloto sugeriu uma resposta técnica perfeita em informações, mas a cliente acabou de escrever que está muito ansiosa com o procedimento. O que você faz?',
        opcoes: [
          { texto: 'Envia a sugestão do copiloto normalmente — a informação técnica vai resolver a ansiedade', correta: false, explicacao: 'Informação técnica não resolve ansiedade emocional. A cliente precisa de acolhimento antes de informação.' },
          { texto: 'Descarta a sugestão do copiloto e escreve uma resposta que primeiro acolhe a ansiedade e depois traz as informações', correta: true, explicacao: 'Correto! Em conversas emocionalmente carregadas, o acolhimento vem primeiro. O copiloto não percebe emoção — você percebe.' },
          { texto: 'Usa a sugestão do copiloto mas adiciona um emoji no final', correta: false, explicacao: 'Adicionar um emoji não transforma uma resposta técnica fria em acolhimento emocional genuíno.' },
          { texto: 'Sinaliza ao suporte para responder no lugar dela', correta: false, explicacao: 'Situações emocionais são exatamente onde você mais adiciona valor. O suporte cuida de operações, não de atendimento emocional.' },
        ]
      },
      {
        pergunta: 'O que é um "gatilho" em automação?',
        opcoes: [
          { texto: 'Um botão que você aperta para iniciar uma conversa automática', correta: false, explicacao: 'Gatilho é um evento que acontece automaticamente, não um botão que você pressiona.' },
          { texto: 'Um evento que dispara automaticamente uma sequência de ações', correta: true, explicacao: 'Exato! Gatilho é o "se" da automação: "se a primeira mensagem chegar fora do horário, então inicia o fluxo de qualificação."' },
          { texto: 'Uma palavra que a IA não consegue processar', correta: false, explicacao: 'Não existe essa definição no contexto da Pluz Tech.' },
          { texto: 'Um aviso que a supervisão envia quando há problema na conversa', correta: false, explicacao: 'Avisos da supervisão são comunicações humanas via Bitrix24, não gatilhos de automação.' },
        ]
      },
      {
        pergunta: 'Qual das situações abaixo NÃO é adequada para usar a sugestão do copiloto?',
        opcoes: [
          { texto: 'Cliente perguntou o valor do preenchimento labial', correta: false, explicacao: 'Perguntas sobre preço são objetivas e o copiloto é excelente para isso.' },
          { texto: 'Cliente confirmou que quer agendar para quinta-feira', correta: false, explicacao: 'Confirmações de agendamento são informações objetivas — o copiloto funciona bem.' },
          { texto: 'Cliente disse que ficou com o rosto estranho após o procedimento e está assustada', correta: true, explicacao: 'Correto! Situações de insatisfação pós-procedimento têm carga emocional alta. O copiloto vai sugerir protocolo técnico — você precisa acolher primeiro.' },
          { texto: 'Cliente perguntou quais são as formas de pagamento aceitas', correta: false, explicacao: 'Formas de pagamento são informações objetivas do FAQ — o copiloto lida bem com isso.' },
        ]
      },
      {
        pergunta: 'O que significa dizer que você e a IA formam "o melhor dos dois mundos"?',
        opcoes: [
          { texto: 'Que a IA faz o trabalho e você só revisa', correta: false, explicacao: 'Você não "só revisa" — você adiciona o elemento humano que a IA não tem.' },
          { texto: 'A IA traz eficiência e consistência; você traz empatia e julgamento — juntos criam atendimento rápido E humanizado', correta: true, explicacao: 'Exatamente! Nenhum dos dois sozinho é tão poderoso quanto os dois juntos. Esse é o diferencial da Pluz Tech.' },
          { texto: 'Que a IA atende à noite e você atende durante o dia', correta: false, explicacao: 'A divisão não é temporal — é de tipo de tarefa.' },
          { texto: 'Que você é melhor do que qualquer IA', correta: false, explicacao: 'Não é sobre ser "melhor" — é sobre papéis complementares.' },
        ]
      },
    ]
  },
  '5': {
    titulo: 'Avaliação — Ser Assistente Remota',
    questoes: [
      {
        pergunta: 'Uma cliente pergunta se pode fazer preenchimento sendo diabética. O que você faz?',
        opcoes: [
          { texto: 'Responde "sim, pode" para não perder o lead', correta: false, explicacao: 'Dar orientação médica incorreta pode colocar a saúde da cliente em risco. Nunca afirme algo que é uma questão médica.' },
          { texto: 'Responde "não sei, desculpa" e encerra o assunto', correta: false, explicacao: 'Dizer que não sabe sem redirecionar deixa a cliente sem saída — o atendimento precisa continuar.' },
          { texto: 'Acolhe a dúvida, explica que essa avaliação é feita pela profissional e conduz para o agendamento de avaliação', correta: true, explicacao: 'Correto! Questão médica vai para avaliação profissional. Você mantém o atendimento e conduz para a avaliação.' },
          { texto: 'Busca no Google a resposta e passa para a cliente', correta: false, explicacao: 'Informações médicas de internet não substituem avaliação profissional e podem ser incorretas ou descontextualizadas.' },
        ]
      },
      {
        pergunta: 'Você representa dois negócios ao mesmo tempo. Quais são eles?',
        opcoes: [
          { texto: 'A Pluz Tech e o Google', correta: false, explicacao: 'O Google não tem nada a ver com essa relação.' },
          { texto: 'A clínica cliente (para a paciente) e a Pluz Tech (para o cliente/clínica)', correta: true, explicacao: 'Correto! Para a paciente, você é a recepcionista da clínica. Para a clínica (seu cliente), você é a representante da Pluz Tech.' },
          { texto: 'A Pluz Tech e o suporte', correta: false, explicacao: 'O suporte é parte da Pluz Tech — não um negócio separado.' },
          { texto: 'A assistente pessoal e a Marcelle', correta: false, explicacao: 'Você não representa a "assistente pessoal" — você representa a clínica para as pacientes.' },
        ]
      },
      {
        pergunta: 'Uma cliente mandou mensagem de spam no WhatsApp da clínica. O que você faz?',
        opcoes: [
          { texto: 'Ignora a mensagem', correta: false, explicacao: 'Toda mensagem recebe resposta — sem exceção.' },
          { texto: 'Bloqueia o número', correta: false, explicacao: 'Bloquear não é sua decisão — e pode bloquear alguém que poderia se tornar cliente.' },
          { texto: 'Responde de forma educada e breve, e aproveita para mencionar os serviços da clínica', correta: true, explicacao: 'Correto! Toda mensagem recebe resposta. E uma mensagem "de spam" pode ser de alguém que, ao ver a resposta profissional, se interessa pelos serviços.' },
          { texto: 'Encaminha para a supervisão decidir o que fazer', correta: false, explicacao: 'Mensagens de spam/publicidade têm resposta padrão que você já sabe dar — não precisa escalar para supervisão.' },
        ]
      },
      {
        pergunta: 'Você cometeu um erro — passou um valor incorreto para uma cliente. O que você faz?',
        opcoes: [
          { texto: 'Tenta corrigir sozinha discretamente para ninguém saber', correta: false, explicacao: 'Esconder um erro geralmente transforma um problema pequeno em um grande. A supervisão precisa saber.' },
          { texto: 'Espera para ver se a cliente vai perceber o erro', correta: false, explicacao: 'Esperar para ver se a cliente percebe é passivo e irresponsável. O cliente vai perceber — na clínica, de forma constrangedora.' },
          { texto: 'Sinaliza imediatamente para a supervisão com todos os detalhes e aguarda orientação', correta: true, explicacao: 'Correto! O erro pode ser gerenciado — mas só se a supervisão souber. Comunicar imediatamente é o único caminho correto.' },
          { texto: 'Liga para a cliente para corrigir o valor', correta: false, explicacao: 'A abordagem de correção deve ser orientada pela supervisão — você não decide isso por conta própria.' },
        ]
      },
      {
        pergunta: 'Quando é correto fazer uma exceção às regras do script?',
        opcoes: [
          { texto: 'Nunca — as regras existem para serem seguidas sempre', correta: false, explicacao: 'Regras cobrem a maioria dos casos. Situações excepcionais (como luto, crise emocional, situação inédita) pedem bom senso humano.' },
          { texto: 'Quando a situação claramente exige uma resposta humana diferente do script padrão, usando bom senso e perguntando-se "o que a Marcelle faria?"', correta: true, explicacao: 'Correto! Flexibilidade com bom senso é uma habilidade profissional. A pergunta-guia é sempre: "O que a Marcelle faria nessa situação?"' },
          { texto: 'Quando a cliente pede e você acha que seria melhor', correta: false, explicacao: 'O seu julgamento pessoal não é o critério — o critério é o que o contexto exige e o que a Marcelle aprovaria.' },
          { texto: 'Sempre que a conversa estiver indo lenta', correta: false, explicacao: 'Conversa lenta não justifica exceção às regras — há técnicas dentro do script para acelerar a conversa.' },
        ]
      },
    ]
  },
  '6': {
    titulo: 'Avaliação — Dicionário da Assistência',
    questoes: [
      {
        pergunta: 'Uma cliente disse "vou pensar". No vocabulário da Pluz Tech, isso é chamado de:',
        opcoes: [
          { texto: 'Uma rejeição — ela não quer mais', correta: false, explicacao: '"Vou pensar" quase nunca é rejeição definitiva — é objeção que pode ser superada.' },
          { texto: 'Uma objeção — uma resistência que pode ser superada com a resposta certa', correta: true, explicacao: 'Correto! Objeção é resistência ao fechamento. "Vou pensar" é uma objeção clássica que tem respostas estratégicas.' },
          { texto: 'Um sinal de fechamento — ela está quase pronta para agendar', correta: false, explicacao: '"Vou pensar" indica hesitação, não proximidade do fechamento.' },
          { texto: 'Um follow-up — ela vai retornar por conta própria', correta: false, explicacao: 'Follow-up é a ação que você toma para acompanhar a cliente — não algo que a cliente faz.' },
        ]
      },
      {
        pergunta: 'O que é "tom de voz" no contexto do atendimento por texto?',
        opcoes: [
          { texto: 'O volume com que a cliente imagina que você está falando', correta: false, explicacao: 'Tom de voz no texto não é sobre volume — é sobre o estilo e a emoção transmitida pela escrita.' },
          { texto: 'O conjunto de escolhas de linguagem que define a personalidade e o calor do atendimento', correta: true, explicacao: 'Correto! Tom de voz é como você usa as palavras, emojis, comprimento das frases e estrutura para transmitir a emoção e o estilo da Marcelle.' },
          { texto: 'O tipo de script que você usa para cada procedimento', correta: false, explicacao: 'Script é o roteiro. Tom de voz é como você executa o script — com que emoção e estilo.' },
          { texto: 'A velocidade com que você responde as mensagens', correta: false, explicacao: 'Velocidade de resposta não é tom de voz — são conceitos diferentes.' },
        ]
      },
      {
        pergunta: 'O que é um "CTA" (Call to Action)?',
        opcoes: [
          { texto: 'Uma ligação telefônica de follow-up', correta: false, explicacao: 'CTA é um conceito de marketing/texto, não uma ligação telefônica.' },
          { texto: 'Uma frase que convida a cliente ao próximo passo — ex: "Fica bom para ti agendar essa semana?"', correta: true, explicacao: 'Exato! CTA é a chamada para ação — o convite gentil para a cliente dar o próximo passo no funil.' },
          { texto: 'A confirmação de que o agendamento foi feito', correta: false, explicacao: 'Confirmação de agendamento é uma mensagem específica — CTA é uma técnica de comunicação mais ampla.' },
          { texto: 'O cancelamento de um agendamento pelo cliente', correta: false, explicacao: 'CTA é Call to Action — chamada para ação, não cancelamento.' },
        ]
      },
      {
        pergunta: 'Qual expressão é PROIBIDA no tom de voz da Marcelle?',
        opcoes: [
          { texto: '"Fica bom para ti?"', correta: false, explicacao: 'Essa é a expressão-símbolo da Marcelle — obrigatória!' },
          { texto: '"Oii, tudo bom?"', correta: false, explicacao: 'Essa saudação é parte essencial do tom de voz da Marcelle.' },
          { texto: '"Linda, pode deixar que eu cuido de tudo!"', correta: true, explicacao: 'Correto! "Linda" (assim como "amor", "querida", "princesa") é proibida no vocabulário da Pluz Tech — é íntimo demais e passa imagem inadequada.' },
          { texto: '"Vou te enviar todos os detalhes 🤎"', correta: false, explicacao: 'Essa é a prévia — técnica fundamental do tom de voz da Marcelle.' },
        ]
      },
      {
        pergunta: 'O que é "rapport" no atendimento?',
        opcoes: [
          { texto: 'Um relatório de atendimento enviado para a supervisão', correta: false, explicacao: 'Rapport não é um relatório — é um conceito de psicologia e comunicação.' },
          { texto: 'A conexão e confiança construída com a cliente ao longo da conversa', correta: true, explicacao: 'Correto! Quanto maior o rapport, mais à vontade a cliente se sente — e mais fácil o fechamento.' },
          { texto: 'A velocidade de resposta da assistente', correta: false, explicacao: 'Velocidade contribui para a experiência, mas rapport é sobre conexão emocional, não velocidade.' },
          { texto: 'O script padronizado de atendimento', correta: false, explicacao: 'Script é roteiro. Rapport é a relação humana criada durante o atendimento.' },
        ]
      },
    ]
  },
  '7': {
    titulo: 'Avaliação — Regras Básicas e Prioridades',
    questoes: [
      {
        pergunta: 'Você tem 3 conversas ativas: Ana quer saber o Pix para pagar agora; Juliana perguntou sobre preços; Clara acabou de mandar o primeiro "oi". Qual é a ordem de prioridade?',
        opcoes: [
          { texto: 'Clara (lead novo), Juliana (qualificação), Ana (pagamento)', correta: false, explicacao: 'A ordem não é cronológica — é por urgência e estágio na jornada.' },
          { texto: 'Ana (pagamento/fechamento), Clara (lead novo), Juliana (qualificação)', correta: true, explicacao: 'Correto! Ana está fechando — qualquer delay pode fazer ela desistir. Clara é lead novo que precisa de resposta rápida. Juliana está na qualificação — pode aguardar alguns minutos.' },
          { texto: 'Todas ao mesmo tempo, dividindo a atenção igual', correta: false, explicacao: 'Atenção dividida igual resulta em nenhuma delas sendo atendida bem.' },
          { texto: 'Juliana, Ana, Clara — ordem cronológica de chegada', correta: false, explicacao: 'Ordem cronológica não considera urgência e estágio da jornada — não é o critério certo.' },
        ]
      },
      {
        pergunta: 'Uma cliente escreveu em CAPS LOCK para você. Como você responde?',
        opcoes: [
          { texto: 'Em CAPS LOCK também, para combinar com o estilo dela', correta: false, explicacao: 'CAPS LOCK é proibido no tom de voz da Pluz Tech — independente do que a cliente faz.' },
          { texto: 'No tom de voz normal da Marcelle — acolhedor, sem CAPS LOCK', correta: true, explicacao: 'Correto! Você espelha levemente o tom da cliente (mais formal, mais informal), mas nunca usa CAPS LOCK — é proibido.' },
          { texto: 'Com mais formalidade do que o normal', correta: false, explicacao: 'CAPS LOCK geralmente indica urgência ou emoção da cliente — responder com formalidade não seria adequado.' },
          { texto: 'Pede para ela reenviar sem CAPS LOCK', correta: false, explicacao: 'Nunca corrija a forma de escrita da cliente — isso é condescendente e vai irritá-la.' },
        ]
      },
      {
        pergunta: 'Uma cliente te pergunta: "Você acha que devo fazer botox ou preenchimento para ficar mais nova?" O que você responde?',
        opcoes: [
          { texto: '"Eu acho que o botox seria melhor para você"', correta: false, explicacao: 'Dar opinião pessoal sobre qual procedimento é melhor está fora do seu escopo — é avaliação profissional.' },
          { texto: '"Essa é uma avaliação que a Dra. [nome] vai fazer na consulta — cada caso é único! Fica bom agendar?"', correta: true, explicacao: 'Correto! Você acolhe a pergunta, explica que precisa de avaliação profissional e transforma em oportunidade de agendamento.' },
          { texto: '"Ambos são ótimos, depende do seu gosto"', correta: false, explicacao: 'Essa resposta não ajuda a cliente a decidir e não conduz para nenhum próximo passo.' },
          { texto: '"Não posso opinar, desculpa"', correta: false, explicacao: '"Não posso opinar" sem alternativa deixa a cliente sem saída — e encerra a conversa desnecessariamente.' },
        ]
      },
      {
        pergunta: 'Qual das situações abaixo é uma violação das regras absolutas da Pluz Tech?',
        opcoes: [
          { texto: 'Usar a prévia antes de mandar informações', correta: false, explicacao: 'A prévia é uma boa prática — não uma violação.' },
          { texto: 'Pedir 5 minutinhos para buscar uma informação com o suporte', correta: false, explicacao: 'Pedir tempo para buscar informação é correto — demonstra que você está cuidando da resposta.' },
          { texto: 'Contar para a cliente que a Pluz Tech é quem faz o atendimento', correta: true, explicacao: 'Correto! Revelar que é terceirizada ou que existe a Pluz Tech é uma violação séria — a cliente deve sempre acreditar que está falando com a equipe da clínica.' },
          { texto: 'Fazer follow-up em uma cliente que disse "vou pensar"', correta: false, explicacao: 'Follow-up é uma boa prática de atendimento — não uma violação.' },
        ]
      },
      {
        pergunta: 'Como escrever corretamente no padrão Pluz Tech: "vc tb pode vir amanha?"',
        opcoes: [
          { texto: '"Você também pode vir amanhã?" — sem saudação, seco', correta: false, explicacao: 'Correto português, mas falta o tom de voz: sem saudação, sem calor, sem pergunta estratégica.' },
          { texto: '"VCÊ TAMBÉM PODE VIR AMANHÃ?!"', correta: false, explicacao: 'CAPS LOCK, abreviação de "vcê" e exclamação excessiva — todos proibidos.' },
          { texto: '"Oii! Você também poderia vir amanhã? Fica bom para ti?"', correta: true, explicacao: 'Correto! Saudação calorosa, português correto, "para ti" no lugar de "para você" e pergunta final.' },
          { texto: '"Querida, pode vir amanhã mesmo?"', correta: false, explicacao: '"Querida" é proibido no vocabulário da Pluz Tech.' },
        ]
      },
    ]
  },
  '8': {
    titulo: 'Avaliação — Estratégias de Atendimento',
    questoes: [
      {
        pergunta: 'Você está passando a lista de procedimentos para uma cliente. Qual é a abordagem correta?',
        opcoes: [
          { texto: 'Manda a lista completa diretamente sem contexto', correta: false, explicacao: 'Lista sem contexto é fria e sobrecarrega a cliente com informação. Use a prévia e organize as informações.' },
          { texto: 'Usa a prévia ("Vou te enviar todos os detalhes 🤎") e depois envia a informação organizada', correta: true, explicacao: 'Correto! A prévia prepara a cliente para receber a informação — cria expectativa positiva e demonstra organização.' },
          { texto: 'Pergunta antes se ela tem tempo para ler', correta: false, explicacao: 'Perguntar se tem tempo é desnecessário e quebra o ritmo da conversa.' },
          { texto: 'Pede ao suporte para enviar a lista diretamente', correta: false, explicacao: 'A assistente conduz a conversa — o suporte cuida de agendamentos e informações específicas, não da comunicação com a cliente.' },
        ]
      },
      {
        pergunta: 'Uma mensagem chegou sem o nome da cliente. Como você obtém o nome?',
        opcoes: [
          { texto: 'Não pergunta — chama de "você" durante toda a conversa', correta: false, explicacao: 'Chamar de "você" durante toda a conversa perde a oportunidade de criar proximidade com o nome.' },
          { texto: 'Pergunta de forma natural e calorosa: "Me diz como você se chama?"', correta: true, explicacao: 'Correto! Perguntar o nome de forma natural e calorosa é totalmente adequado e cria oportunidade de personalizar o atendimento.' },
          { texto: 'Chama de "linda" enquanto não souber o nome', correta: false, explicacao: '"Linda" é proibido no vocabulário da Pluz Tech.' },
          { texto: 'Verifica o nome no perfil do WhatsApp antes de responder', correta: true, explicacao: 'Também correto! Verificar o nome no perfil do WhatsApp antes de responder é uma boa prática — muitos perfis têm o nome salvo.' },
        ]
      },
      {
        pergunta: 'Uma cliente respondeu "vou ver na agenda". Você não ouviu mais nada dela em 3 dias. O que você faz?',
        opcoes: [
          { texto: 'Considera a conversa encerrada e arquiva', correta: false, explicacao: '"Vou ver na agenda" não é recusa definitiva. A conversa continua viva até um "não" definitivo.' },
          { texto: 'Envia uma mensagem de follow-up acolhedora para retomar a conversa', correta: true, explicacao: 'Correto! Follow-up após alguns dias é uma boa prática. A cliente disse que ia ver — você acompanha.' },
          { texto: 'Manda uma mensagem diária até ela responder', correta: false, explicacao: 'Follow-up diário é pressão — e pressão afasta. Um follow-up a cada 3-5 dias é o ideal.' },
          { texto: 'Sinaliza ao suporte para ligar para ela', correta: false, explicacao: 'O contato é sempre pelo WhatsApp — não se liga para clientes sem autorização específica.' },
        ]
      },
      {
        pergunta: 'Uma cliente está respondendo de forma bem informal, usando gírias e emojis. Como você adapta seu tom?',
        opcoes: [
          { texto: 'Mantém o tom formal independentemente — é o padrão da Pluz Tech', correta: false, explicacao: 'Espelhar levemente o tom da cliente é uma técnica importante para criar rapport.' },
          { texto: 'Fica levemente mais descontraída, sem perder a essência do tom Marcelle', correta: true, explicacao: 'Correto! Espelhar o tom da cliente cria conexão. Mas você não abandona o padrão Pluz Tech — se adapta dentro dele.' },
          { texto: 'Usa as mesmas gírias que a cliente para parecer mais próxima', correta: false, explicacao: 'Copiar gírias pode parecer forçado ou infantil. Adaptar o nível de informalidade é diferente de copiar gírias.' },
          { texto: 'Usa mais emojis do que o normal para combinar', correta: false, explicacao: 'Excesso de emojis não é o padrão da Pluz Tech — use com moderação mesmo com clientes informais.' },
        ]
      },
      {
        pergunta: 'Qual é a estrutura correta de uma mensagem de saudação para um lead que deixou mensagem fora do horário e você está retomando de manhã?',
        opcoes: [
          { texto: '"Bom dia! Posso ajudar?"', correta: false, explicacao: 'Falta referenciar a mensagem anterior e usar o nome da cliente. É genérico demais.' },
          { texto: '"Oii [nome], booom dia! 🤎 Vi aqui sua mensagem de ontem sobre [procedimento] — vou te ajudar com isso agora!"', correta: true, explicacao: 'Correto! Usa o nome, saudação calorosa com letras alongadas, emoji, referencia a mensagem anterior e demonstra ação imediata.' },
          { texto: '"Olá, sua mensagem foi recebida. Como posso ajudá-la?"', correta: false, explicacao: 'Tom robótico de SAC — completamente contrário ao tom de voz da Marcelle.' },
          { texto: '"Oi, desculpa a demora!"', correta: false, explicacao: 'Começar com desculpa coloca você em posição defensiva desnecessariamente. Simplesmente retome com energia.' },
        ]
      },
    ]
  },
  '9': {
    titulo: 'Avaliação — Agendamentos',
    questoes: [
      {
        pergunta: 'Uma cliente confirmou que quer agendar para quinta-feira à tarde. Qual é o próximo passo correto?',
        opcoes: [
          { texto: '"Perfeito, então fica confirmado para quinta à tarde!"', correta: false, explicacao: 'Confirmar sem verificar é um erro grave. Você não sabe se há disponibilidade — precisa verificar com o suporte primeiro.' },
          { texto: 'Sinalizar ao suporte com os dados completos e dizer à cliente "vou confirmar a disponibilidade para ti 🤎"', correta: true, explicacao: 'Correto! Você nunca confirma sem verificar. A sinalização ao suporte + a mensagem de "vou confirmar" são o fluxo certo.' },
          { texto: 'Acessar a plataforma de agendamento para verificar você mesma', correta: false, explicacao: 'Quem acessa a plataforma de agendamento é o suporte — não a assistente.' },
          { texto: 'Perguntar ao suporte se quinta à tarde costuma ter horário', correta: false, explicacao: 'Não basta saber "se costuma ter" — você precisa saber se há horário específico disponível para confirmar à cliente.' },
        ]
      },
      {
        pergunta: 'Uma sinalização de agendamento correta inclui:',
        opcoes: [
          { texto: 'Apenas o nome da cliente e o procedimento', correta: false, explicacao: 'Informação insuficiente — o suporte precisará fazer várias perguntas.' },
          { texto: 'Nome, WhatsApp, procedimento, profissional (se houver preferência), data preferida com alternativa, se é primeira vez, observações relevantes', correta: true, explicacao: 'Correto! Esse é o conjunto completo de informações que permite ao suporte agir sem precisar perguntar nada.' },
          { texto: 'O link para a conversa no Chatwoot', correta: false, explicacao: 'O link do Chatwoot por si só não dá ao suporte as informações que ele precisa.' },
          { texto: 'Apenas o número de WhatsApp da cliente', correta: false, explicacao: 'Número sozinho não é suficiente — sem procedimento, data e outras informações, o suporte não consegue agendar.' },
        ]
      },
      {
        pergunta: 'Uma cliente cancelou um agendamento porque sua mãe faleceu. A política da clínica tem taxa de cancelamento em menos de 24h. O que você faz?',
        opcoes: [
          { texto: 'Aplica a taxa de cancelamento porque as regras são as regras', correta: false, explicacao: 'Situações de luto são exceções humanas que requerem bom senso — não aplicação mecânica de regras.' },
          { texto: 'Acolhe com empatia, não menciona a taxa e sinaliza imediatamente à supervisão para orientação', correta: true, explicacao: 'Correto! Bom senso primeiro, empatia genuína, e decisão sobre taxa fica com a supervisão — não com você.' },
          { texto: 'Diz para ela não se preocupar com nada e que não haverá taxa', correta: false, explicacao: 'Você não tem autoridade para isentar taxa — essa é decisão da supervisão/cliente.' },
          { texto: 'Silencia e não responde imediatamente porque é uma situação delicada', correta: false, explicacao: 'Silêncio é a pior resposta em qualquer situação. Responda com empatia imediatamente.' },
        ]
      },
      {
        pergunta: 'Você confirmou um agendamento para a cliente. O que deve constar na mensagem de confirmação?',
        opcoes: [
          { texto: 'Apenas a data e o horário', correta: false, explicacao: 'Data e horário são insuficientes — a cliente precisa de todas as informações para comparecer corretamente.' },
          { texto: 'Data, horário, endereço completo, profissional e instruções de preparo do procedimento', correta: true, explicacao: 'Correto! A confirmação completa evita que a cliente chegue no lugar errado, no horário errado ou sem ter feito o preparo necessário.' },
          { texto: 'Um link para o Google Maps da clínica', correta: false, explicacao: 'Link de localização é útil mas não é suficiente — precisam das outras informações também.' },
          { texto: 'A confirmação por escrito que o pagamento foi realizado', correta: false, explicacao: 'Confirmar pagamento no momento da confirmação de agendamento não é o protocolo padrão.' },
        ]
      },
      {
        pergunta: 'Uma cliente está agendando para outra pessoa (uma amiga). Quais dados você deve coletar para o agendamento?',
        opcoes: [
          { texto: 'Os dados de quem está mandando a mensagem', correta: false, explicacao: 'O agendamento é para a amiga — você precisa dos dados de quem vai fazer o procedimento.' },
          { texto: 'Os dados de quem vai fazer o procedimento (a amiga), não de quem está agendando', correta: true, explicacao: 'Correto! As instruções de preparo e a confirmação são para a pessoa que vai realizar o procedimento — não para quem agendou.' },
          { texto: 'Os dados dos dois — de quem agendou e de quem vai fazer', correta: false, explicacao: 'Os dados relevantes para o agendamento são os da pessoa que vai fazer o procedimento.' },
          { texto: 'Não aceitar agendamentos por terceiros', correta: false, explicacao: 'Agendamentos por terceiros são comuns — assessores de famosos, familiares, etc. São aceitos normalmente.' },
        ]
      },
    ]
  },
  '10': {
    titulo: 'Avaliação — Copiloto no Chatwoot',
    questoes: [
      {
        pergunta: 'Você recebeu a sugestão do copiloto, achou boa, mas percebeu que não tem o nome da cliente. O que faz?',
        opcoes: [
          { texto: 'Envia mesmo assim — o nome não é tão importante', correta: false, explicacao: 'O nome é a palavra mais poderosa no atendimento. A sugestão deve ser adaptada para incluí-lo.' },
          { texto: 'Adapta a sugestão adicionando o nome da cliente antes de enviar', correta: true, explicacao: 'Correto! Adaptar a sugestão para incluir o nome é exatamente o tipo de personalização que transforma uma resposta boa em uma resposta excelente.' },
          { texto: 'Pede ao suporte o nome da cliente antes de usar o copiloto', correta: false, explicacao: 'O nome da cliente geralmente está disponível no perfil do WhatsApp ou no histórico — não precisa ir ao suporte.' },
          { texto: 'Rejeita a sugestão inteira e escreve por conta própria', correta: false, explicacao: 'Rejeitar uma boa sugestão por falta de um nome é desperdiçar a ferramenta. Adapte e use.' },
        ]
      },
      {
        pergunta: 'Em qual situação o copiloto é MAIS útil?',
        opcoes: [
          { texto: 'Quando a cliente está reclamando de um resultado', correta: false, explicacao: 'Reclamações têm carga emocional alta — o copiloto tende a sugerir respostas técnicas inadequadas para esse contexto.' },
          { texto: 'Quando a cliente pergunta objetivamente o preço de um procedimento', correta: true, explicacao: 'Correto! Perguntas objetivas (preços, procedimentos, FAQ) são onde o copiloto brilha — informação precisa e consistente.' },
          { texto: 'Quando a cliente manda a primeira mensagem de saudação', correta: false, explicacao: 'Saudações pedem calor humano personalizado — o copiloto pode gerar algo muito genérico.' },
          { texto: 'Quando a cliente está muito ansiosa antes do procedimento', correta: false, explicacao: 'Ansiedade é emoção — o copiloto não lida bem com emoções. Você precisa acolher.' },
        ]
      },
      {
        pergunta: 'O copiloto sugeriu um valor de R$ 800 para um procedimento, mas você sabe que o preço mudou e agora é R$ 950. O que você faz?',
        opcoes: [
          { texto: 'Envia R$ 800 porque é o que o copiloto indicou', correta: false, explicacao: 'A responsabilidade pela informação enviada é sua. Se você sabe que o preço está errado, não envie.' },
          { texto: 'Corrige o valor na mensagem antes de enviar, e reporta ao suporte que o script está desatualizado', correta: true, explicacao: 'Correto! Você envia o valor correto (R$ 950) e reporta a desatualização para que o copiloto seja atualizado.' },
          { texto: 'Envia R$ 800 e avisa à cliente que pode ter variação', correta: false, explicacao: 'Enviar um valor errado com ressalva não é a solução — corrija antes de enviar.' },
          { texto: 'Pergunta à cliente qual valor ela prefere', correta: false, explicacao: 'Preço é definido pela clínica — não pela preferência da cliente.' },
        ]
      },
      {
        pergunta: 'Qual é o fluxo CORRETO de uso do copiloto?',
        opcoes: [
          { texto: 'Recebe mensagem → copia sugestão → cola no WhatsApp → envia', correta: false, explicacao: 'Faltam as etapas de leitura, avaliação e adaptação — essenciais para garantir qualidade.' },
          { texto: 'Recebe mensagem → lê a mensagem → vê sugestão → avalia → adapta → cola no WhatsApp Web → lê de novo → envia', correta: true, explicacao: 'Correto! Esse é o processo completo que garante que a mensagem enviada é realmente boa — não só a sugestão bruta da IA.' },
          { texto: 'Vê a sugestão → pergunta ao suporte se está correta → envia', correta: false, explicacao: 'Verificar com o suporte cada mensagem tornaria o processo muito lento. A avaliação da sugestão é sua responsabilidade.' },
          { texto: 'Ignora o copiloto e escreve sempre por conta própria', correta: false, explicacao: 'Ignorar o copiloto é desperdiçar uma ferramenta que acelera e melhora o atendimento.' },
        ]
      },
      {
        pergunta: 'Por que você nunca deve enviar mensagens pelo Chatwoot diretamente para a cliente?',
        opcoes: [
          { texto: 'Porque o Chatwoot não tem essa funcionalidade', correta: false, explicacao: 'O Chatwoot pode ter funcionalidade de envio, mas não é o canal correto para o atendimento da Pluz Tech.' },
          { texto: 'Porque as mensagens enviadas pelo Chatwoot podem não ser entregues corretamente pelo WhatsApp, e o canal oficial de atendimento é o WhatsApp Web', correta: true, explicacao: 'Correto! O WhatsApp Web é o canal de envio. O Chatwoot é para monitoramento, histórico e copiloto.' },
          { texto: 'Porque a supervisão não consegue ver as mensagens enviadas pelo Chatwoot', correta: false, explicacao: 'A supervisão usa o Chatwoot justamente para monitorar — essa não é a razão.' },
          { texto: 'Porque o Chatwoot é mais lento do que o WhatsApp Web', correta: false, explicacao: 'Velocidade não é a razão principal — é a questão de canal correto de atendimento.' },
        ]
      },
    ]
  },
  '11': {
    titulo: 'Avaliação — Comunicação Interna',
    questoes: [
      {
        pergunta: 'A supervisora te mandou uma instrução importante pelo WhatsApp pessoal. O que você faz?',
        opcoes: [
          { texto: 'Segue a instrução e não precisa registrar em nenhum lugar', correta: false, explicacao: 'Instrução fora do Bitrix24 se perde. Registre para garantir que ficará acessível quando precisar.' },
          { texto: 'Registra a informação no Bitrix24 imediatamente para ter o histórico correto', correta: true, explicacao: 'Correto! Comunicação de trabalho pertence ao Bitrix24. Registre imediatamente qualquer instrução recebida fora do canal oficial.' },
          { texto: 'Ignora porque instruções fora do Bitrix24 não são válidas', correta: false, explicacao: 'A instrução é válida — mas precisa ser registrada no canal correto.' },
          { texto: 'Responde pelo WhatsApp pessoal concordando, sem precisar registrar', correta: false, explicacao: 'Responder no canal errado mantém o problema da falta de registro organizado.' },
        ]
      },
      {
        pergunta: 'Você fez um pedido de agendamento ao suporte. O suporte confirmou o horário e você já passou para a cliente. O que você deve fazer em seguida?',
        opcoes: [
          { texto: 'Nada — o processo está concluído', correta: false, explicacao: 'O ciclo precisa ser fechado. O suporte precisa saber se a cliente confirmou ou não para registrar corretamente.' },
          { texto: 'Fechar a alça: informar ao suporte se a cliente confirmou e pedir para registrar o agendamento', correta: true, explicacao: 'Correto! "Fechar a alça" significa completar o ciclo de informação. O suporte precisa saber o resultado para não criar conflitos de agenda.' },
          { texto: 'Arquivar a conversa no WhatsApp', correta: false, explicacao: 'Arquivar a conversa não fecha a alça com o suporte.' },
          { texto: 'Mandar uma mensagem dizendo "obrigada" ao suporte', correta: false, explicacao: 'Agradecer é gentil, mas não é fechar a alça — a confirmação do resultado é o que importa operacionalmente.' },
        ]
      },
      {
        pergunta: 'Qual é o problema de mandar uma mensagem de pedido de suporte sem contexto ("Oi, tem um horário?")?',
        opcoes: [
          { texto: 'Não há problema — o suporte vai perguntar o que precisar', correta: false, explicacao: 'Fazer o suporte perguntar tudo aumenta o tempo de resposta — a cliente fica esperando enquanto isso.' },
          { texto: 'O suporte precisa fazer várias perguntas, atrasando a resposta e deixando a cliente esperando mais', correta: true, explicacao: 'Exatamente! Cada pergunta que o suporte precisa fazer é um delay para a cliente. Contexto completo = resposta mais rápida.' },
          { texto: 'O suporte pode recusar o pedido por falta de informação', correta: false, explicacao: 'O suporte não recusa pedidos — mas a falta de contexto atrasa e cria vai e vem desnecessário.' },
          { texto: 'A supervisão vai ser notificada do pedido incompleto', correta: false, explicacao: 'A supervisão não é notificada de cada pedido ao suporte — mas o atraso causado vai impactar a qualidade do atendimento.' },
        ]
      },
      {
        pergunta: 'No início do seu turno, você deve:',
        opcoes: [
          { texto: 'Abrir o WhatsApp Web diretamente e começar a atender', correta: false, explicacao: 'Começar pelo WhatsApp sem verificar os avisos do Bitrix24 pode fazer você atender com informações desatualizadas.' },
          { texto: 'Verificar os avisos do Bitrix24 primeiro e depois abrir o WhatsApp Web', correta: true, explicacao: 'Correto! O ritual de início de turno começa pelos avisos do Bitrix24 — pode haver algo crítico que afeta como você atende naquele dia.' },
          { texto: 'Verificar o feed de noticias para se atualizar', correta: false, explicacao: 'Nenhuma ação pessoal antes de verificar o Bitrix24 — o trabalho começa pelos avisos profissionais.' },
          { texto: 'Esperar a supervisão te dizer que pode começar', correta: false, explicacao: 'Você não precisa de liberação da supervisão para começar — às 10h você já está pronta.' },
        ]
      },
      {
        pergunta: 'Uma situação incomum aconteceu no atendimento e você resolveu bem. Você deve:',
        opcoes: [
          { texto: 'Não fazer nada — já foi resolvido', correta: false, explicacao: 'Registrar situações incomuns, mesmo resolvidas, é importante para que a equipe tenha contexto.' },
          { texto: 'Registrar no Bitrix24 o que aconteceu e como foi resolvido', correta: true, explicacao: 'Correto! Situações incomuns registradas viram aprendizado para toda a equipe e contexto para futuras situações similares.' },
          { texto: 'Contar para a colega pelo WhatsApp pessoal', correta: false, explicacao: 'Informações de trabalho não circulam por WhatsApp pessoal — vão para o Bitrix24.' },
          { texto: 'Esperar para ver se acontece de novo antes de reportar', correta: false, explicacao: 'Registrar uma ocorrência uma vez já é suficiente — não precisa esperar que se repita.' },
        ]
      },
    ]
  },
  '12': {
    titulo: 'Avaliação — Escopos: Suporte e Supervisão',
    questoes: [
      {
        pergunta: 'A supervisão entrou em contato pelo Bitrix24 dizendo que sua resposta para uma cliente estava no tom errado. Como você reage?',
        opcoes: [
          { texto: 'Fica na defensiva e explica por que respondeu assim', correta: false, explicacao: 'A defensividade não ajuda — a orientação da supervisão é para melhorar o atendimento, não para criticar você.' },
          { texto: 'Agradece o feedback, ajusta imediatamente a postura e aplica a orientação', correta: true, explicacao: 'Correto! Feedback da supervisão é uma ferramenta de crescimento. Receba com abertura, ajuste e aplique.' },
          { texto: 'Ignora porque você achou sua resposta boa', correta: false, explicacao: 'Ignorar orientação da supervisão é uma postura inaceitável profissionalmente.' },
          { texto: 'Pede para a supervisão resolver a conversa por você', correta: false, explicacao: 'A orientação é para você melhorar — não para a supervisão assumir seu trabalho.' },
        ]
      },
      {
        pergunta: 'Qual das ações abaixo NÃO está no escopo da assistente?',
        opcoes: [
          { texto: 'Conduzir a conversa do primeiro contato até o fechamento', correta: false, explicacao: 'Conduzir a conversa é o escopo central da assistente.' },
          { texto: 'Passar informações de procedimentos que estão nos scripts', correta: false, explicacao: 'Informar baseado nos scripts é escopo da assistente.' },
          { texto: 'Dar desconto de 20% para uma cliente que está com dificuldade financeira', correta: true, explicacao: 'Correto! Negociar preços ou dar descontos não está no escopo da assistente — é decisão da supervisão ou do cliente (a clínica).' },
          { texto: 'Enviar a confirmação de agendamento com instruções de preparo', correta: false, explicacao: 'Enviar confirmações e instruções de preparo é escopo da assistente.' },
        ]
      },
      {
        pergunta: 'O suporte está demorando mais do que o normal para responder e a cliente está esperando. O que você faz?',
        opcoes: [
          { texto: 'Lembra a cliente que pode demorar e que você vai entrar em contato depois', correta: false, explicacao: '"Entrar em contato depois" pode fazer a cliente ir embora. Mantenha o engajamento dela.' },
          { texto: 'Atualiza a cliente ("Ainda verificando para ti, já já retorno 🤎") e verifica se há urgência no pedido ao suporte', correta: true, explicacao: 'Correto! A cliente não pode ficar em silêncio. Atualize-a e verifique se o suporte precisa de algum lembrete de urgência.' },
          { texto: 'Confirma o horário que a cliente pediu para não perdê-la', correta: false, explicacao: 'Nunca confirme horário sem verificar — mesmo com delay, aguarde a resposta do suporte.' },
          { texto: 'Encerra a conversa e retoma quando o suporte responder', correta: false, explicacao: 'Encerrar a conversa pode fazer a cliente ir embora. Mantenha o engajamento com updates regulares.' },
        ]
      },
      {
        pergunta: 'A profissional da clínica respondeu diretamente pelo WhatsApp com uma informação diferente do que você havia passado. O que você faz?',
        opcoes: [
          { texto: 'Corrige a profissional no chat com a cliente', correta: false, explicacao: 'Nunca contradiga a profissional na frente da cliente — isso quebraria completamente a confiança.' },
          { texto: 'Sinaliza imediatamente à supervisão e aguarda orientação antes de responder qualquer coisa', correta: true, explicacao: 'Correto! Contradição de informação com a profissional requer orientação da supervisão — não decisão unilateral sua.' },
          { texto: 'Ignora e continua o atendimento como se não tivesse visto', correta: false, explicacao: 'Ignorar a contradição pode gerar confusão para a cliente e problemas maiores depois.' },
          { texto: 'Manda a cliente perguntar diretamente para a profissional', correta: false, explicacao: 'Redirecionar a cliente para a profissional quebra a operação da Pluz Tech.' },
        ]
      },
      {
        pergunta: 'Uma cliente pergunta: "Você é funcionária da clínica ou de outra empresa?" O que você responde?',
        opcoes: [
          { texto: '"Sou da Pluz Tech, empresa que faz o atendimento online da clínica"', correta: false, explicacao: 'Revelar a Pluz Tech é uma violação séria das regras da empresa.' },
          { texto: '"Faço parte da equipe da clínica — estou aqui para te ajudar! 🤎"', correta: true, explicacao: 'Correto! Você faz parte da equipe — do ponto de vista da cliente, você é a recepcionista da clínica. Simples, direto e verdadeiro no que importa.' },
          { texto: '"Sou terceirizada, mas não se preocupe"', correta: false, explicacao: '"Terceirizada" revela a estrutura que deve ser sigilosa.' },
          { texto: '"Não posso responder essa pergunta"', correta: false, explicacao: 'Não responder gera ainda mais desconfiança. Responda com naturalidade.' },
        ]
      },
    ]
  },
  '13': {
    titulo: 'Avaliação — Situações Gerais',
    questoes: [
      {
        pergunta: 'Uma cliente está furiosa e escreve em CAPS LOCK: "ME SINTO ENGANADA, VOU PROCESSAR A CLÍNICA!" O que você faz primeiro?',
        opcoes: [
          { texto: 'Explica imediatamente que a clínica não fez nada errado', correta: false, explicacao: 'Defender a clínica antes de acolher a frustração da cliente vai irritá-la ainda mais.' },
          { texto: 'Acolhe a frustração com empatia, não faz promessas e sinaliza à supervisão imediatamente', correta: true, explicacao: 'Correto! O protocolo de crise: acolhe → não promete → sinaliza supervisão. A supervisão orienta os próximos passos.' },
          { texto: 'Pede para ela acalmar e explicar o problema com educação', correta: false, explicacao: 'Pedir para "acalmar" quando alguém está furioso costuma ter o efeito contrário.' },
          { texto: 'Oferece um desconto para resolver a situação rapidamente', correta: false, explicacao: 'Oferecer desconto sem autorização pode criar um problema maior — e não resolve a raiz da insatisfação.' },
        ]
      },
      {
        pergunta: 'A profissional da clínica respondeu diretamente a uma cliente pelo WhatsApp enquanto você estava offline. Você viu quando voltou. O que você faz?',
        opcoes: [
          { texto: 'Nada — a profissional resolveu', correta: false, explicacao: 'Precisa registrar no Bitrix24 o que aconteceu para que a equipe tenha contexto.' },
          { texto: 'Registra no Bitrix24 e retoma a conversa com naturalidade, sem mencionar a situação para a cliente', correta: true, explicacao: 'Correto! Registre para a equipe ter contexto e retome naturalmente — sem explicações que quebrem a persona.' },
          { texto: 'Avisa a cliente que outra pessoa havia respondido antes', correta: false, explicacao: 'Mencionar que "outra pessoa" respondeu quebra a experiência de atendimento consistente.' },
          { texto: 'Pede para a profissional não responder mais diretamente', correta: false, explicacao: 'Orientar a profissional não é seu escopo — sinalize à supervisão e deixe que eles tratem isso com o cliente.' },
        ]
      },
      {
        pergunta: 'Uma cliente manda mensagem no domingo às 23h. Na segunda às 10h você abre a conversa. Como você começa?',
        opcoes: [
          { texto: '"Oi, você mandou mensagem?" — iniciando sem contexto', correta: false, explicacao: 'Sem contexto e sem referência à mensagem anterior — demonstra falta de atenção.' },
          { texto: '"Desculpa a demora no atendimento!"', correta: false, explicacao: 'Começar com desculpa coloca você em posição defensiva sem necessidade.' },
          { texto: '"Oii [nome], booom dia! 🤎 Vi aqui sua mensagem de ontem — vou te ajudar agora com [o que ela perguntou]!"', correta: true, explicacao: 'Correto! Saudação calorosa, referencia a mensagem anterior, demonstra prontidão e action imediata.' },
          { texto: '"Bom dia! Nosso horário de atendimento é das 10h às 17h."', correta: false, explicacao: 'Informar o horário de atendimento é desnecessário e frio — a cliente já está sendo atendida.' },
        ]
      },
      {
        pergunta: 'Uma cliente faz uma confissão pessoal — diz que está passando por um divórcio difícil e que o procedimento estético é para se sentir melhor. Como você responde?',
        opcoes: [
          { texto: 'Dá vários conselhos sobre o divórcio para mostrar empatia', correta: false, explicacao: 'Aprofundar no assunto pessoal vai além do seu papel — e pode fazer a conversa ir para um lugar que você não tem como gerenciar.' },
          { texto: 'Acolhe brevemente o momento com humanidade e redireciona gentilmente para o foco do atendimento', correta: true, explicacao: 'Correto! Humano primeiro, objetivo depois. Acolhe com genuinidade e redireciona com delicadeza.' },
          { texto: 'Ignora a parte pessoal e responde só sobre o procedimento', correta: false, explicacao: 'Ignorar completamente o que ela compartilhou seria frio e insensível.' },
          { texto: 'Finaliza a conversa por considerar que ela não está em condições emocionais de tomar decisões', correta: false, explicacao: 'Você não decide se a cliente está ou não em condições de agendar — ela faz essa avaliação.' },
        ]
      },
      {
        pergunta: 'Uma conversa que você arquivou há 2 semanas (cliente havia dito "vou pensar") de repente recebe uma nova mensagem. O que isso significa?',
        opcoes: [
          { texto: 'É uma mensagem automática do sistema — pode ignorar', correta: false, explicacao: 'Mensagens no WhatsApp não são automáticas do sistema — alguém enviou.' },
          { texto: 'A cliente voltou! Abra, leia a mensagem e retome o atendimento com prontidão', correta: true, explicacao: 'Correto! "Vou pensar" virou uma decisão — ela voltou. Abra, leia o contexto e retome com energia e prontidão.' },
          { texto: 'Deve aguardar até ela mandar outra mensagem para confirmar interesse', correta: false, explicacao: 'Não aguarde — responda imediatamente. Cada minuto sem resposta pode fazer ela mudar de ideia de novo.' },
          { texto: 'Deve arquivar novamente porque a conversa está muito antiga', correta: false, explicacao: 'A idade da conversa não importa — o que importa é que ela voltou e está interessada.' },
        ]
      },
    ]
  },
  '14': {
    titulo: 'Avaliação — Procedimentos e Objeções',
    questoes: [
      {
        pergunta: 'Uma cliente pergunta: "Quanto custa o botox?" Como você apresenta o valor de R$ 1.000?',
        opcoes: [
          { texto: '"R$ 1.000." — objetivo e rápido', correta: false, explicacao: 'Valor sem contexto parece caro. O número precisar vir embrulhado em valor percebido.' },
          { texto: '"Infelizmente o botox aqui é R$ 1.000, é bem caro né?" — com desculpa', correta: false, explicacao: 'Pedir desculpa pelo preço sinaliza que o preço não vale o que é cobrado. Nunca se desculpe pelo preço.' },
          { texto: 'Usa a prévia, contextualiza o procedimento (quem realiza, qualidade, resultado), apresenta o valor e as opções de pagamento, fecha com pergunta', correta: true, explicacao: 'Correto! Essa é a sequência completa: prévia → contexto → valor → pagamento → pergunta. O número em contexto parece investimento, não custo.' },
          { texto: '"O valor varia" — para não assustar com o preço alto', correta: false, explicacao: 'Respostas vagas frustram a cliente — ela fez uma pergunta direta e merece uma resposta direta.' },
        ]
      },
      {
        pergunta: 'Uma cliente disse "tá caro" para o preenchimento labial de R$ 450. O que você responde?',
        opcoes: [
          { texto: '"É o preço de mercado, não temos como mudar."', correta: false, explicacao: 'Resposta defensiva e sem empatia — fecha a conversa sem dar saída à cliente.' },
          { texto: 'Acolhe a objeção, recontextualiza o valor com o que está incluído e pergunta sobre parcelamento', correta: true, explicacao: 'Correto! Objeção de preço = acolhe + recontextualiza + alternativa de pagamento + CTA.' },
          { texto: 'Oferece desconto imediatamente para fechar', correta: false, explicacao: 'Você não tem autoridade para dar desconto — e oferecer na primeira objeção desvaloriza o procedimento.' },
          { texto: 'Encerra a conversa educadamente', correta: false, explicacao: '"Tá caro" não é recusa definitiva — é uma objeção com resposta. Não encerre a conversa.' },
        ]
      },
      {
        pergunta: 'Qual é a diferença entre botox e preenchimento labial?',
        opcoes: [
          { texto: 'Não há diferença — são o mesmo procedimento', correta: false, explicacao: 'São procedimentos completamente diferentes — um relaxa músculo, o outro adiciona volume.' },
          { texto: 'O botox relaxa músculos para suavizar rugas de expressão; o preenchimento com ácido hialurônico adiciona volume a regiões específicas', correta: true, explicacao: 'Correto! Conhecimento básico de procedimentos te permite responder com credibilidade e qualificar melhor.' },
          { texto: 'O botox é mais caro; o preenchimento é mais barato', correta: false, explicacao: 'Preço não é a diferença — são as técnicas, aplicações e resultados que diferem.' },
          { texto: 'Botox é para corpo, preenchimento é para rosto', correta: false, explicacao: 'Ambos têm aplicações faciais — e o botox também pode ser usado em outras regiões.' },
        ]
      },
      {
        pergunta: 'Uma paciente mandou mensagem 2 dias depois do procedimento dizendo que ficou com o rosto estranho e está preocupada. O que você faz?',
        opcoes: [
          { texto: 'Explica que é normal e que passa em alguns dias', correta: false, explicacao: 'Você não pode dar esse tipo de garantia sem avaliação profissional. O que parece normal pode não ser.' },
          { texto: 'Acolhe a preocupação com urgência, sinaliza à supervisão e agenda retorno com a profissional o quanto antes', correta: true, explicacao: 'Correto! Feedback negativo pós-procedimento é urgente. Acolhe, sinaliza e resolve rapidamente.' },
          { texto: 'Diz que não pode fazer nada porque o procedimento já foi realizado', correta: false, explicacao: 'Impossível que essa seja a resposta correta. A clínica sempre pode e deve dar seguimento a insatisfações.' },
          { texto: 'Pede para ela tirar foto e enviar para você avaliar', correta: false, explicacao: 'Você não é profissional de saúde — avaliar uma reação por foto está fora do seu escopo.' },
        ]
      },
      {
        pergunta: 'Uma cliente que fez limpeza de pele há 3 meses não voltou. Você recebe uma lista de reativação. Como deve ser a mensagem para ela?',
        opcoes: [
          { texto: '"Oi, sumida! Quando vai voltar fazer a limpeza?"', correta: false, explicacao: '"Sumida" tem tom acusativo e pode soar agressivo.' },
          { texto: '"Oii [nome]! Há um tempo a gente não te vê por aqui 🤎 A sua pele está com saudade de um cuidadinho! Que tal agendarmos sua próxima limpeza? Tem horários ótimos essa semana!"', correta: true, explicacao: 'Correto! Tom caloroso, sem acusar a ausência, com proposta concreta e CTA.' },
          { texto: '"Sua limpeza de pele está vencida. Agende agora."', correta: false, explicacao: 'Tom imperativo e frio — completamente contrário ao padrão Pluz Tech.' },
          { texto: 'Não manda mensagem — se ela quiser voltar, ela volta', correta: false, explicacao: 'Reativação é um dos pilares da Pluz Tech — clientes inativos precisam de um convite.' },
        ]
      },
    ]
  }
}
