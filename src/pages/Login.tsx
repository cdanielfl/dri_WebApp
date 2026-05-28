import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, GraduationCap, Lock, Mail, ArrowRight, Compass, Sparkles, AlertCircle } from 'lucide-react';

export default function Login() {
  const { login, loading } = useApp();
  const navigate = useNavigate();
  const [matricula, setMatricula] = useState('202310459');
  const [password, setPassword] = useState('senha123');
  const [error, setError] = useState('');
  const [showDemoTip, setShowDemoTip] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!matricula || !password) {
      setError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    try {
      const success = await login(matricula, password);
      if (success) {
        navigate('/dashboard');
      } else {
        setError('Matrícula ou senha incorretos.');
      }
    } catch (err) {
      setError('Erro de autenticação no servidor simulado. Tente novamente.');
    }
  };

  const handleGoogleLogin = async () => {
    // Simulated Google Login
    const success = await login('202310459', 'google-oauth');
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-slate-50 text-slate-800 transition-colors duration-300">
      
      {/* LEFT COLUMN: Clean, minimalist professional login form */}
      <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-12 md:p-16 bg-white shadow-xl lg:shadow-none z-10">
        
        {/* Top Header Identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-brand-500 flex items-center justify-center text-white shadow-md shadow-brand-200">
            <Compass size={22} className="animate-spin-slow text-white" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-brand-900 flex items-center gap-1.5">
              DRI <span className="text-brand-500 font-medium text-lg">Exchange</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Depto. de Relações Internacionais</p>
          </div>
        </div>

        {/* Center Main Login Form Card */}
        <div className="my-auto py-10 max-w-md w-full mx-auto space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Portal de Candidatura
            </h2>
            <p className="text-sm text-slate-500">
              Gerencie suas candidaturas de mobilidade e bolsas internacionais no sistema central acadêmico.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-3.5 bg-red-50 border-l-4 border-red-500 text-red-800 rounded-lg flex items-start gap-2.5 text-xs font-semibold shadow-sm"
              >
                <AlertCircle className="shrink-0 text-red-500 mt-0.5" size={16} />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">
                Matrícula Acadêmica
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text" 
                  value={matricula}
                  onChange={(e) => setMatricula(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-lg outline-none text-sm transition-all focus:ring-2 focus:ring-brand-100" 
                  placeholder="Ex: 202310459"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">
                  Senha Institucional
                </label>
                <a href="#" className="text-xs text-brand-600 hover:text-brand-800 transition-colors hover:underline">
                  Esqueci minha senha
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-brand-500 focus:bg-white rounded-lg outline-none text-sm transition-all focus:ring-2 focus:ring-brand-100" 
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-lg text-sm flex items-center justify-center gap-2 shadow-md shadow-brand-100 transition-all active:scale-98 cursor-pointer disabled:opacity-80"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  Entrar no Painel <ArrowRight size={16} />
                </>
              )}
            </button>

            {/* Quick SSO with Google simulation */}
            <div className="relative my-6 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <span className="relative px-3 bg-white text-xs font-semibold text-slate-400 uppercase tracking-wider">Ou acesse com</span>
            </div>

            <button 
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-lg text-xs flex items-center justify-center gap-2.5 transition-all shadow-sm"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.564-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.462 0 4.113 1.023 5.056 1.921l3.245-3.123C18.441 1.91 15.626 1 12.24 1 6.059 1 1 6.059 1 12.24s5.059 11.24 11.24 11.24c6.458 0 10.748-4.529 10.748-10.938 0-.742-.08-1.305-.18-1.857H12.24z"/>
              </svg>
              <span>Entrar com Login Único Federal (gov.br)</span>
            </button>
          </form>

          {showDemoTip && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-3 bg-brand-50 border border-brand-100 rounded-lg"
            >
              <div className="flex items-start gap-2">
                <Sparkles size={16} className="text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-brand-900">Protótipo Funcional SaaS</h4>
                  <p className="text-[11px] text-brand-700 mt-0.5 leading-relaxed">
                    Você pode acessar com qualquer credencial (ou clicar direto em Entrar). Os dados do aluno <strong>Lucas Souza</strong> estão simulados com persistência real em localStorage.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Footer legalities */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-400 font-medium">
          <span>© 2026 DRI Universidade Federal.</span>
          <div className="flex gap-3">
            <a href="#" className="hover:text-slate-600 hover:underline">Primeiro Acesso</a>
            <span className="text-slate-200">•</span>
            <a href="#" className="hover:text-slate-600 hover:underline">Termos de Uso</a>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Splendid interactive illustrative banner with SaaS statistics */}
      <div className="hidden lg:col-span-7 lg:flex flex-col justify-between p-12 relative bg-gradient-to-tr from-brand-900 via-brand-800 to-brand-700 text-white overflow-hidden">
        
        {/* Ornamental glowing background spheres */}
        <div className="absolute top-0 right-0 w-[500px] h-[550px] bg-brand-500 rounded-full mix-blend-screen filter blur-[120px] opacity-[0.25] -z-1"></div>
        <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] bg-blue-400 rounded-full mix-blend-screen filter blur-[100px] opacity-[0.15] -z-1"></div>

        {/* Elegant top metadata */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-brand-200 tracking-widest uppercase">
            <Globe size={14} className="text-brand-400 animate-spin-slow" />
            <span>Mobilidade Global Integrada</span>
          </div>
          <span className="px-2.5 py-1 bg-white/10 hover:bg-white/15 transition-all rounded-full text-[10px] font-bold text-brand-100 border border-white/20">
            Processo Seletivo 2026.2
          </span>
        </div>

        {/* Dynamic mockup of dashboard widgets using visual components */}
        <div className="my-auto max-w-xl space-y-10">
          <div className="space-y-4">
            <span className="px-3 py-1 bg-brand-600 text-white text-[10px] font-extrabold uppercase tracking-widest rounded-md">
              Destaque Acadêmico
            </span>
            <h3 className="text-4xl font-extrabold tracking-tight leading-tight md:text-5xl">
              Estude nas melhores universidades do mundo.
            </h3>
            <p className="text-base text-brand-100 max-w-lg leading-relaxed">
              O DRI facilita sua jornada internacional com convênios simplificados na Europa, Ásia, Oceania e Américas. Bolsas de estudos de até € 1.500 mensais com passagens aéreas inclusas.
            </p>
          </div>

          {/* Grid of clean actual stats cards to demonstrate high fidelity */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/10">
              <span className="block text-2xl font-black text-white">120+</span>
              <span className="text-[10px] font-bold text-brand-200 uppercase tracking-wider mt-1 block">Universidades</span>
            </div>
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/10">
              <span className="block text-2xl font-black text-white">34</span>
              <span className="text-[10px] font-bold text-brand-200 uppercase tracking-wider mt-1 block">Países Parceiros</span>
            </div>
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/10">
              <span className="block text-2xl font-black text-white">R$ 540K</span>
              <span className="text-[10px] font-bold text-brand-200 uppercase tracking-wider mt-1 block">Bolsas Previstas</span>
            </div>
          </div>

          {/* SaaS card design preview mimicking the platform */}
          <div className="p-5 bg-slate-900/60 backdrop-blur-lg rounded-2xl border border-slate-800 shadow-2xl relative">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Lucas Souza • Status da Inscrição</span>
            </div>
            <div className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400">
                  🇩🇪
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white">Technical University of Munich</h5>
                  <p className="text-[10px] text-slate-400">Alemanha • Inscrição via Bolsas DRI</p>
                </div>
              </div>
              <span className="px-2 py-0.5 bg-blue-900/40 border border-blue-500 text-brand-300 text-[9px] font-bold uppercase tracking-wider rounded">
                Em Análise Técnica
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Bottom Quotes */}
        <div className="flex items-center gap-4 text-xs font-semibold text-brand-200">
          <GraduationCap className="text-brand-400" size={18} />
          <span className="italic">"A oportunidade de estudar em Munique alargou meus horizontes técnicos e pessoais."</span>
          <span className="text-[10px] text-brand-300 font-bold">— Giovanna Santos, Aluna de Engenharia (Mobilidade 2024)</span>
        </div>

      </div>

    </div>
  );
}
