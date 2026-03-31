import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CheckCircle, XCircle, ArrowRight, RotateCcw, Trophy } from 'lucide-react'
import ProgressBar from '../components/ProgressBar'

const QUIZZES = {
  '1': {
    titulo:'Avaliação — Bem-vinda à Pluz Tech',
    questoes:[
      {
        pergunta:'Qual é o principal objetivo da Pluz Tech?',
        opcoes:[
          { texto:'Vender produtos de beleza online', correta:false, explicacao:'A Pluz Tech não vende produtos físicos.' },
          { texto:'Oferecer assistência de vendas via WhatsApp para clínicas de estética', correta:true, explicacao:'Correto! Somos especializados em atendimento estratégico via WhatsApp para o setor estético.' },
          { texto:'Criar sites para clínicas de estética', correta:false, explicacao:'Não criamos sites — atuamos no WhatsApp.' },
          { texto:'Fazer disparos de email marketing', correta:false, explicacao:'Trabalhamos com WhatsApp, não email.' },
        ]
      },
      {
        pergunta:'Quais são os 4 pilares da atuação da Pluz Tech?',
        opcoes:[
          { texto:'Criar, Vender, Faturar, Crescer', correta:false, explicacao:'Esses não são os pilares da Pluz Tech.' },
          { texto:'Converter, Reter, Resgatar e Reportar', correta:true, explicacao:'Exato! Convertemos novos leads, retemos clientes ativos, resgatamos inativos e reportamos métricas.' },
          { texto:'Atender, Agendar, Cobrar, Confirmar', correta:false, explicacao:'Esses são tarefas, não nossos pilares estratégicos.' },
          { texto:'Prospectar, Vender, Fechar, Cobrar', correta:false, explicacao:'Esses não descrevem nossos pilares.' },
        ]
      },
      {
        pergunta:'Quem são os clientes da Pluz Tech (ICP)?',
        opcoes:[
          { texto:'Qualquer empresa que queira aumentar vendas', correta:false, explicacao:'Temos um ICP específico.' },
          { texto:'Lojas de roupas e acessórios', correta:false, explicacao:'Não é nosso público-alvo.' },
          { texto:'Profissionais e clínicas de saúde, beleza e estética com alta demanda de leads', correta:true, explicacao:'Correto! Nosso ICP são profissionais e clínicas estéticos com demanda de leads que não conseguem atender sozinhos.' },
          { texto:'Farmácias e drogarias', correta:false, explicacao:'Não é nosso segmento de atuação.' },
        ]
      },
      {
        pergunta:'Qual é o papel da IA na Pluz Tech?',
        opcoes:[
          { texto:'A IA faz todo o atendimento automaticamente', correta:false, explicacao:'A IA não faz o atendimento completo — ela auxilia em pontos estratégicos.' },
          { texto:'A IA não é utilizada', correta:false, explicacao:'A IA é um componente importante da nossa operação.' },
          { texto:'A IA atua em pontos estratégicos: copiloto, qualificador e supervisão', correta:true, explicacao:'Correto! A IA auxilia a equipe, mas quem faz o atendimento humanizado é a assistente.' },
          { texto:'A IA substitui a supervisão completamente', correta:false, explicacao:'A IA complementa, mas não substitui a supervisão humana.' },
        ]
      },
      {
        pergunta:'Qual é o diferencial da Marcelle como estrategista?',
        opcoes:[
          { texto:'Ela tem experiência em tecnologia e programação', correta:false, explicacao:'O diferencial de Marcelle é em marketing e estética, não em programação.' },
          { texto:'Ela é formada em Medicina', correta:false, explicacao:'Marcelle é formada em Marketing.' },
          { texto:'Ela tem formação em Marketing e vasta experiência em saúde, beleza e estética', correta:true, explicacao:'Correto! Essa combinação permite que Marcelle defina estratégias altamente eficazes para o setor estético.' },
          { texto:'Ela é médica especialista em dermatologia', correta:false, explicacao:'Esse não é o perfil de Marcelle.' },
        ]
      },
    ]
  }
}

export default function QuizPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const quiz = QUIZZES[id] || QUIZZES['1']
  const [questaoAtual, setQuestaoAtual] = useState(0)
  const [respostas, setRespostas] = useState({})
  const [respondendo, setRespondendo] = useState(false)
  const [finalizado, setFinalizado] = useState(false)

  const q = quiz.questoes[questaoAtual]
  const respondeuEsta = respostas[questaoAtual] !== undefined
  const acertos = Object.entries(respostas).filter(([i,r]) => quiz.questoes[parseInt(i)].opcoes[r].correta).length
  const porcentagem = Math.round(acertos / quiz.questoes.length * 100)
  const aprovado = porcentagem >= 80

  function responder(idx) {
    if (respondendo) return
    setRespondendo(true)
    setRespostas(prev => ({ ...prev, [questaoAtual]: idx }))
  }

  function proxima() {
    setRespondendo(false)
    if (questaoAtual < quiz.questoes.length - 1) setQuestaoAtual(q => q+1)
    else setFinalizado(true)
  }

  if (finalizado) return (
    <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-xl">
        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{background: aprovado ? '#d1fae5' : '#fee2e2'}}>
          {aprovado ? <Trophy size={36} className="text-green-600"/> : <XCircle size={36} className="text-red-500"/>}
        </div>
        <h2 className="text-2xl font-bold text-[#0F0F0F] mb-2">{aprovado ? 'Parabéns! 🎉' : 'Quase lá!'}</h2>
        <div className="text-5xl font-bold my-4" style={{color: aprovado ? '#16A34A' : '#DC2626'}}>{porcentagem}%</div>
        <p className="text-gray-500 mb-2">{acertos} de {quiz.questoes.length} questões corretas</p>
        {aprovado ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 text-sm text-green-700">
            Módulo concluído com sucesso! Continue para o próximo.
          </div>
        ) : (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 text-sm text-red-700">
            Nota mínima: 80%. Recomendamos rever as aulas antes de tentar novamente.
          </div>
        )}
        <div className="flex gap-3">
          <button onClick={() => nav(-1)} className="flex-1 py-3 rounded-xl border border-[#F0EBE3] text-sm font-medium hover:border-[#8B6F47] transition-colors">
            Voltar
          </button>
          {!aprovado && (
            <button onClick={() => {setQuestaoAtual(0);setRespostas({});setRespondendo(false);setFinalizado(false)}}
              className="flex-1 py-3 rounded-xl bg-[#8B6F47] text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#C4A882] transition-colors">
              <RotateCcw size={14}/> Refazer
            </button>
          )}
          {aprovado && (
            <button onClick={() => nav('/')}
              className="flex-1 py-3 rounded-xl bg-[#0F0F0F] text-white text-sm font-medium hover:bg-[#8B6F47] transition-colors">
              Ir ao dashboard
            </button>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#FAF7F2] p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-lg font-bold text-[#0F0F0F]">{quiz.titulo}</h1>
          <span className="text-sm text-gray-500">{questaoAtual+1}/{quiz.questoes.length}</span>
        </div>
        <ProgressBar value={(questaoAtual+1)/quiz.questoes.length*100} height={6}/>

        <div className="bg-white rounded-2xl p-8 mt-6 border border-[#F0EBE3]">
          <h2 className="text-lg font-semibold text-[#0F0F0F] mb-6">{q.pergunta}</h2>
          <div className="space-y-3">
            {q.opcoes.map((op, i) => {
              const selecionada = respostas[questaoAtual] === i
              let cls = 'border-[#F0EBE3] hover:border-[#8B6F47] cursor-pointer'
              if (respondendo && selecionada) {
                cls = op.correta ? 'border-green-400 bg-green-50' : 'border-red-400 bg-red-50'
              } else if (respondendo && op.correta) {
                cls = 'border-green-400 bg-green-50'
              } else if (!respondendo) {
                cls = 'border-[#F0EBE3] hover:border-[#8B6F47] cursor-pointer'
              }
              return (
                <div key={i} onClick={() => responder(i)}
                  className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all ${cls}`}>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold
                    ${respondendo && op.correta ? 'border-green-500 bg-green-500 text-white' :
                      respondendo && selecionada && !op.correta ? 'border-red-500 bg-red-500 text-white' :
                      'border-gray-300'}`}>
                    {respondendo && op.correta ? '✓' : respondendo && selecionada && !op.correta ? '✕' : String.fromCharCode(65+i)}
                  </div>
                  <div>
                    <p className="text-sm text-[#0F0F0F]">{op.texto}</p>
                    {respondendo && (selecionada || op.correta) && (
                      <p className="text-xs text-gray-600 mt-1 italic">{op.explicacao}</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
          {respondendo && (
            <button onClick={proxima}
              className="w-full mt-6 py-3 rounded-xl bg-[#0F0F0F] text-white font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#8B6F47] transition-colors">
              {questaoAtual < quiz.questoes.length-1 ? 'Próxima questão' : 'Ver resultado'} <ArrowRight size={16}/>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
