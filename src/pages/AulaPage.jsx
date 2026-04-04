import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle, Download, Play } from 'lucide-react'
import { AULAS_CONTEUDO, SIDEBAR_AULAS } from '../data/conteudo'

// --- Utilitário: renderiza marcações inline ---
function renderInline(texto) {
  const partes = []
  const regex = /(\*\*(.+?)\*\*)|(\*(.+?)\*)|(`(.+?)`)/g
  let ultimo = 0
  let match
  let key = 0

  while ((match = regex.exec(texto)) !== null) {
    if (match.index > ultimo) {
      partes.push(<span key={key++}>{texto.slice(ultimo, match.index)}</span>)
    }
    if (match[1]) {
      partes.push(<strong key={key++} style={{ color: '#FAF7F2', fontWeight: 700 }}>{match[2]}</strong>)
    } else if (match[3]) {
      partes.push(<em key={key++}>{match[4]}</em>)
    } else if (match[5]) {
      partes.push(
        <code key={key++} style={{
          background: '#2a2a2a', color: '#C4A882', padding: '1px 6px',
          borderRadius: 4, fontSize: '0.85em', fontFamily: 'monospace'
        }}>{match[6]}</code>
      )
    }
    ultimo = match.index + match[0].length
  }
  if (ultimo < texto.length) partes.push(<span key={key++}>{texto.slice(ultimo)}</span>)
  return partes.length > 0 ? partes : texto
}

// --- Componentes de bloco especial ---

function BlocoDialogo({ conteudo }) {
  const linhas = conteudo.trim().split('\n').filter(l => l.trim())
  return (
    <div style={{
      background: '#111111', border: '1px solid #2a2a2a',
      borderRadius: 16, padding: '20px', margin: '20px 0'
    }}>
      <p style={{ color: '#8B6F47', fontWeight: 700, fontSize: 13, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        💬 Simulação de Conversa
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {linhas.map((linha, i) => {
          if (linha.startsWith('LEAD:')) {
            const msg = linha.slice(5).trim()
            return (
              <div key={i} style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div style={{
                  background: '#2a2a2a', color: '#FAF7F2', borderRadius: '4px 16px 16px 16px',
                  padding: '10px 14px', maxWidth: '75%', fontSize: 13, lineHeight: 1.5
                }}>
                  {renderInline(msg)}
                </div>
              </div>
            )
          }
          if (linha.startsWith('NOS:')) {
            const msg = linha.slice(4).trim()
            return (
              <div key={i} style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{
                  background: '#8B6F47', color: '#FAF7F2', borderRadius: '16px 4px 16px 16px',
                  padding: '10px 14px', maxWidth: '75%', fontSize: 13, lineHeight: 1.5
                }}>
                  {renderInline(msg)}
                </div>
              </div>
            )
          }
          if (linha.startsWith('SISTEMA:')) {
            const msg = linha.slice(8).trim()
            return (
              <div key={i} style={{ textAlign: 'center', margin: '4px 0' }}>
                <span style={{
                  color: '#6b7280', fontSize: 11, background: '#1a1a1a',
                  padding: '2px 10px', borderRadius: 8
                }}>{msg}</span>
              </div>
            )
          }
          return null
        })}
      </div>
    </div>
  )
}

function BlocoComparacao({ conteudo }) {
  const linhas = conteudo.trim().split('\n').filter(l => l.trim())
  const certos = linhas.filter(l => l.startsWith('CERTO:'))
  const errados = linhas.filter(l => l.startsWith('ERRADO:'))
  const max = Math.max(certos.length, errados.length)
  return (
    <div style={{ margin: '20px 0' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div>
          <div style={{
            background: '#0a1a0a', border: '1px solid #22c55e', borderRadius: 12,
            padding: '14px 16px', height: '100%'
          }}>
            <p style={{ color: '#22c55e', fontWeight: 700, fontSize: 12, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              ✅ Certo
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {certos.map((l, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <span style={{ color: '#22c55e', fontSize: 14, flexShrink: 0, marginTop: 1 }}>✓</span>
                  <p style={{ color: '#FAF7F2', fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                    {renderInline(l.slice(6).trim())}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div style={{
            background: '#1a0a0a', border: '1px solid #ef4444', borderRadius: 12,
            padding: '14px 16px', height: '100%'
          }}>
            <p style={{ color: '#ef4444', fontWeight: 700, fontSize: 12, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              ❌ Errado
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {errados.map((l, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <span style={{ color: '#ef4444', fontSize: 14, flexShrink: 0, marginTop: 1 }}>✗</span>
                  <p style={{ color: '#FAF7F2', fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                    {renderInline(l.slice(7).trim())}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function BlocoPassos({ conteudo }) {
  const linhas = conteudo.trim().split('\n').filter(l => l.trim() && l.startsWith('PASSO:'))
  return (
    <div style={{ margin: '20px 0', display: 'flex', flexDirection: 'column', gap: 0 }}>
      {linhas.map((linha, i) => {
        const conteudoPasso = linha.slice(6).trim()
        const [titulo, ...restDesc] = conteudoPasso.split('|')
        const descricao = restDesc.join('|').trim()
        const isUltimo = i === linhas.length - 1
        return (
          <div key={i} style={{ display: 'flex', gap: 16, position: 'relative' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%', background: '#8B6F47',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#FAF7F2', fontWeight: 700, fontSize: 14, flexShrink: 0, zIndex: 1
              }}>{i + 1}</div>
              {!isUltimo && (
                <div style={{ width: 2, flexGrow: 1, background: '#2a2a2a', minHeight: 24 }} />
              )}
            </div>
            <div style={{
              background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 12,
              padding: '12px 16px', marginBottom: isUltimo ? 0 : 12, flex: 1
            }}>
              <p style={{ color: '#FAF7F2', fontWeight: 700, fontSize: 14, margin: 0, marginBottom: descricao ? 6 : 0 }}>
                {renderInline(titulo.trim())}
              </p>
              {descricao && (
                <p style={{ color: '#9ca3af', fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                  {renderInline(descricao)}
                </p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function BlocoRegra({ conteudo }) {
  return (
    <div style={{
      background: 'rgba(139, 111, 71, 0.1)', borderLeft: '4px solid #8B6F47',
      borderRadius: '0 12px 12px 0', padding: '14px 18px', margin: '16px 0'
    }}>
      <p style={{ color: '#C4A882', fontWeight: 700, fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        📌 Regra
      </p>
      {conteudo.trim().split('\n').filter(l => l.trim()).map((l, i) => (
        <p key={i} style={{ color: '#FAF7F2', fontSize: 13, lineHeight: 1.6, margin: '4px 0' }}>
          {renderInline(l.trim())}
        </p>
      ))}
    </div>
  )
}

function BlocoCuidado({ conteudo }) {
  return (
    <div style={{
      background: 'rgba(239, 68, 68, 0.08)', borderLeft: '4px solid #ef4444',
      borderRadius: '0 12px 12px 0', padding: '14px 18px', margin: '16px 0'
    }}>
      <p style={{ color: '#ef4444', fontWeight: 700, fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        ⚠️ Cuidado
      </p>
      {conteudo.trim().split('\n').filter(l => l.trim()).map((l, i) => (
        <p key={i} style={{ color: '#FAF7F2', fontSize: 13, lineHeight: 1.6, margin: '4px 0' }}>
          {renderInline(l.trim())}
        </p>
      ))}
    </div>
  )
}

function BlocoDica({ conteudo }) {
  return (
    <div style={{
      background: 'rgba(234, 179, 8, 0.08)', borderLeft: '4px solid #eab308',
      borderRadius: '0 12px 12px 0', padding: '14px 18px', margin: '16px 0'
    }}>
      <p style={{ color: '#eab308', fontWeight: 700, fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        💡 Dica
      </p>
      {conteudo.trim().split('\n').filter(l => l.trim()).map((l, i) => (
        <p key={i} style={{ color: '#FAF7F2', fontSize: 13, lineHeight: 1.6, margin: '4px 0' }}>
          {renderInline(l.trim())}
        </p>
      ))}
    </div>
  )
}

function BlocoCards({ conteudo }) {
  const linhas = conteudo.trim().split('\n').filter(l => l.trim() && l.startsWith('CARD:'))
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: linhas.length <= 2 ? '1fr 1fr' : 'repeat(auto-fill, minmax(200px, 1fr))',
      gap: 12, margin: '20px 0'
    }}>
      {linhas.map((linha, i) => {
        const partes = linha.slice(5).trim().split('|')
        const emoji = partes[0]?.trim() || ''
        const titulo = partes[1]?.trim() || ''
        const descricao = partes[2]?.trim() || ''
        return (
          <div key={i} style={{
            background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 14,
            padding: '16px', display: 'flex', flexDirection: 'column', gap: 8
          }}>
            <span style={{ fontSize: 28 }}>{emoji}</span>
            <p style={{ color: '#FAF7F2', fontWeight: 700, fontSize: 14, margin: 0 }}>
              {renderInline(titulo)}
            </p>
            {descricao && (
              <p style={{ color: '#9ca3af', fontSize: 12, lineHeight: 1.5, margin: 0 }}>
                {renderInline(descricao)}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}

function BlocoResumo({ conteudo }) {
  const linhas = conteudo.trim().split('\n').filter(l => l.trim())
  return (
    <div style={{
      background: 'rgba(139, 111, 71, 0.12)', border: '1px solid rgba(139, 111, 71, 0.3)',
      borderRadius: 16, padding: '20px', margin: '20px 0'
    }}>
      <p style={{ color: '#C4A882', fontWeight: 700, fontSize: 13, marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        📋 Resumo
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {linhas.map((l, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <span style={{ color: '#8B6F47', fontWeight: 700, fontSize: 16, flexShrink: 0, lineHeight: 1.4 }}>✓</span>
            <p style={{ color: '#FAF7F2', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
              {renderInline(l.replace(/^- /, '').trim())}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

// --- Renderizador de texto normal linha por linha ---
function renderLinhasNormais(bloco, chaveBase) {
  return bloco.split('\n').map((linha, i) => {
    const key = `${chaveBase}-${i}`
    if (linha.startsWith('## ')) {
      return (
        <h2 key={key} style={{ color: '#FAF7F2', fontSize: 18, fontWeight: 700, marginTop: 28, marginBottom: 12 }}>
          {renderInline(linha.slice(3))}
        </h2>
      )
    }
    if (linha.startsWith('### ')) {
      return (
        <h3 key={key} style={{ color: '#C4A882', fontSize: 15, fontWeight: 600, marginTop: 20, marginBottom: 8 }}>
          {renderInline(linha.slice(4))}
        </h3>
      )
    }
    if (linha.startsWith('> **')) {
      return (
        <div key={key} style={{
          background: 'rgba(139, 111, 71, 0.1)', borderLeft: '4px solid #8B6F47',
          borderRadius: '0 10px 10px 0', padding: '10px 14px', margin: '12px 0',
          color: '#C4A882', fontSize: 13
        }}>
          {renderInline(linha.slice(2))}
        </div>
      )
    }
    if (linha.startsWith('> ')) {
      return (
        <blockquote key={key} style={{
          borderLeft: '3px solid #2a2a2a', paddingLeft: 14, margin: '8px 0',
          color: '#9ca3af', fontStyle: 'italic', fontSize: 13
        }}>
          {renderInline(linha.slice(2))}
        </blockquote>
      )
    }
    if (linha.startsWith('- ')) {
      return (
        <div key={key} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, margin: '4px 0', marginLeft: 8 }}>
          <span style={{ color: '#8B6F47', fontSize: 16, flexShrink: 0, lineHeight: 1.4 }}>•</span>
          <p style={{ color: '#9ca3af', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
            {renderInline(linha.slice(2))}
          </p>
        </div>
      )
    }
    if (linha.startsWith('**') && linha.endsWith('**')) {
      return (
        <p key={key} style={{ color: '#FAF7F2', fontWeight: 700, fontSize: 14, margin: '6px 0' }}>
          {renderInline(linha.slice(2, -2))}
        </p>
      )
    }
    if (linha.trim()) {
      return (
        <p key={key} style={{ color: '#9ca3af', fontSize: 14, lineHeight: 1.7, margin: '4px 0' }}>
          {renderInline(linha)}
        </p>
      )
    }
    return <div key={key} style={{ height: 8 }} />
  })
}

// --- Parser principal de blocos ---
const BLOCOS_TAGS = ['DIALOGO', 'COMPARACAO', 'PASSOS', 'REGRA', 'CUIDADO', 'DICA', 'CARDS', 'RESUMO']

function renderConteudo(texto) {
  // Monta regex para detectar qualquer bloco especial
  const tagPattern = BLOCOS_TAGS.join('|')
  const splitRegex = new RegExp(`(\\[(?:${tagPattern})\\][\\s\\S]*?\\[/(?:${tagPattern})\\])`, 'g')
  const segmentos = texto.split(splitRegex)

  return segmentos.map((seg, idx) => {
    // Tenta identificar se é um bloco especial
    for (const tag of BLOCOS_TAGS) {
      const openTag = `[${tag}]`
      const closeTag = `[/${tag}]`
      if (seg.startsWith(openTag) && seg.includes(closeTag)) {
        const inner = seg.slice(openTag.length, seg.lastIndexOf(closeTag))
        const key = `bloco-${tag}-${idx}`
        switch (tag) {
          case 'DIALOGO': return <BlocoDialogo key={key} conteudo={inner} />
          case 'COMPARACAO': return <BlocoComparacao key={key} conteudo={inner} />
          case 'PASSOS': return <BlocoPassos key={key} conteudo={inner} />
          case 'REGRA': return <BlocoRegra key={key} conteudo={inner} />
          case 'CUIDADO': return <BlocoCuidado key={key} conteudo={inner} />
          case 'DICA': return <BlocoDica key={key} conteudo={inner} />
          case 'CARDS': return <BlocoCards key={key} conteudo={inner} />
          case 'RESUMO': return <BlocoResumo key={key} conteudo={inner} />
          default: break
        }
      }
    }
    // Texto normal
    return (
      <div key={`texto-${idx}`}>
        {renderLinhasNormais(seg, `ln-${idx}`)}
      </div>
    )
  })
}

// --- Página principal ---
export default function AulaPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const [concluida, setConcluida] = useState(false)
  const aula = AULAS_CONTEUDO[id] || AULAS_CONTEUDO['1-1']
  const idx = SIDEBAR_AULAS.findIndex(a => a.id === id)
  const prev = idx > 0 ? SIDEBAR_AULAS[idx - 1] : null
  const next = idx < SIDEBAR_AULAS.length - 1 ? SIDEBAR_AULAS[idx + 1] : null

  return (
    <div className="flex h-full" style={{ background: '#0F0F0F' }}>
      {/* Sidebar */}
      <div style={{
        width: 288, background: '#111111', borderRight: '1px solid #1f1f1f',
        flexShrink: 0, overflowY: 'auto'
      }}>
        <div style={{ padding: '16px', borderBottom: '1px solid #1f1f1f' }}>
          <button
            onClick={() => nav(-1)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              color: '#6b7280', fontSize: 13, background: 'none', border: 'none', cursor: 'pointer',
              marginBottom: 8, padding: 0
            }}
          >
            <ArrowLeft size={14} /> Voltar
          </button>
          <h3 style={{ color: '#FAF7F2', fontWeight: 600, fontSize: 13, margin: 0 }}>
            {aula.modulo_titulo}
          </h3>
        </div>
        <div style={{ padding: 8 }}>
          {SIDEBAR_AULAS.map((a, i) => (
            <button
              key={a.id}
              onClick={() => nav(`/aula/${a.id}`)}
              style={{
                width: '100%', textAlign: 'left', padding: '10px 12px',
                borderRadius: 10, fontSize: 12, display: 'flex', alignItems: 'center',
                gap: 10, marginBottom: 2, border: 'none', cursor: 'pointer', transition: 'background 0.15s',
                background: a.id === id ? '#8B6F47' : 'transparent',
                color: a.id === id ? '#FAF7F2' : '#6b7280'
              }}
            >
              <span style={{
                width: 20, height: 20, borderRadius: '50%', border: '1px solid',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 10, fontWeight: 700, flexShrink: 0,
                borderColor: a.id === id ? 'rgba(255,255,255,0.4)' : a.concluida ? '#22c55e' : '#3a3a3a',
                background: a.concluida && a.id !== id ? 'rgba(34,197,94,0.1)' : 'transparent',
                color: a.id === id ? '#FAF7F2' : a.concluida ? '#22c55e' : '#6b7280'
              }}>
                {a.concluida ? '✓' : i + 1}
              </span>
              {a.titulo}
            </button>
          ))}
        </div>
      </div>

      {/* Conteúdo */}
      <div style={{ flex: 1, overflowY: 'auto', background: '#0F0F0F' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px' }}>
          <h1 style={{ color: '#FAF7F2', fontSize: 22, fontWeight: 700, marginBottom: 6 }}>
            {aula.titulo}
          </h1>
          <p style={{
            color: '#8B6F47', fontSize: 11, fontWeight: 600, marginBottom: 28,
            textTransform: 'uppercase', letterSpacing: '0.08em'
          }}>
            {aula.modulo_titulo}
          </p>

          {/* Player placeholder */}
          <div style={{
            background: '#111111', borderRadius: 16, aspectRatio: '16/9',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: 32, position: 'relative', overflow: 'hidden',
            border: '1px solid #1f1f1f'
          }}>
            <div style={{
              width: 60, height: 60, borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
            }}>
              <Play size={22} color="#FAF7F2" style={{ marginLeft: 3 }} />
            </div>
            <div style={{
              position: 'absolute', bottom: 16, left: 16, right: 16,
              height: 3, background: 'rgba(255,255,255,0.1)', borderRadius: 4
            }}>
              <div style={{ height: '100%', width: 0, background: '#8B6F47', borderRadius: 4 }} />
            </div>
          </div>

          {/* Conteúdo com parser de blocos */}
          <div>
            {renderConteudo(aula.conteudo)}
          </div>

          {/* Download PDF */}
          <div style={{
            marginTop: 32, padding: '16px', background: '#1a1a1a',
            borderRadius: 14, border: '1px solid #2a2a2a',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between'
          }}>
            <div>
              <p style={{ color: '#FAF7F2', fontSize: 14, fontWeight: 600, margin: 0 }}>
                Material de apoio
              </p>
              <p style={{ color: '#6b7280', fontSize: 12, margin: '2px 0 0' }}>
                Baixe o PDF desta aula para consulta
              </p>
            </div>
            <button style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 16px', borderRadius: 10, background: '#1f1f1f',
              color: '#FAF7F2', fontSize: 12, fontWeight: 600, border: '1px solid #2a2a2a',
              cursor: 'pointer', transition: 'background 0.15s'
            }}>
              <Download size={14} /> Download PDF
            </button>
          </div>

          {/* Navegação */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginTop: 32, paddingTop: 24, borderTop: '1px solid #1f1f1f'
          }}>
            <button
              onClick={() => prev && nav(`/aula/${prev.id}`)}
              disabled={!prev}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px',
                borderRadius: 10, border: '1px solid #2a2a2a', fontSize: 13,
                color: prev ? '#9ca3af' : '#3a3a3a',
                background: 'transparent', cursor: prev ? 'pointer' : 'not-allowed',
                opacity: prev ? 1 : 0.4
              }}
            >
              <ArrowLeft size={14} /> Aula anterior
            </button>

            <button
              onClick={() => setConcluida(true)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px',
                borderRadius: 10, fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer',
                background: concluida ? 'rgba(34,197,94,0.15)' : '#8B6F47',
                color: concluida ? '#22c55e' : '#FAF7F2'
              }}
            >
              <CheckCircle size={14} />
              {concluida ? 'Concluída!' : 'Marcar como concluída'}
            </button>

            <button
              onClick={() => next && nav(`/aula/${next.id}`)}
              disabled={!next}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px',
                borderRadius: 10, background: next ? '#8B6F47' : '#2a2a2a',
                color: next ? '#FAF7F2' : '#4a4a4a', fontSize: 13, fontWeight: 600,
                border: 'none', cursor: next ? 'pointer' : 'not-allowed',
                opacity: next ? 1 : 0.4
              }}
            >
              Próxima aula <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
