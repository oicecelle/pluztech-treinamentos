import React from 'react'
import { Users, BookOpen, BarChart2 } from 'lucide-react'

const ALUNOS_MOCK = [
  { nome:'Maria Silva', cargo:'Assistente', progresso:72, ultimo_acesso:'Hoje' },
  { nome:'Beatriz Santos', cargo:'Assistente', progresso:45, ultimo_acesso:'Ontem' },
  { nome:'Carolina Lima', cargo:'Suporte', progresso:90, ultimo_acesso:'Hoje' },
  { nome:'Fernanda Costa', cargo:'Suporte', progresso:33, ultimo_acesso:'3 dias atrás' },
]

export default function AdminPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-[#0F0F0F] mb-8">Painel Administrativo</h1>
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { icon:Users, label:'Alunas ativas', value:'4', color:'text-[#8B6F47] bg-[#8B6F47]/10' },
          { icon:BookOpen, label:'Módulos criados', value:'14', color:'text-blue-600 bg-blue-100' },
          { icon:BarChart2, label:'Média de progresso', value:'60%', color:'text-green-600 bg-green-100' },
        ].map(({icon:Icon,label,value,color}) => (
          <div key={label} className="bg-white rounded-2xl p-6 border border-[#F0EBE3]">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}><Icon size={20}/></div>
            <p className="text-2xl font-bold text-[#0F0F0F]">{value}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl border border-[#F0EBE3] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#F0EBE3]">
          <h2 className="font-semibold text-[#0F0F0F]">Progresso das Alunas</h2>
        </div>
        <div className="divide-y divide-[#F0EBE3]">
          {ALUNOS_MOCK.map(a => (
            <div key={a.nome} className="px-6 py-4 flex items-center gap-4">
              <div className="w-9 h-9 rounded-full bg-[#8B6F47] flex items-center justify-center text-white font-bold text-sm">{a.nome[0]}</div>
              <div className="flex-1">
                <p className="text-sm font-medium text-[#0F0F0F]">{a.nome}</p>
                <p className="text-xs text-gray-500">{a.cargo} · Último acesso: {a.ultimo_acesso}</p>
              </div>
              <div className="w-32">
                <div className="flex justify-between text-xs mb-1"><span className="text-gray-500">Progresso</span><span className="font-medium">{a.progresso}%</span></div>
                <div className="h-1.5 bg-[#F0EBE3] rounded-full"><div className="h-full bg-[#8B6F47] rounded-full" style={{width:`${a.progresso}%`}}/></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
