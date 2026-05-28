import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Editais from './pages/Editais';
import Inscricao from './pages/Inscricao';
import Documentos from './pages/Documentos';
import Acompanhamento from './pages/Acompanhamento';
import Notificacoes from './pages/Notificacoes';
import Suporte from './pages/Suporte';
import Configuracoes from './pages/Configuracoes';
import { Compass, Bell, Search, Command, Check, Sparkles, AlertCircle, LogOut } from 'lucide-react';

function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { user, profile, notifications, documents, logout } = useApp();
  const location = useLocation();
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Protect the route
  if (!user || !user.loggedIn) {
    return <Navigate to="/" replace />;
  }

  // Count unread notifications
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 dark:bg-dark-950 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-200">
      
      {/* Sidebar navigation */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        
        {/* TOPBAR: Beautiful Vercel/Linear-inspired topbar */}
        <header className="h-16 bg-white dark:bg-dark-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 shrink-0 relative z-10 transition-all">
          
          {/* Breadcrumb / Left header area */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-300 dark:text-slate-700 uppercase tracking-widest">DRIPORTAL</span>
            <span className="text-slate-300 dark:text-slate-700 select-none">/</span>
            <span className="text-xs font-black text-brand-700 dark:text-brand-400 uppercase tracking-widest">
              {location.pathname.replace('/', '') || 'Início'}
            </span>
          </div>

          {/* Search bar command-like input */}
          <div className="hidden md:flex items-center w-full max-w-md mx-4 relative">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${searchFocused ? 'text-brand-500' : 'text-slate-400'}`} size={15} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
              placeholder="Pesquisa rápida (Buscar editais, vagas, países...)" 
              className="w-full pl-9 pr-14 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-dark-950 text-xs text-slate-800 dark:text-slate-200 outline-none transition-all focus:border-brand-500 focus:bg-white dark:focus:bg-dark-900"
            />
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5 text-[9px] text-slate-400 dark:text-slate-600 bg-white dark:bg-dark-900 px-1.5 py-0.5 rounded border border-slate-200/60 dark:border-slate-800">
              <Command size={8} />
              <span>K</span>
            </div>

            {/* Quick simulated search suggestions drop down only when writing something */}
            {searchQuery && searchFocused && (
              <div className="absolute top-[38px] left-0 right-0 p-2 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-20 space-y-1 animate-slide-up">
                <span className="block text-[9px] text-slate-400 font-bold uppercase tracking-wider p-1.5">Resultados de Busca Simulados</span>
                <Link 
                  to="/editais" 
                  onClick={() => setSearchQuery('')}
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-dark-950 text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  <span>🇩🇪 Technical University of Munich (Vagas Abertas)</span>
                  <span className="text-[10px] text-zinc-400 font-mono">Ir para editais</span>
                </Link>
                <Link 
                  to="/documentos" 
                  onClick={() => setSearchQuery('')}
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-dark-950 text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  <span>📄 Upload do Histórico Escolar (Documento pendente)</span>
                  <span className="text-[10px] text-zinc-400 font-mono">Documentos</span>
                </Link>
              </div>
            )}
          </div>

          {/* Right quick details, notifications status, configurations avatar and details */}
          <div className="flex items-center gap-5">
            
            {/* Quick Notification alert bell */}
            <Link 
              to="/notificacoes" 
              className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-dark-950 rounded-full transition-all relative"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <div className="absolute top-1 right-1 w-4 h-4 bg-red-500 border-2 border-white dark:border-dark-900 rounded-full flex items-center justify-center text-[8px] font-black text-white">
                  {unreadCount}
                </div>
              )}
            </Link>

            {/* Active profile Quick Avatar widget connecting to config page */}
            <Link 
              to="/configuracoes" 
              className="flex items-center gap-2.5 pl-4 border-l border-slate-100 dark:border-slate-800 group hover:opacity-80 transition-all"
            >
              <div className="flex flex-col items-end leading-none">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-brand-500 transition-colors">
                  {profile.name}
                </span>
                <span className="text-[9px] text-slate-400 font-semibold tracking-wide block mt-1">
                  Mat.: {profile.matricula}
                </span>
              </div>
              <div className="w-8.5 h-8.5 rounded-full bg-gradient-to-tr from-brand-600 to-blue-400 flex items-center justify-center text-white font-extrabold text-xs shadow-md border-2 border-white dark:border-dark-900 shadow-brand-100 dark:shadow-none">
                {profile.name.slice(0, 2).toUpperCase()}
              </div>
            </Link>

          </div>

        </header>

        {/* PAGE BODY AREA: Screen rendering */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {children}
        </main>

        {/* SAAS SLICK SYSTEM STATUS FOOTER */}
        <footer className="h-8 bg-white dark:bg-dark-900 border-t border-slate-200 dark:border-slate-800 px-6 flex items-center justify-between text-[10px] font-semibold text-slate-400 dark:text-slate-500 shrink-0 select-none">
          <div className="flex items-center gap-4 uppercase tracking-wider">
            <span className="flex items-center gap-1.5 text-green-600 dark:text-green-500">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              Servidor DRI Ativo
            </span>
            <span className="text-slate-200 dark:text-slate-800">|</span>
            <span>Estudante Autenticado por JWT</span>
            <span className="text-slate-200 dark:text-slate-800">|</span>
            <span>Versão SaaS 1.4.0</span>
          </div>

          <div className="flex items-center gap-1">
            <Compass size={11} className="text-slate-400" />
            <span>© 2026 Depto. de Relações Internacionais • Mobilidade de Graduação</span>
          </div>
        </footer>

      </div>

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* Public Routing */}
          <Route path="/" element={<Login />} />
          
          {/* Authenticated Dashboard Core Pages */}
          <Route path="/dashboard" element={<ProtectedLayout><Dashboard /></ProtectedLayout>} />
          <Route path="/editais" element={<ProtectedLayout><Editais /></ProtectedLayout>} />
          <Route path="/inscricao" element={<ProtectedLayout><Inscricao /></ProtectedLayout>} />
          <Route path="/documentos" element={<ProtectedLayout><Documentos /></ProtectedLayout>} />
          <Route path="/acompanhamento" element={<ProtectedLayout><Acompanhamento /></ProtectedLayout>} />
          <Route path="/notificacoes" element={<ProtectedLayout><Notificacoes /></ProtectedLayout>} />
          <Route path="/suporte" element={<ProtectedLayout><Suporte /></ProtectedLayout>} />
          <Route path="/configuracoes" element={<ProtectedLayout><Configuracoes /></ProtectedLayout>} />

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}
