import { M1 } from './m1'
import { M2 } from './m2'
import { M3 } from './m3'
import { M4 } from './m4'
import { M5 } from './m5'
import { M6 } from './m6'
import { M7 } from './m7'
import { M8 } from './m8'
import { M9 } from './m9'
import { M10 } from './m10'
import { M11 } from './m11'
import { M12 } from './m12'
import { M13 } from './m13'
import { M14 } from './m14'
import { QUIZZES } from './quizzes'

export const AULAS_CONTEUDO = {
  ...M1,
  ...M2,
  ...M3,
  ...M4,
  ...M5,
  ...M6,
  ...M7,
  ...M8,
  ...M9,
  ...M10,
  ...M11,
  ...M12,
  ...M13,
  ...M14,
}

export const SIDEBAR_AULAS = [
  // Módulo 1
  { id: '1-1', titulo: 'A história da Pluz Tech e da Marcelle', modulo: 'Bem-vinda à Pluz Tech', concluida: false },
  { id: '1-2', titulo: 'Nossa missão e o que nos move', modulo: 'Bem-vinda à Pluz Tech', concluida: false },
  { id: '1-3', titulo: 'Quem são nossos clientes (ICP)', modulo: 'Bem-vinda à Pluz Tech', concluida: false },
  { id: '1-4', titulo: 'O mercado de estética — oportunidades e dores', modulo: 'Bem-vinda à Pluz Tech', concluida: false },
  { id: '1-5', titulo: 'Nosso diferencial: humano + IA', modulo: 'Bem-vinda à Pluz Tech', concluida: false },
  { id: '1-6', titulo: 'A equipe Pluz Tech e você nela', modulo: 'Bem-vinda à Pluz Tech', concluida: false },
  // Módulo 2
  { id: '2-1', titulo: 'Formato de contratação e horários', modulo: 'Home Office e Contratação', concluida: false },
  { id: '2-2', titulo: 'Os desafios do home office', modulo: 'Home Office e Contratação', concluida: false },
  { id: '2-3', titulo: 'Os benefícios e como aproveitá-los', modulo: 'Home Office e Contratação', concluida: false },
  { id: '2-4', titulo: 'Monte seu ambiente de trabalho ideal', modulo: 'Home Office e Contratação', concluida: false },
  { id: '2-5', titulo: 'Atenção e foco — o recurso mais valioso', modulo: 'Home Office e Contratação', concluida: false },
  // Módulo 3
  { id: '3-1', titulo: 'Chatwoot — visão geral e navegação', modulo: 'Ferramentas', concluida: false },
  { id: '3-2', titulo: 'Chatwoot — macros, etiquetas e copiloto', modulo: 'Ferramentas', concluida: false },
  { id: '3-3', titulo: 'WhatsApp Web — funcionalidades essenciais', modulo: 'Ferramentas', concluida: false },
  { id: '3-4', titulo: 'Bitrix24 — comunicação interna', modulo: 'Ferramentas', concluida: false },
  { id: '3-5', titulo: 'Plataformas de agendamento (visão geral)', modulo: 'Ferramentas', concluida: false },
  // Módulo 4
  { id: '4-1', titulo: 'O que é automação e como ela funciona', modulo: 'Automações e IA', concluida: false },
  { id: '4-2', titulo: 'O que a IA faz bem e o que ela não faz', modulo: 'Automações e IA', concluida: false },
  { id: '4-3', titulo: 'Gatilhos e fluxos automáticos', modulo: 'Automações e IA', concluida: false },
  { id: '4-4', titulo: 'Copiloto — sugestão de resposta em tempo real', modulo: 'Automações e IA', concluida: false },
  { id: '4-5', titulo: 'Você + IA: o melhor dos dois mundos', modulo: 'Automações e IA', concluida: false },
  // Módulo 5
  { id: '5-1', titulo: 'O que é e o que não é seu escopo', modulo: 'Ser Assistente Remota', concluida: false },
  { id: '5-2', titulo: 'Você responde tudo — absolutamente tudo', modulo: 'Ser Assistente Remota', concluida: false },
  { id: '5-3', titulo: 'A estrutura de suporte por trás de você', modulo: 'Ser Assistente Remota', concluida: false },
  { id: '5-4', titulo: 'Quantidade de WhatsApps e rotina de trabalho', modulo: 'Ser Assistente Remota', concluida: false },
  { id: '5-5', titulo: 'Erros — tipos, causas e como evitar', modulo: 'Ser Assistente Remota', concluida: false },
  { id: '5-6', titulo: 'Você representa dois negócios ao mesmo tempo', modulo: 'Ser Assistente Remota', concluida: false },
  // Módulo 6
  { id: '6-1', titulo: 'Termos de marketing e vendas', modulo: 'Dicionário da Assistência', concluida: false },
  { id: '6-2', titulo: 'Termos operacionais — script, copy, condução', modulo: 'Dicionário da Assistência', concluida: false },
  { id: '6-3', titulo: 'Termos de IA e automação', modulo: 'Dicionário da Assistência', concluida: false },
  { id: '6-4', titulo: 'Tom de voz e comunicação', modulo: 'Dicionário da Assistência', concluida: false },
  // Módulo 7
  { id: '7-1', titulo: 'A regra dos 2 em 2 — como distribuir sua atenção', modulo: 'Regras Básicas e Prioridades', concluida: false },
  { id: '7-2', titulo: 'Leitura dinâmica e ordem de prioridades', modulo: 'Regras Básicas e Prioridades', concluida: false },
  { id: '7-3', titulo: 'Português correto — padrões de escrita', modulo: 'Regras Básicas e Prioridades', concluida: false },
  { id: '7-4', titulo: 'O que NUNCA fazer em hipótese alguma', modulo: 'Regras Básicas e Prioridades', concluida: false },
  { id: '7-5', titulo: 'Flexibilidade com bom senso', modulo: 'Regras Básicas e Prioridades', concluida: false },
  // Módulo 8
  { id: '8-1', titulo: 'Saudação e apresentação', modulo: 'Estratégias de Atendimento', concluida: false },
  { id: '8-2', titulo: 'A técnica da prévia', modulo: 'Estratégias de Atendimento', concluida: false },
  { id: '8-3', titulo: 'Chamar pelo nome e criar proximidade', modulo: 'Estratégias de Atendimento', concluida: false },
  { id: '8-4', titulo: 'Finalizar sempre com uma pergunta', modulo: 'Estratégias de Atendimento', concluida: false },
  { id: '8-5', titulo: 'Tom de voz acolhedor — como transmitir emoção por texto', modulo: 'Estratégias de Atendimento', concluida: false },
  { id: '8-6', titulo: 'Quando buscar suporte — e como pedir corretamente', modulo: 'Estratégias de Atendimento', concluida: false },
  { id: '8-7', titulo: 'Condução da conversa do início ao fechamento', modulo: 'Estratégias de Atendimento', concluida: false },
  // Módulo 9
  { id: '9-1', titulo: 'O processo de agendamento — seu papel e o do suporte', modulo: 'Agendamentos', concluida: false },
  { id: '9-2', titulo: 'Como sinalizar para o suporte agendar', modulo: 'Agendamentos', concluida: false },
  { id: '9-3', titulo: 'Remarcações, cancelamentos e reagendamentos', modulo: 'Agendamentos', concluida: false },
  { id: '9-4', titulo: 'Confirmações e lembretes de consulta', modulo: 'Agendamentos', concluida: false },
  { id: '9-5', titulo: 'Situações especiais em agendamentos', modulo: 'Agendamentos', concluida: false },
  // Módulo 10
  { id: '10-1', titulo: 'Como o copiloto funciona', modulo: 'Copiloto no Chatwoot', concluida: false },
  { id: '10-2', titulo: 'Quando usar a sugestão do copiloto', modulo: 'Copiloto no Chatwoot', concluida: false },
  { id: '10-3', titulo: 'Quando NÃO usar a sugestão do copiloto', modulo: 'Copiloto no Chatwoot', concluida: false },
  { id: '10-4', titulo: 'Prévias, adaptações e envio correto', modulo: 'Copiloto no Chatwoot', concluida: false },
  // Módulo 11
  { id: '11-1', titulo: 'Por que não usamos WhatsApp pessoal para trabalho', modulo: 'Comunicação Interna', concluida: false },
  { id: '11-2', titulo: 'Bitrix24 — avisos, tarefas e anotações', modulo: 'Comunicação Interna', concluida: false },
  { id: '11-3', titulo: 'Como pedir suporte com contexto e clareza', modulo: 'Comunicação Interna', concluida: false },
  { id: '11-4', titulo: 'Dar feedback de status — manter a equipe atualizada', modulo: 'Comunicação Interna', concluida: false },
  // Módulo 12
  { id: '12-1', titulo: 'O escopo completo da assistente', modulo: 'Escopos: Suporte e Supervisão', concluida: false },
  { id: '12-2', titulo: 'O que faz o suporte e como ele trabalha para você', modulo: 'Escopos: Suporte e Supervisão', concluida: false },
  { id: '12-3', titulo: 'O papel da supervisão e como ela monitora', modulo: 'Escopos: Suporte e Supervisão', concluida: false },
  // Módulo 13
  { id: '13-1', titulo: 'Mensagens pessoais, propostas e publicidade', modulo: 'Situações Gerais', concluida: false },
  { id: '13-2', titulo: 'Quando a profissional responde — o que fazer', modulo: 'Situações Gerais', concluida: false },
  { id: '13-3', titulo: 'Clientes insatisfeitos e gestão de crise', modulo: 'Situações Gerais', concluida: false },
  { id: '13-4', titulo: 'Situações inesperadas — como se comportar', modulo: 'Situações Gerais', concluida: false },
  { id: '13-5', titulo: 'Conversas arquivadas e mensagens em grupos', modulo: 'Situações Gerais', concluida: false },
  // Módulo 14
  { id: '14-1', titulo: 'Procedimentos mais comuns e informações-chave', modulo: 'Procedimentos e Objeções', concluida: false },
  { id: '14-2', titulo: 'As principais objeções e como responder', modulo: 'Procedimentos e Objeções', concluida: false },
  { id: '14-3', titulo: 'Valor e formas de pagamento — como passar corretamente', modulo: 'Procedimentos e Objeções', concluida: false },
  { id: '14-4', titulo: 'Pós-procedimento e retenção do paciente', modulo: 'Procedimentos e Objeções', concluida: false },
]

export { QUIZZES }
