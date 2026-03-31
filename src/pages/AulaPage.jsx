import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle, Download, Play } from 'lucide-react'

const AULAS_CONTEUDO = {
  '1-1': {
    modulo_titulo:'Bem-vinda à Pluz Tech',
    titulo:'O que é a Pluz Tech e como chegamos aqui',
    video_url:'',
    conteudo:`
## A História da Pluz Tech

A Pluz Tech nasceu de uma observação muito clara: **clínicas e profissionais de estética perdem dezenas de leads por semana porque não têm tempo para responder o WhatsApp com a atenção e estratégia que cada lead merece.**

A fundadora, Marcelle Gonçalves, identificou essa dor enquanto trabalhava com marketing na área de saúde e estética. Ela percebeu que o problema não era falta de demanda — era falta de atendimento estratégico.

> **A oportunidade:** Milhares de profissionais de estética em todo o Brasil recebem leads diariamente, mas não conseguem atender com qualidade sem abrir mão da execução dos procedimentos.

## O que a Pluz Tech faz

Somos uma **Assistência de Vendas Remota**, especializada em procedimentos estéticos. Atuamos diretamente no WhatsApp dos nossos clientes, com:

- Atendimento humanizado e estratégico aos leads
- Scripts personalizados para cada clínica
- Gestão de agendamentos
- Acompanhamento pós-procedimento
- Relatórios com métricas detalhadas
- IA em pontos estratégicos (copiloto, qualificador, supervisão)

## 💡 Dica
Entender a missão da empresa é fundamental para você atender com propósito. Quando você sabe o **porquê** do que faz, o atendimento fica muito mais genuíno.

## ⚠️ Atenção
Você não é só uma "respondedora de mensagens" — você é uma **assistente de vendas**. Isso muda completamente a forma de atender.

## Resumo
- A Pluz Tech é especializada em vendas via WhatsApp para o setor de estética
- Nosso diferencial é unir humanização + estratégia + IA
- Você faz parte de uma equipe estruturada com suporte e supervisão
- Nossa missão: encantar, converter, reter e resgatar
    `
  },
  '2-1': {
    modulo_titulo:'Home Office e Contratação',
    titulo:'Formato de contratação',
    video_url:'',
    conteudo:`
## Como funciona a contratação

Você foi contratada como **estagiária** através da empresa Jovens de Valor, que faz a gestão das contratações de estagiários para a Pluz Tech.

### Carga horária
- **Assistentes:** Segunda a sexta, das 10h às 17h
- **Suportes:** Segunda a sábado, das 9h30 às 17h30
- **Supervisão:** Segunda a sexta, das 9h30 às 17h30

### O que é esperado de você
- Pontualidade no início do turno
- Comunicação sempre que houver imprevistos
- Dedicação durante o horário de trabalho

> **Importante:** Mesmo sendo home office, é um trabalho real com responsabilidades reais. Trate com a mesma seriedade de um trabalho presencial.

## 💡 Dica
Avise com antecedência qualquer ausência ou atraso. A equipe depende de você — e a profissional também.

## ⚠️ Atenção
Sua carga horária é dos momentos em que as clínicas mais recebem leads. Pontualidade é fundamental.
    `
  }
}

const SIDEBAR_AULAS = [
  { id:'1-1', titulo:'O que é a Pluz Tech', modulo:'Bem-vinda à Pluz Tech', concluida:true },
  { id:'1-2', titulo:'Nosso propósito', modulo:'Bem-vinda à Pluz Tech', concluida:true },
  { id:'1-3', titulo:'Nosso ICP', modulo:'Bem-vinda à Pluz Tech', concluida:false },
  { id:'2-1', titulo:'Formato de contratação', modulo:'Home Office', concluida:true },
  { id:'2-2', titulo:'Estrutura do home office', modulo:'Home Office', concluida:false },
]

function renderConteudo(texto) {
  return texto.split('\n').map((linha, i) => {
    if (linha.startsWith('## ')) return <h2 key={i} className="text-xl font-bold text-[#0F0F0F] mt-6 mb-3">{linha.slice(3)}</h2>
    if (linha.startsWith('### ')) return <h3 key={i} className="text-base font-semibold text-[#0F0F0F] mt-4 mb-2">{linha.slice(4)}</h3>
    if (linha.startsWith('> **')) return <div key={i} className="bg-[#8B6F47]/10 border-l-4 border-[#8B6F47] px-4 py-3 rounded-r-xl my-3 text-sm text-[#0F0F0F]">{linha.slice(2)}</div>
    if (linha.startsWith('> ')) return <blockquote key={i} className="border-l-4 border-[#F0EBE3] pl-4 my-2 text-gray-600 italic text-sm">{linha.slice(2)}</blockquote>
    if (linha.startsWith('## 💡')) return <div key={i} className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 my-3"><p className="font-semibold text-yellow-800 text-sm mb-1">{linha}</p></div>
    if (linha.startsWith('## ⚠️')) return <div key={i} className="bg-red-50 border border-red-200 rounded-xl p-4 my-3"><p className="font-semibold text-red-800 text-sm mb-1">{linha}</p></div>
    if (linha.startsWith('- ')) return <li key={i} className="ml-4 text-gray-700 text-sm my-1 list-disc">{linha.slice(2)}</li>
    if (linha.startsWith('**') && linha.endsWith('**')) return <p key={i} className="font-bold text-[#0F0F0F] text-sm">{linha.slice(2,-2)}</p>
    if (linha.trim()) return <p key={i} className="text-gray-700 text-sm leading-relaxed my-1">{linha}</p>
    return <br key={i}/>
  })
}

export default function AulaPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const [concluida, setConcluida] = useState(false)
  const aula = AULAS_CONTEUDO[id] || AULAS_CONTEUDO['1-1']
  const idx = SIDEBAR_AULAS.findIndex(a => a.id === id)
  const prev = idx > 0 ? SIDEBAR_AULAS[idx-1] : null
  const next = idx < SIDEBAR_AULAS.length-1 ? SIDEBAR_AULAS[idx+1] : null

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-72 bg-white border-r border-[#F0EBE3] flex-shrink-0 overflow-y-auto">
        <div className="p-4 border-b border-[#F0EBE3]">
          <button onClick={() => nav(-1)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#0F0F0F] transition-colors mb-2">
            <ArrowLeft size={14}/> Voltar
          </button>
          <h3 className="font-semibold text-[#0F0F0F] text-sm">{aula.modulo_titulo}</h3>
        </div>
        <div className="p-2">
          {SIDEBAR_AULAS.map((a, i) => (
            <button key={a.id} onClick={() => nav(`/aula/${a.id}`)}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-xs flex items-center gap-2.5 transition-colors mb-0.5
                ${a.id === id ? 'bg-[#8B6F47] text-white' : 'text-gray-600 hover:bg-[#FAF7F2]'}`}>
              <span className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 text-[10px] font-bold
                ${a.id === id ? 'border-white/50 text-white' : a.concluida ? 'bg-green-100 border-green-300 text-green-600' : 'border-gray-200'}`}>
                {a.concluida ? '✓' : i+1}
              </span>
              {a.titulo}
            </button>
          ))}
        </div>
      </div>

      {/* Conteúdo */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto p-8">
          <h1 className="text-2xl font-bold text-[#0F0F0F] mb-2">{aula.titulo}</h1>
          <p className="text-xs text-[#8B6F47] font-medium mb-6 uppercase tracking-wider">{aula.modulo_titulo}</p>

          {/* Player placeholder */}
          <div className="bg-[#0F0F0F] rounded-2xl aspect-video flex items-center justify-center mb-8 relative overflow-hidden">
            <div className="w-16 h-16 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors">
              <Play size={24} className="text-white ml-1"/>
            </div>
            <div className="absolute bottom-4 left-4 right-4 h-1 bg-white/10 rounded-full">
              <div className="h-full w-0 bg-[#8B6F47] rounded-full"/>
            </div>
          </div>

          {/* Conteúdo markdown */}
          <div className="prose prose-sm max-w-none">
            {renderConteudo(aula.conteudo)}
          </div>

          {/* Download PDF */}
          <div className="mt-8 p-4 bg-[#FAF7F2] rounded-xl border border-[#F0EBE3] flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#0F0F0F]">Material de apoio</p>
              <p className="text-xs text-gray-500">Baixe o PDF desta aula para consulta</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F0F0F] text-white text-xs font-medium hover:bg-[#8B6F47] transition-colors">
              <Download size={14}/> Download PDF
            </button>
          </div>

          {/* Navegação */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#F0EBE3]">
            <button onClick={() => prev && nav(`/aula/${prev.id}`)}
              disabled={!prev}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#F0EBE3] text-sm text-gray-500 hover:border-[#8B6F47] hover:text-[#0F0F0F] disabled:opacity-30 transition-colors">
              <ArrowLeft size={14}/> Aula anterior
            </button>
            <button onClick={() => setConcluida(true)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-colors
                ${concluida ? 'bg-green-100 text-green-700' : 'bg-[#0F0F0F] text-white hover:bg-[#8B6F47]'}`}>
              <CheckCircle size={14}/>
              {concluida ? 'Concluída!' : 'Marcar como concluída'}
            </button>
            <button onClick={() => next && nav(`/aula/${next.id}`)}
              disabled={!next}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#8B6F47] text-white text-sm font-medium hover:bg-[#C4A882] disabled:opacity-30 transition-colors">
              Próxima aula <ArrowRight size={14}/>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
