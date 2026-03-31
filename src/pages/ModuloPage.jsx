import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Play, FileText, Target, Lock, CheckCircle, Clock } from 'lucide-react'
import ProgressBar from '../components/ProgressBar'
import Badge from '../components/Badge'

const MODULOS_DATA = {
  '1': {
    titulo:'Bem-vinda à Pluz Tech', icone:'🏢', descricao:'Conheça a Pluz Tech, nossa missão, estrutura e cultura. A base para tudo que vem a seguir.',
    duracao:45, progresso:100, status:'concluido',
    aulas:[
      { id:'1-1', titulo:'O que é a Pluz Tech e como chegamos aqui', tipo:'video', duracao:8, status:'concluida' },
      { id:'1-2', titulo:'Nosso propósito: encantar, converter, reter e resgatar', tipo:'video', duracao:7, status:'concluida' },
      { id:'1-3', titulo:'Quem são nossos clientes (ICP)', tipo:'texto', duracao:6, status:'concluida' },
      { id:'1-4', titulo:'O tamanho desse mercado', tipo:'texto', duracao:8, status:'concluida' },
      { id:'1-5', titulo:'Nossa estrutura de equipe', tipo:'video', duracao:10, status:'concluida' },
      { id:'1-6', titulo:'Nossos valores e cultura', tipo:'texto', duracao:6, status:'concluida' },
    ]
  },
  '2': {
    titulo:'Home Office e Contratação', icone:'🏠', descricao:'Tudo sobre o formato de trabalho remoto, equipamentos necessários e como montar sua rotina.',
    duracao:30, progresso:60, status:'em_andamento',
    aulas:[
      { id:'2-1', titulo:'Formato de contratação', tipo:'texto', duracao:5, status:'concluida' },
      { id:'2-2', titulo:'Estrutura do home office', tipo:'video', duracao:7, status:'concluida' },
      { id:'2-3', titulo:'Desafios do home office', tipo:'texto', duracao:6, status:'em_andamento' },
      { id:'2-4', titulo:'Rotina diária da assistente', tipo:'video', duracao:8, status:'bloqueada' },
      { id:'2-5', titulo:'Comunicação interna', tipo:'texto', duracao:4, status:'bloqueada' },
    ]
  },
  '3': {
    titulo:'Ferramentas da Equipe', icone:'🛠️', descricao:'Aprenda a usar todas as ferramentas: Chrome, Chatwoot, Guia Interativo, Manual e Bitrix24.',
    duracao:60, progresso:0, status:'disponivel',
    aulas:[
      { id:'3-1', titulo:'Google Chrome e Perfis', tipo:'video', duracao:10, status:'disponivel' },
      { id:'3-2', titulo:'Chatwoot: Guia Completo', tipo:'video', duracao:20, status:'bloqueada' },
      { id:'3-3', titulo:'Guia Interativo: Guia Completo', tipo:'video', duracao:15, status:'bloqueada' },
      { id:'3-4', titulo:'Manual Interativo (esta plataforma)', tipo:'texto', duracao:5, status:'bloqueada' },
      { id:'3-5', titulo:'Bitrix24: Comunicação Interna', tipo:'video', duracao:10, status:'bloqueada' },
    ]
  }
}

export default function ModuloPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const modulo = MODULOS_DATA[id] || MODULOS_DATA['1']

  const aulasPorStatus = {
    concluida:<CheckCircle size={16} className="text-green-600 flex-shrink-0"/>,
    em_andamento:<Play size={16} className="text-[#8B6F47] flex-shrink-0"/>,
    disponivel:<Play size={16} className="text-gray-400 flex-shrink-0"/>,
    bloqueada:<Lock size={14} className="text-gray-300 flex-shrink-0"/>
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <button onClick={() => nav('/')} className="flex items-center gap-2 text-gray-500 hover:text-[#0F0F0F] text-sm mb-6 transition-colors">
        <ArrowLeft size={16}/> Voltar ao dashboard
      </button>

      {/* Header */}
      <div className="bg-[#0F0F0F] rounded-2xl p-8 text-white mb-6">
        <span className="text-5xl mb-4 block">{modulo.icone}</span>
        <h1 className="text-2xl font-bold mb-2">{modulo.titulo}</h1>
        <p className="text-white/60 mb-4">{modulo.descricao}</p>
        <div className="flex items-center gap-4 text-sm text-white/50 mb-4">
          <span className="flex items-center gap-1"><Clock size={14}/> {modulo.duracao} min</span>
          <span>{modulo.aulas.length} aulas</span>
        </div>
        <ProgressBar value={modulo.progresso} color="#8B6F47" height={6}/>
        <p className="text-xs text-white/40 mt-1.5">{modulo.progresso}% concluído</p>
      </div>

      {/* Aulas */}
      <div className="bg-white rounded-2xl border border-[#F0EBE3] mb-6 overflow-hidden">
        <div className="px-6 py-4 border-b border-[#F0EBE3]">
          <h2 className="font-semibold text-[#0F0F0F]">Aulas do módulo</h2>
        </div>
        <div className="divide-y divide-[#F0EBE3]">
          {modulo.aulas.map((aula, i) => {
            const bloqueada = aula.status === 'bloqueada'
            return (
              <div
                key={aula.id}
                onClick={() => !bloqueada && nav(`/aula/${aula.id}`)}
                className={`flex items-center gap-4 px-6 py-4 transition-colors
                  ${bloqueada ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-[#FAF7F2]'}`}>
                <div className="w-8 h-8 rounded-lg bg-[#FAF7F2] flex items-center justify-center text-sm font-bold text-[#8B6F47]">
                  {i+1}
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${aula.status==='concluida' ? 'text-gray-400 line-through' : 'text-[#0F0F0F]'}`}>{aula.titulo}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Badge variant={aula.tipo==='video' ? 'brown' : 'gray'} className="text-[10px]">
                      {aula.tipo==='video' ? '▶ Vídeo' : '📄 Leitura'}
                    </Badge>
                    <span className="text-xs text-gray-400">{aula.duracao} min</span>
                  </div>
                </div>
                {aulasPorStatus[aula.status]}
              </div>
            )
          })}
        </div>
      </div>

      {/* Quiz */}
      <div className={`rounded-2xl border-2 p-6 ${modulo.progresso === 100 ? 'border-[#8B6F47] bg-[#8B6F47]/5 cursor-pointer hover:bg-[#8B6F47]/10' : 'border-gray-200 opacity-50'}`}
        onClick={() => modulo.progresso === 100 && nav(`/quiz/${id}`)}>
        <div className="flex items-center gap-3">
          {modulo.progresso === 100 ? <Target size={24} className="text-[#8B6F47]"/> : <Lock size={24} className="text-gray-400"/>}
          <div>
            <h3 className="font-semibold text-[#0F0F0F]">Avaliação do Módulo</h3>
            <p className="text-sm text-gray-500">
              {modulo.progresso === 100 ? 'Quiz disponível! Clique para fazer a avaliação.' : 'Conclua todas as aulas para desbloquear a avaliação.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
