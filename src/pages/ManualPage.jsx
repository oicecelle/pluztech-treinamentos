import React, { useState } from 'react'
import { Search, ChevronDown, ChevronUp } from 'lucide-react'

const MANUAL = [
  { id:1, cat:'Regras', titulo:'Nunca deixar sem resposta', conteudo:'A última mensagem de uma conversa deve SEMPRE ser nossa. Se o lead parou de responder, não encerre a conversa sem uma pergunta ou mensagem de condução.' },
  { id:2, cat:'Regras', titulo:'Português correto', conteudo:'Nunca abrevie palavras (vc → você, tb → também, pq → porque). Sempre iniciar frases com maiúscula. Atenção às pontuações.' },
  { id:3, cat:'Regras', titulo:'Usar "ti"', conteudo:'Usamos "ti" como chamamento. Ex: "Pra ti", "posso ajudar ti". Nunca "você" ou "pra você" no atendimento.' },
  { id:4, cat:'Scripts', titulo:'Saudação padrão', conteudo:'Oii, seja muito bem vindaa! 🥰 Me chamo [seu nome] e estou aqui para te ajudar com informações sobre [clínica]. Como posso te ajudar hoje?' },
  { id:5, cat:'Scripts', titulo:'Lead com interesse em procedimento', conteudo:'Que ótimo que tiveste interesse! O [procedimento] é incrível para [benefício]. Você teria alguma dúvida sobre o procedimento?' },
  { id:6, cat:'Scripts', titulo:'Encaminhar para agendamento', conteudo:'Me diz qual seria o melhor horário pra ti? Assim eu já verifico a data mais próxima que teremos disponível 🤎' },
  { id:7, cat:'Scripts', titulo:'Resposta de negativa sem iniciar com "não"', conteudo:'❌ ERRADO: "Não teremos esse horário"\n✅ CORRETO: "No momento esse horário está indisponível. Teremos o horário de 10h — seria viável pra ti?"' },
  { id:8, cat:'Scripts', titulo:'Lead disse que vai pensar', conteudo:'Claro! Caso se sinta confortável, poderia me contar o motivo? Seria pelo valor, o momento ou alguma insegurança? 🤎' },
  { id:9, cat:'Agendamentos', titulo:'Fluxo de agendamento', conteudo:'1. Lead informa interesse em agendar\n2. Perguntar melhor horário\n3. Etiquetar no Chatwoot como "agendar"\n4. Suporte busca opções e agenda\n5. Confirmar com o lead\n6. Etiquetar como "agendado"' },
  { id:10, cat:'Agendamentos', titulo:'REGRA DE OURO — Agendamento', conteudo:'⚠️ NUNCA deixar para "colocar depois". Quando confirmar data e horário, COLOCAR NA AGENDA NA HORA. Em hipótese alguma adiar.' },
  { id:11, cat:'Situações', titulo:'Mensagem de oferta de produto', conteudo:'Olá! Pode nos enviar mais informações? Vou encaminhar ao setor responsável. Desejamos muito sucesso no seu negócio! 😊' },
  { id:12, cat:'Situações', titulo:'Não sei a resposta', conteudo:'NUNCA responder com informação incerta. Colocar a mensagem como NÃO LIDA e buscar a informação com o suporte ANTES de responder.' },
  { id:13, cat:'Procedimentos', titulo:'Como apresentar um procedimento', conteudo:'1. Nome e o que é\n2. Para quem é indicado\n3. Principal benefício\n4. Como funciona (simples)\n5. Finalizar com pergunta de condução' },
  { id:14, cat:'Ferramentas', titulo:'Etiquetas do Chatwoot', conteudo:'agendar → lead quer agendar (suporte assume)\nagendado → agendamento confirmado\nurgente → prioridade máxima\natenção → ponto de atenção identificado' },
  { id:15, cat:'Ferramentas', titulo:'Como usar o Copiloto', conteudo:'1. Ler a sugestão com atenção\n2. Adaptar o tom se necessário\n3. Verificar se a informação é correta\n4. Nunca usar sem conferir' },
]

const CATS = ['Todos', 'Regras', 'Scripts', 'Agendamentos', 'Situações', 'Procedimentos', 'Ferramentas']

export default function ManualPage() {
  const [busca, setBusca] = useState('')
  const [cat, setCat] = useState('Todos')
  const [expandidos, setExpandidos] = useState({})

  const filtrado = MANUAL.filter(item => {
    const ok_cat = cat === 'Todos' || item.cat === cat
    const ok_busca = !busca || item.titulo.toLowerCase().includes(busca.toLowerCase()) || item.conteudo.toLowerCase().includes(busca.toLowerCase())
    return ok_cat && ok_busca
  })

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#0F0F0F]">Manual de Consulta Rápida</h1>
        <p className="text-gray-500 mt-1">Encontre rapidamente scripts, regras e situações frequentes.</p>
      </div>

      {/* Busca */}
      <div className="relative mb-4">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>
        <input value={busca} onChange={e=>setBusca(e.target.value)}
          placeholder="Buscar no manual..."
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#F0EBE3] bg-white text-sm outline-none focus:border-[#8B6F47] transition-colors"/>
      </div>

      {/* Filtros */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {CATS.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors
              ${cat===c ? 'bg-[#0F0F0F] text-white' : 'bg-white border border-[#F0EBE3] text-gray-600 hover:border-[#8B6F47]'}`}>
            {c}
          </button>
        ))}
      </div>

      {/* Items */}
      <div className="space-y-2">
        {filtrado.map(item => (
          <div key={item.id} className="bg-white rounded-xl border border-[#F0EBE3] overflow-hidden">
            <button
              onClick={() => setExpandidos(p => ({...p, [item.id]: !p[item.id]}))}
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-[#FAF7F2] transition-colors">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 rounded-full bg-[#8B6F47]/10 text-[#8B6F47] text-[10px] font-semibold uppercase tracking-wider">{item.cat}</span>
                <span className="text-sm font-medium text-[#0F0F0F]">{item.titulo}</span>
              </div>
              {expandidos[item.id] ? <ChevronUp size={16} className="text-gray-400"/> : <ChevronDown size={16} className="text-gray-400"/>}
            </button>
            {expandidos[item.id] && (
              <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed whitespace-pre-line border-t border-[#F0EBE3] pt-3">
                {item.conteudo}
              </div>
            )}
          </div>
        ))}
        {filtrado.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <p className="text-4xl mb-3">🔍</p>
            <p>Nenhum resultado encontrado</p>
          </div>
        )}
      </div>
    </div>
  )
}
