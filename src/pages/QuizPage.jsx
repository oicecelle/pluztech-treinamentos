import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CheckCircle, XCircle, ArrowRight, RotateCcw, Trophy, Star } from 'lucide-react'
import { QUIZZES } from '../data/conteudo'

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
  const acertos = Object.entries(respostas).filter(([i, r]) => quiz.questoes[parseInt(i)].opcoes[r].correta).length
  const porcentagem = Math.round(acertos / quiz.questoes.length * 100)
  const aprovado = porcentagem >= 80

  function responder(idx) {
    if (respondendo) return
    setRespondendo(true)
    setRespostas(prev => ({ ...prev, [questaoAtual]: idx }))
  }

  function proxima() {
    setRespondendo(false)
    if (questaoAtual < quiz.questoes.length - 1) setQuestaoAtual(q => q + 1)
    else setFinalizado(true)
  }

  if (finalizado) return (
    <div style={{
      minHeight: '100vh', background: '#0F0F0F',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16
    }}>
      <div style={{
        background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 24,
        padding: '48px 40px', maxWidth: 460, width: '100%', textAlign: 'center'
      }}>
        {/* Ícone de resultado */}
        <div style={{
          width: 88, height: 88, borderRadius: '50%', margin: '0 auto 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: aprovado ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
          border: `2px solid ${aprovado ? '#22c55e' : '#ef4444'}`
        }}>
          {aprovado
            ? <Trophy size={40} color="#22c55e" />
            : <XCircle size={40} color="#ef4444" />
          }
        </div>

        <h2 style={{ color: '#FAF7F2', fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
          {aprovado ? 'Parabéns! 🎉' : 'Quase lá!'}
        </h2>

        {aprovado && (
          <p style={{ color: '#9ca3af', fontSize: 14, marginBottom: 16 }}>
            Você dominou o conteúdo deste módulo!
          </p>
        )}

        {/* Percentual grande */}
        <div style={{
          fontSize: 64, fontWeight: 800, margin: '12px 0',
          color: aprovado ? '#22c55e' : '#ef4444',
          lineHeight: 1
        }}>
          {porcentagem}%
        </div>

        <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 20 }}>
          {acertos} de {quiz.questoes.length} questões corretas
        </p>

        {/* Barra de resultado */}
        <div style={{
          background: '#111111', borderRadius: 8, height: 8,
          overflow: 'hidden', marginBottom: 24
        }}>
          <div style={{
            height: '100%', width: `${porcentagem}%`,
            background: aprovado ? '#22c55e' : '#ef4444',
            borderRadius: 8, transition: 'width 0.8s ease'
          }} />
        </div>

        {/* Mensagem de resultado */}
        {aprovado ? (
          <div style={{
            background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)',
            borderRadius: 12, padding: '14px 16px', marginBottom: 28
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
              <Star size={16} color="#22c55e" />
              <p style={{ color: '#22c55e', fontSize: 13, fontWeight: 600, margin: 0 }}>
                Módulo concluído com sucesso!
              </p>
            </div>
            <p style={{ color: '#6b7280', fontSize: 12, marginTop: 6, marginBottom: 0 }}>
              Continue para o próximo módulo e avance na trilha de treinamento.
            </p>
          </div>
        ) : (
          <div style={{
            background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
            borderRadius: 12, padding: '14px 16px', marginBottom: 28
          }}>
            <p style={{ color: '#ef4444', fontSize: 13, fontWeight: 600, margin: '0 0 4px' }}>
              Nota mínima: 80%
            </p>
            <p style={{ color: '#6b7280', fontSize: 12, margin: 0 }}>
              Recomendamos rever as aulas deste módulo antes de tentar novamente.
            </p>
          </div>
        )}

        {/* Botões */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => nav(-1)}
            style={{
              flex: 1, padding: '12px', borderRadius: 12,
              border: '1px solid #2a2a2a', background: 'transparent',
              color: '#9ca3af', fontSize: 13, fontWeight: 500, cursor: 'pointer'
            }}
          >
            Voltar
          </button>

          {!aprovado && (
            <button
              onClick={() => { setQuestaoAtual(0); setRespostas({}); setRespondendo(false); setFinalizado(false) }}
              style={{
                flex: 1, padding: '12px', borderRadius: 12,
                background: '#8B6F47', color: '#FAF7F2',
                fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
              }}
            >
              <RotateCcw size={14} /> Refazer
            </button>
          )}

          {aprovado && (
            <button
              onClick={() => nav('/')}
              style={{
                flex: 1, padding: '12px', borderRadius: 12,
                background: '#8B6F47', color: '#FAF7F2',
                fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
              }}
            >
              Ir ao dashboard <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#0F0F0F', padding: '32px 16px' }}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h1 style={{ color: '#FAF7F2', fontSize: 17, fontWeight: 700, margin: 0 }}>
            {quiz.titulo}
          </h1>
          <span style={{
            color: '#8B6F47', fontSize: 13, fontWeight: 600,
            background: 'rgba(139,111,71,0.1)', padding: '4px 12px', borderRadius: 20
          }}>
            {questaoAtual + 1}/{quiz.questoes.length}
          </span>
        </div>

        {/* Barra de progresso */}
        <div style={{ background: '#1a1a1a', borderRadius: 8, height: 6, overflow: 'hidden', marginBottom: 24 }}>
          <div style={{
            height: '100%',
            width: `${(questaoAtual + 1) / quiz.questoes.length * 100}%`,
            background: '#8B6F47', borderRadius: 8, transition: 'width 0.4s ease'
          }} />
        </div>

        {/* Card da questão */}
        <div style={{
          background: '#1a1a1a', borderRadius: 20, padding: '32px',
          border: '1px solid #2a2a2a'
        }}>
          <h2 style={{ color: '#FAF7F2', fontSize: 17, fontWeight: 600, marginBottom: 24, lineHeight: 1.5 }}>
            {q.pergunta}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {q.opcoes.map((op, i) => {
              const selecionada = respostas[questaoAtual] === i
              let borderColor = '#2a2a2a'
              let bgColor = '#111111'
              let textColor = '#FAF7F2'

              if (respondendo && selecionada && op.correta) {
                borderColor = '#22c55e'
                bgColor = 'rgba(34,197,94,0.08)'
              } else if (respondendo && selecionada && !op.correta) {
                borderColor = '#ef4444'
                bgColor = 'rgba(239,68,68,0.08)'
              } else if (respondendo && op.correta) {
                borderColor = '#22c55e'
                bgColor = 'rgba(34,197,94,0.05)'
              } else if (!respondendo) {
                borderColor = '#2a2a2a'
                bgColor = '#111111'
              }

              const letraCircleBg = respondendo && op.correta
                ? '#22c55e'
                : respondendo && selecionada && !op.correta
                  ? '#ef4444'
                  : selecionada
                    ? '#8B6F47'
                    : 'transparent'

              const letraBorder = respondendo && op.correta
                ? '#22c55e'
                : respondendo && selecionada && !op.correta
                  ? '#ef4444'
                  : '#3a3a3a'

              const letraColor = respondendo && (op.correta || selecionada)
                ? '#FAF7F2'
                : '#6b7280'

              return (
                <div
                  key={i}
                  onClick={() => responder(i)}
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: 12,
                    padding: '14px 16px', borderRadius: 14,
                    border: `2px solid ${borderColor}`, background: bgColor,
                    cursor: respondendo ? 'default' : 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {/* Letra */}
                  <div style={{
                    width: 28, height: 28, borderRadius: '50%',
                    border: `2px solid ${letraBorder}`,
                    background: letraCircleBg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, fontSize: 11, fontWeight: 700, color: letraColor,
                    marginTop: 1
                  }}>
                    {respondendo && op.correta
                      ? '✓'
                      : respondendo && selecionada && !op.correta
                        ? '✕'
                        : String.fromCharCode(65 + i)}
                  </div>

                  {/* Texto */}
                  <div style={{ flex: 1 }}>
                    <p style={{ color: textColor, fontSize: 14, margin: 0, lineHeight: 1.5 }}>
                      {op.texto}
                    </p>

                    {/* Explicação após responder */}
                    {respondendo && (selecionada || op.correta) && op.explicacao && (
                      <div style={{
                        marginTop: 8,
                        padding: '8px 12px',
                        borderRadius: 8,
                        background: op.correta ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                        borderLeft: `3px solid ${op.correta ? '#22c55e' : '#ef4444'}`
                      }}>
                        <p style={{
                          color: op.correta ? '#22c55e' : '#ef4444',
                          fontSize: 12, margin: 0, lineHeight: 1.5, fontStyle: 'italic'
                        }}>
                          {op.explicacao}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Botão próxima */}
          {respondendo && (
            <button
              onClick={proxima}
              style={{
                width: '100%', marginTop: 24, padding: '14px',
                borderRadius: 14, background: '#8B6F47', color: '#FAF7F2',
                fontSize: 14, fontWeight: 600, border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'background 0.2s'
              }}
            >
              {questaoAtual < quiz.questoes.length - 1 ? 'Próxima questão' : 'Ver resultado'}
              <ArrowRight size={16} />
            </button>
          )}
        </div>

        {/* Indicadores de questões */}
        <div style={{
          display: 'flex', gap: 6, justifyContent: 'center', marginTop: 20, flexWrap: 'wrap'
        }}>
          {quiz.questoes.map((_, i) => {
            const respondida = respostas[i] !== undefined
            const acertou = respondida && quiz.questoes[i].opcoes[respostas[i]]?.correta
            let bg = '#2a2a2a'
            if (i === questaoAtual) bg = '#8B6F47'
            else if (respondida && acertou) bg = '#22c55e'
            else if (respondida && !acertou) bg = '#ef4444'

            return (
              <div key={i} style={{
                width: 8, height: 8, borderRadius: '50%',
                background: bg, transition: 'background 0.3s'
              }} />
            )
          })}
        </div>
      </div>
    </div>
  )
}
