import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Info, 
  AlertTriangle, 
  CheckCircle, 
  Mail, 
  X, 
  Trash2, 
  Layers, 
  Globe, 
  Upload, 
  LifeBuoy, 
  Sparkles,
  Check
} from 'lucide-react';
import { NotificationItem } from '../types';

export default function Notificacoes() {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useApp();
  const [filter, setFilter] = useState<string>('todos');

  // Filtered outcomes
  const filteredNotifs = notifications.filter(n => {
    if (filter === 'todos') return true;
    return n.category === filter;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'alert': 
        return <div className="p-2.5 rounded-xl bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400 border border-red-100 dark:border-red-900/10"><AlertTriangle size={16} /></div>;
      case 'success': 
        return <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/10"><CheckCircle size={16} /></div>;
      case 'warning': 
        return <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-100 dark:border-amber-900/10"><AlertTriangle size={16} /></div>;
      case 'mail': 
        return <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400 border border-blue-100 dark:border-blue-900/10"><Mail size={16} /></div>;
      default: 
        return <div className="p-2.5 rounded-xl bg-slate-50 text-slate-500 dark:bg-dark-955 dark:text-slate-400 border border-slate-100 dark:border-slate-800"><Info size={16} /></div>;
    }
  };

  const getCategoryIconSymbol = (cat: string) => {
    switch (cat) {
      case 'edital': return <Globe size={11} className="text-slate-400" />;
      case 'documento': return <Upload size={11} className="text-slate-400" />;
      case 'suporte': return <LifeBuoy size={11} className="text-slate-400" />;
      default: return <Layers size={11} className="text-slate-400" />;
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 select-none">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
            Central de Notificações
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Acompanhe avisos críticos, pareceres de documentação e informes gerais de editais.
          </p>
        </div>

        {unreadCount > 0 && (
          <button 
            onClick={markAllNotificationsAsRead}
            className="px-4 py-2 bg-white dark:bg-dark-900 hover:bg-slate-50 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-sm flex items-center gap-1.5 active:scale-98"
          >
            <Check size={14} className="text-green-600" /> Marcar tudo como lido
          </button>
        )}
      </div>

      {/* Tabs and Categories switches */}
      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800 pb-1 overflow-x-auto">
        {[
          { code: 'todos', label: 'Todas as Notidades', badge: notifications.length },
          { code: 'documento', label: 'Documentos', badge: notifications.filter(n => n.category === 'documento').length },
          { code: 'edital', label: 'Editais & Vagas', badge: notifications.filter(n => n.category === 'edital').length },
          { code: 'suporte', label: 'Atendimentos', badge: notifications.filter(n => n.category === 'suporte').length },
        ].map((tab) => (
          <button 
            key={tab.code}
            onClick={() => setFilter(tab.code)}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              filter === tab.code 
                ? 'border-brand-500 text-brand-700 dark:text-brand-400' 
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            <span>{tab.label}</span>
            {tab.badge > 0 && (
              <span className={`px-1.5 py-0.5 rounded text-[10px] ${filter === tab.code ? 'bg-brand-500 text-white font-black' : 'bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-600'}`}>
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* List Feed */}
      <div className="space-y-4">
        {filteredNotifs.length === 0 ? (
          <div className="p-16 text-center bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-4">
            <Bell className="text-slate-200 dark:text-slate-800 mx-auto" size={44} />
            <div>
              <h4 className="text-sm font-bold text-slate-950 dark:text-white">Caixa de entrada limpa!</h4>
              <p className="text-xs text-slate-400 mt-1">
                Não há notificações ativas nesta categoria de monitoramento para o período.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filteredNotifs.map((n) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={n.id}
                onClick={() => markNotificationAsRead(n.id)}
                className={`p-5 rounded-2xl border transition-all flex gap-5 items-start cursor-pointer hover:shadow-md relative overflow-hidden group ${
                  n.read 
                    ? 'bg-white dark:bg-dark-900/50 border-slate-200 dark:border-slate-850/80' 
                    : 'bg-white dark:bg-dark-900 border-brand-200 dark:border-brand-950/40 ring-1 ring-brand-100 dark:ring-brand-950/20'
                }`}
              >
                {/* Visual Unread Left Accent Gradient line */}
                {!n.read && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-500 to-blue-500"></div>
                )}

                {/* Left: Indicator box */}
                <div className="shrink-0 mt-0.5">
                  {getIcon(n.type)}
                </div>

                {/* Center text content */}
                <div className="flex-1 space-y-1.5">
                  <div className="flex justify-between items-center">
                    <h3 className={`text-sm font-black uppercase tracking-tight flex items-center gap-1.5 ${
                      n.read ? 'text-slate-800 dark:text-slate-300' : 'text-slate-950 dark:text-white'
                    }`}>
                      {n.title}
                      {!n.read && (
                        <span className="inline-block px-1.5 py-0.5 bg-brand-500 text-white rounded font-black text-[8px] uppercase tracking-wider animate-pulse">Novo</span>
                      )}
                    </h3>
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-tight">
                      {n.time}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-wide">
                    {n.message}
                  </p>

                  <div className="flex items-center gap-1.5 pt-1 text-[9px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    {getCategoryIconSymbol(n.category)}
                    <span>{n.category}</span>
                  </div>
                </div>

                {/* Right: Circle dot if unread */}
                {!n.read && (
                  <div className="shrink-0 self-center">
                    <div className="w-2 h-2 rounded-full bg-brand-500 ring-4 ring-brand-100 dark:ring-none"></div>
                  </div>
                )}

              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Load history disclaimer footer */}
      <div className="p-4 bg-slate-100 dark:bg-dark-950 rounded-2xl border border-slate-200/50 dark:border-slate-800 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest max-w-sm mx-auto">
        <span>Histórico de arquivo compactado (Limpo)</span>
      </div>

    </div>
  );
}
