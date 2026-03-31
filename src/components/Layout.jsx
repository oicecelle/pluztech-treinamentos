import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Home, BookOpen, BookMarked, Settings, LogOut, ChevronRight } from 'lucide-react'

const NAV = [
  { to:'/', icon:Home, label:'Dashboard' },
  { to:'/manual', icon:BookMarked, label:'Manual Rápido' },
  { to:'/admin', icon:Settings, label:'Administração' },
]

export default function Layout({ children }) {
  const loc = useLocation()
  const nav = useNavigate()
  const user = JSON.parse(localStorage.getItem('pluz_user') || '{}')

  function logout() {
    localStorage.removeItem('pluz_user')
    nav('/login')
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#FAF7F2]">
      {/* Sidebar */}
      <div className="w-64 bg-[#0F0F0F] flex flex-col flex-shrink-0">
        {/* Logo */}
        <div className="px-6 py-6 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#8B6F47]"/>
            <span className="text-white font-bold tracking-widest text-sm">PLUZ TECH</span>
          </div>
          <p className="text-white/40 text-xs mt-1 tracking-wider">TREINAMENTOS</p>
        </div>
        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map(({to,icon:Icon,label}) => {
            const active = loc.pathname === to
            return (
              <Link key={to} to={to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${active ? 'bg-[#8B6F47] text-white' : 'text-white/60 hover:text-white hover:bg-white/10'}`}>
                <Icon size={16}/>
                {label}
              </Link>
            )
          })}
        </nav>
        {/* User */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#8B6F47] flex items-center justify-center text-white text-sm font-bold">
              {(user.nome || 'U')[0].toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">{user.nome || 'Usuária'}</p>
              <p className="text-white/40 text-xs truncate">{user.cargo || 'Assistente'}</p>
            </div>
            <button onClick={logout} className="text-white/40 hover:text-white transition-colors">
              <LogOut size={14}/>
            </button>
          </div>
        </div>
      </div>
      {/* Main */}
      <div className="flex-1 overflow-y-auto">
        {children}
      </div>
    </div>
  )
}
