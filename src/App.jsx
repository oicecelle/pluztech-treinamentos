import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ModuloPage from './pages/ModuloPage'
import AulaPage from './pages/AulaPage'
import QuizPage from './pages/QuizPage'
import ManualPage from './pages/ManualPage'
import AdminPage from './pages/AdminPage'
import Layout from './components/Layout'

function PrivateRoute({ children }) {
  const user = localStorage.getItem('pluz_user')
  if (!user) return <Navigate to="/login" replace/>
  return <Layout>{children}</Layout>
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/" element={<PrivateRoute><DashboardPage/></PrivateRoute>}/>
      <Route path="/modulo/:id" element={<PrivateRoute><ModuloPage/></PrivateRoute>}/>
      <Route path="/aula/:id" element={<PrivateRoute><AulaPage/></PrivateRoute>}/>
      <Route path="/quiz/:id" element={<PrivateRoute><QuizPage/></PrivateRoute>}/>
      <Route path="/manual" element={<PrivateRoute><ManualPage/></PrivateRoute>}/>
      <Route path="/admin" element={<PrivateRoute><AdminPage/></PrivateRoute>}/>
      <Route path="*" element={<Navigate to="/" replace/>}/>
    </Routes>
  )
}
