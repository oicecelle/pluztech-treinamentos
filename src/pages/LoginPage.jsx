import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const nav = useNavigate()

  function handleLogin(e) {
    e.preventDefault()
    if (!email || !senha) { setErro('Preencha email e senha'); return }
    // Demo: qualquer email/senha funciona
    localStorage.setItem('pluz_user', JSON.stringify({
      nome: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
      email,
      cargo: 'Assistente'
    }))
    nav('/')
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#8B6F47]"/>
            <span className="text-white font-bold tracking-widest text-xl">PLUZ TECH</span>
          </div>
          <p className="text-white/50 text-sm tracking-widest">PLATAFORMA DE TREINAMENTOS</p>
        </div>
        {/* Form */}
        <div className="bg-white rounded-2xl p-8">
          <h2 className="text-xl font-bold text-[#0F0F0F] mb-1">Bem-vinda de volta!</h2>
          <p className="text-gray-500 text-sm mb-6">Entre com suas credenciais para continuar</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">E-mail</label>
              <input
                type="email" value={email} onChange={e=>setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#8B6F47] focus:ring-2 focus:ring-[#8B6F47]/20 transition-all"/>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Senha</label>
              <input
                type="password" value={senha} onChange={e=>setSenha(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#8B6F47] focus:ring-2 focus:ring-[#8B6F47]/20 transition-all"/>
            </div>
            {erro && <p className="text-red-500 text-xs bg-red-50 px-3 py-2 rounded-lg">{erro}</p>}
            <button type="submit"
              className="w-full py-3 rounded-xl bg-[#0F0F0F] text-white font-semibold text-sm hover:bg-[#8B6F47] transition-colors mt-2">
              Entrar
            </button>
          </form>
        </div>
        <p className="text-center text-white/30 text-xs mt-6">© 2026 Pluz Tech · Todos os direitos reservados</p>
      </div>
    </div>
  )
}
