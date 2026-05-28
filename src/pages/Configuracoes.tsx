import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { User, Lock, Bell, Globe2, Save, ShieldAlert, Sparkles, Languages, Sun, Moon } from 'lucide-react';

export default function Configuracoes() {
  const { profile, updateProfile, setLoading } = useApp();
  
  // Local state for forms
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passError, setPassError] = useState('');
  const [passSuccess, setPassSuccess] = useState('');
  const [profileSuccess, setProfileSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setProfileSuccess(false);

    setTimeout(() => {
      updateProfile({
        name,
        email,
        phone
      });
      setLoading(false);
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    }, 800);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPassError('');
    setPassSuccess('');

    if (!oldPassword || !newPassword || !confirmPassword) {
      setPassError('Por favor, preencha todos os campos de senha.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPassError('A nova senha e a confirmação não conferem.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPassSuccess('Sua senha corporativa foi redefinida com sucesso.');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setPassSuccess(''), 4000);
    }, 1000);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* Header section */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
          Configurações
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Gerencie suas preferências do sistema, perfil acadêmico e segurança.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Profiles and Security */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Card 1: Personal profile information */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-6"
          >
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 dark:border-slate-800">
              <User className="text-brand-500" size={20} />
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Perfil do Aluno</h2>
                <p className="text-xs text-slate-400 dark:text-slate-500">Atualize seus dados de contato e correspondência.</p>
              </div>
            </div>

            {profileSuccess && (
              <div className="p-3 bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800/40 rounded-lg text-xs font-semibold">
                Perfil de estudante salvo e sincronizado com o banco central DRI com sucesso.
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5Col">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Nome Completo</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-dark-950 text-slate-900 dark:text-slate-100 outline-none focus:border-brand-500 text-sm transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Matrícula Acadêmica (Bloqueada)</label>
                  <input 
                    type="text" 
                    value={profile.matricula}
                    disabled
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/30 text-slate-400 outline-none text-sm cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">E-mail Institucional</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-dark-950 text-slate-900 dark:text-slate-100 outline-none focus:border-brand-500 text-sm transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Telefone para Contato</label>
                  <input 
                    type="text" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-dark-950 text-slate-900 dark:text-slate-100 outline-none focus:border-brand-500 text-sm transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 bg-slate-50 dark:bg-dark-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60">
                <div>
                  <span className="block text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">Curso</span>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{profile.course}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">Semestre</span>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{profile.semester}º Semestre</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">IRA Global</span>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{profile.ira.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button 
                  type="submit"
                  className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Save size={14} /> Salvar Alterações
                </button>
              </div>
            </form>
          </motion.div>

          {/* Card 2: Security & Password */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-6"
          >
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 dark:border-slate-800">
              <Lock className="text-brand-500" size={20} />
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Segurança de Acesso</h2>
                <p className="text-xs text-slate-400 dark:text-slate-500">Gerencie sua senha institucional unificada.</p>
              </div>
            </div>

            {passError && (
              <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800/40 rounded-lg text-xs font-semibold">
                {passError}
              </div>
            )}

            {passSuccess && (
              <div className="p-3 bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800/40 rounded-lg text-xs font-semibold">
                {passSuccess}
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Senha Antiga</label>
                <input 
                  type="password" 
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="w-full max-w-md p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-dark-950 text-slate-900 dark:text-slate-100 outline-none focus:border-brand-500 text-sm transition-all"
                  placeholder="••••••••"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Nova Senha</label>
                  <input 
                    type="password" 
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-dark-950 text-slate-900 dark:text-slate-100 outline-none focus:border-brand-500 text-sm transition-all"
                    placeholder="••••••••"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Confirmar Nova Senha</label>
                  <input 
                    type="password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-dark-950 text-slate-900 dark:text-slate-100 outline-none focus:border-brand-500 text-sm transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button 
                  type="submit"
                  className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  Confirmar Redefinição
                </button>
              </div>
            </form>
          </motion.div>

        </div>

        {/* Right 1 Column: System preferences, theme e language */}
        <div className="space-y-8">
          
          {/* Theme & Design Selector */}
          <motion.div 
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-6"
          >
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 dark:border-slate-800">
              <Sun className="text-brand-500 dark:hidden" size={20} />
              <Moon className="text-brand-400 hidden dark:block" size={20} />
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Aparência do Painel</h2>
                <p className="text-xs text-slate-400 dark:text-slate-500">Mude e customize o tema da sua interface.</p>
              </div>
            </div>

            <div className="space-y-3">
              <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">Tema Escolhido</span>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => updateProfile({ theme: 'light' })}
                  className={`p-3 rounded-xl border flex items-center gap-2 justify-center transition-all cursor-pointer ${
                    profile.theme === 'light' 
                      ? 'border-brand-500 bg-brand-50/50 text-brand-700 font-bold' 
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Sun size={15} />
                  <span className="text-xs">Claro (padrão)</span>
                </button>

                <button 
                  onClick={() => updateProfile({ theme: 'dark' })}
                  className={`p-3 rounded-xl border flex items-center gap-2 justify-center transition-all cursor-pointer ${
                    profile.theme === 'dark' 
                      ? 'border-brand-500 bg-brand-950/25 text-brand-400 font-bold' 
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-dark-950 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Moon size={15} />
                  <span className="text-xs">Escuro</span>
                </button>
              </div>

              <div className="bg-slate-50 dark:bg-dark-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800/80 mt-2">
                <div className="flex items-start gap-2">
                  <Sparkles size={14} className="text-brand-500 mt-0.5 shrink-0" />
                  <span className="text-[10px] text-slate-400 leading-relaxed uppercase font-bold tracking-wider">
                    Suporta temas automáticos! Nosso linter e compilador estão sintonizados com o Tailwind v4.
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Language and Localization Selector */}
          <motion.div 
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-6"
          >
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 dark:border-slate-800">
              <Languages className="text-brand-500" size={20} />
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Idioma do Portal</h2>
                <p className="text-xs text-slate-400 dark:text-slate-500">Selecione o idioma de tradução do sistema acadêmico.</p>
              </div>
            </div>

            <div className="space-y-4">
              <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">Selecionar Idioma</span>
              
              <div className="space-y-2">
                {[
                  { code: 'pt', label: 'Português (Brasil)', flag: '🇧🇷' },
                  { code: 'en', label: 'English (United States)', flag: '🇺🇸' },
                  { code: 'es', label: 'Español (España)', flag: '🇪🇸' },
                ].map((lang) => (
                  <button 
                    key={lang.code}
                    onClick={() => updateProfile({ language: lang.code as any })}
                    className={`w-full p-2.5 rounded-lg border text-left flex items-center justify-between transition-all cursor-pointer ${
                      profile.language === lang.code
                        ? 'border-brand-500 bg-brand-50/20 text-brand-700 dark:text-brand-400 font-bold'
                        : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-dark-950 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="text-xs flex items-center gap-2">
                      <span>{lang.flag}</span>
                      <span>{lang.label}</span>
                    </span>
                    {profile.language === lang.code && (
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Institutional Compliance Checklist */}
          <motion.div 
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-5 bg-slate-900 text-white rounded-2xl"
          >
            <div className="flex items-center gap-2 mb-3">
              <ShieldAlert className="text-brand-400 shrink-0" size={18} />
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Respeito à LGPD Acadêmica</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-wider">
              Seus dados pessoais, históricos e arquivos carregados estão protegidos sob o regime geral da Lei Federal nº 13.709/2018 (LGPD). O compartilhamento de notas é restrito aos avaliadores técnicos da DRI.
            </p>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
