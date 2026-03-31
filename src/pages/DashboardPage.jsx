import React from 'react'
import { useNavigate } from 'react-router-dom'
import ModuloCard from '../components/ModuloCard'
import ProgressBar from '../components/ProgressBar'
import { Award, BookOpen, Clock, Star } from 'lucide-react'

const MODULOS = [
  { id:'1', titulo:'Bem-vinda à Pluz Tech', icone:'🏢', aulas:6, duracao:45, progresso:100, status:'concluido' },
  { id:'2', titulo:'Home Office e Contratação', icone:'🏠', aulas:5, duracao:30, progresso:60, status:'em_andamento' },
  { id:'3', titulo:'Ferramentas da Equipe', icone:'🛠️', aulas:5, duracao:60, progresso:0, status:'disponivel' },
  { id:'4', titulo:'Automações e IA', icone:'🤖', aulas:6, duracao:40, progresso:0, status:'bloqueado' },
  { id:'5', titulo:'Ser Assistente Remota', icone:'💼', aulas:5, duracao:50, progresso:0, status:'bloqueado' },
  { id:'6', titulo:'Dicionário da Assistência', icone:'📚', aulas:1, duracao:20, progresso:0, status:'bloqueado' },
  { id:'7', titulo:'Regras e Prioridades', icone:'📋', aulas:3, duracao:35, progresso:0, status:'bloqueado' },
  { id:'8', titulo:'Estratégias de Atendimento', icone:'💬', aulas:6, duracao:45, progresso:0, status:'bloqueado' },
  { id:'9', titulo:'Agendamentos', icone:'📅', aulas:5, duracao:30, progresso:0, status:'bloqueado' },
  { id:'10', titulo:'Copiloto no Chatwoot', icone:'🤝', aulas:4, duracao:25, progresso:0, status:'bloqueado' },
  { id:'11', titulo:'Comunicação Interna', icone:'👥', aulas:4, duracao:20, progresso:0, status:'bloqueado' },
  { id:'12', titulo:'Escopos: Suporte e Supervisão', icone:'🎯', aulas:3, duracao:35, progresso:0, status:'bloqueado' },
  { id:'13', titulo:'Situações Gerais', icone:'⚡', aulas:4, duracao:40, progresso:0, status:'bloqueado' },
  { id:'14', titulo:'Procedimentos e Objeções', icone:'💆‍♀️', aulas:1, duracao:60, progresso:0, status:'bloqueado' },
]

const CONQUISTAS = [
  { id:1, nome:'Primeira Aula', icone:'🌟', desbloqueada:true },
  { id:2, nome:'Módulo 1 Completo', icone:'🏆', desbloqueada:true },
  { id:3, nome:'Quiz Aprovada', icone:'✅', desbloqueada:true },
  { id:4, nome:'Metade da Trilha', icone:'🎯', desbloqueada:false },
  { id:5, nome:'Trilha Completa', icone:'🎓', desbloqueada:false },
  { id:6, nome:'Especialista', icone:'💎', desbloqueada:false },
]

export default function DashboardPage() {
  const nav = useNavigate()
  const user = JSON.parse(localStorage.getItem('pluz_user') || '{}')
  const progresso = Math.round(MODULOS.filter(m=>m.status==='concluido').length / MODULOS.length * 100)
  const proxModulo = MODULOS.find(m=>m.status==='em_andamento') || MODULOS.find(m=>m.status==='disponivel')

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#0F0F0F]">Bem-vinda de volta, {user.nome?.split(' ')[0] || 'Assistente'}! 🤎</h1>
        <p className="text-gray-500 mt-1">Continue de onde parou e avance na sua trilha de aprendizagem.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label:'Progresso geral', value:`${progresso}%`, icon:Star, color:'bg-[#8B6F47]/10 text-[#8B6F47]' },
          { label:'Módulos concluídos', value:`${MODULOS.filter(m=>m.status==='concluido').length}/${MODULOS.length}`, icon:BookOpen, color:'bg-green-100 text-green-700' },
          { label:'Horas de aprendizado', value:'3h 20m', icon:Clock, color:'bg-blue-100 text-blue-700' },
          { label:'Conquistas', value:`${CONQUISTAS.filter(c=>c.desbloqueada).length}/${CONQUISTAS.length}`, icon:Award, color:'bg-purple-100 text-purple-700' },
        ].map(({label,value,icon:Icon,color}) => (
          <div key={label} className="bg-white rounded-2xl p-5 border border-[#F0EBE3]">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${color}`}>
              <Icon size={18}/>
            </div>
            <p className="text-2xl font-bold text-[#0F0F0F]">{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Progresso + Próxima aula */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="col-span-2 bg-white rounded-2xl p-6 border border-[#F0EBE3]">
          <h2 className="font-semibold text-[#0F0F0F] mb-4">Seu progresso geral</h2>
          <ProgressBar value={progresso} height={12} showLabel/>
          <div className="flex gap-4 mt-4">
            {MODULOS.slice(0,6).map(m => (
              <div key={m.id} className="text-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm
                  ${m.status==='concluido' ? 'bg-green-100' : m.status==='em_andamento' ? 'bg-[#8B6F47] text-white' : 'bg-gray-100'}`}>
                  {m.icone}
                </div>
              </div>
            ))}
          </div>
        </div>

        {proxModulo && (
          <div className="bg-[#0F0F0F] rounded-2xl p-6 text-white">
            <p className="text-xs text-white/50 mb-2 uppercase tracking-wider">Próxima aula</p>
            <span className="text-3xl mb-2 block">{proxModulo.icone}</span>
            <h3 className="font-semibold mb-1">{proxModulo.titulo}</h3>
            <p className="text-white/60 text-xs mb-4">{proxModulo.aulas} aulas · {proxModulo.duracao} min</p>
            <button onClick={() => nav(`/modulo/${proxModulo.id}`)}
              className="w-full py-2.5 rounded-xl bg-[#8B6F47] text-white text-sm font-medium hover:bg-[#C4A882] transition-colors">
              {proxModulo.status === 'em_andamento' ? 'Continuar' : 'Iniciar'}
            </button>
          </div>
        )}
      </div>

      {/* Módulos */}
      <div className="mb-8">
        <h2 className="font-semibold text-[#0F0F0F] mb-4">Todos os módulos</h2>
        <div className="grid grid-cols-4 gap-4">
          {MODULOS.map(m => <ModuloCard key={m.id} modulo={m}/>)}
        </div>
      </div>

      {/* Conquistas */}
      <div>
        <h2 className="font-semibold text-[#0F0F0F] mb-4">Conquistas</h2>
        <div className="flex gap-4 flex-wrap">
          {CONQUISTAS.map(c => (
            <div key={c.id}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border w-24
                ${c.desbloqueada ? 'bg-white border-[#8B6F47] text-[#0F0F0F]' : 'bg-gray-50 border-gray-200 opacity-40'}`}>
              <span className="text-2xl">{c.icone}</span>
              <span className="text-xs text-center leading-tight font-medium">{c.nome}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
