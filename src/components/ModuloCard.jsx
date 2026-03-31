import { useNavigate } from 'react-router-dom'
import ProgressBar from './ProgressBar'
import Badge from './Badge'
import { Lock, CheckCircle, Play } from 'lucide-react'

export default function ModuloCard({ modulo }) {
  const nav = useNavigate()
  const statusConfig = {
    concluido: { badge:'success', text:'Concluído', icon:<CheckCircle size={16} className="text-green-600"/>, border:'border-green-200' },
    em_andamento: { badge:'brown', text:'Em andamento', icon:<Play size={16} className="text-[#8B6F47]"/>, border:'border-[#8B6F47]' },
    disponivel: { badge:'gray', text:'Disponível', icon:null, border:'border-[#F0EBE3]' },
    bloqueado: { badge:'gray', text:'Bloqueado', icon:<Lock size={16} className="text-gray-400"/>, border:'border-[#F0EBE3]' },
  }
  const cfg = statusConfig[modulo.status] || statusConfig.bloqueado
  const bloqueado = modulo.status === 'bloqueado'

  return (
    <div
      onClick={() => !bloqueado && nav(`/modulo/${modulo.id}`)}
      className={`bg-white rounded-2xl p-5 border-2 ${cfg.border} transition-all duration-200
        ${bloqueado ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-lg hover:-translate-y-0.5'}`}>
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{modulo.icone}</span>
        <div className="flex items-center gap-1.5">
          {cfg.icon}
          <Badge variant={cfg.badge}>{cfg.text}</Badge>
        </div>
      </div>
      <h3 className="font-semibold text-[#0F0F0F] mb-1 text-sm">{modulo.titulo}</h3>
      <p className="text-gray-500 text-xs mb-3">{modulo.aulas} aulas · {modulo.duracao} min</p>
      <ProgressBar value={modulo.progresso} showLabel={modulo.progresso > 0}/>
      {!bloqueado && (
        <button className="mt-3 w-full py-2 rounded-xl bg-[#0F0F0F] text-white text-xs font-medium hover:bg-[#8B6F47] transition-colors">
          {modulo.status === 'concluido' ? 'Rever módulo' : modulo.status === 'em_andamento' ? 'Continuar' : 'Iniciar'}
        </button>
      )}
    </div>
  )
}
