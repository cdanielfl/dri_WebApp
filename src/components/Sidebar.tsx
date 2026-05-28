import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Home, 
  FileText, 
  Upload, 
  Globe, 
  Bell, 
  LifeBuoy, 
  LogOut, 
  ClipboardList, 
  Settings, 
  Compass, 
  ExternalLink,
  Info
} from 'lucide-react';

export function Sidebar() {
  const location = useLocation();
  const { notifications, documentos, profile, logout } = useApp();

  // Dynamic badges calculations
  const unreadNotifsCount = notifications.filter(n => !n.read).length;
  const actionRequiredDocs = documentos.filter(d => d.status === 'rejected' || d.status === 'pending').length;

  const menuItems = [
    { 
      name: 'Início', 
      path: '/dashboard', 
      icon: Home 
    },
    { 
      name: 'Minha inscrição', 
      path: '/inscricao', 
      icon: FileText 
    },
    { 
      name: 'Acompanhamento', 
      path: '/acompanhamento', 
      icon: ClipboardList 
    },
    { 
      name: 'Documentos', 
      path: '/documentos', 
      icon: Upload,
      badge: actionRequiredDocs > 0 ? `${actionRequiredDocs}!` : undefined,
      badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
    },
    { 
      name: 'Editais', 
      path: '/editais', 
      icon: Globe 
    },
    { 
      name: 'Notificações', 
      path: '/notificacoes', 
      icon: Bell,
      badge: unreadNotifsCount > 0 ? `${unreadNotifsCount}` : undefined,
      badgeColor: 'bg-brand-500 text-white rounded-full'
    },
    { 
      name: 'Suporte', 
      path: '/suporte', 
      icon: LifeBuoy 
    },
    { 
      name: 'Configurações', 
      path: '/configuracoes', 
      icon: Settings 
    }
  ];

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-white dark:bg-dark-950 text-slate-800 dark:text-slate-200 shrink-0 select-none">
      
      {/* Top micro brand block */}
      <div className="p-5 border-b border-slate-100 dark:border-slate-900 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-brand-500 flex items-center justify-center text-white shadow-sm">
          <Compass size={18} className="text-white" />
        </div>
        <div>
          <span className="block text-sm font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            DRI Exchange
          </span>
          <span className="text-[9px] text-brand-600 dark:text-brand-400 font-bold uppercase tracking-widest block mt-0.5">
            Série Acadêmica
          </span>
        </div>
      </div>

      {/* Main navigation index */}
      <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const IconComponent = item.icon;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                isActive 
                  ? 'bg-brand-600 text-white shadow-sm shadow-brand-100 dark:shadow-none' 
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-dark-900 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <IconComponent 
                  size={16} 
                  className={`transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-700'
                  }`} 
                />
                <span>{item.name}</span>
              </div>

              {item.badge && (
                <span className={`px-1.5 py-0.5 text-[9px] font-extrabold rounded ${item.badgeColor || 'bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300'}`}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Left Bottom Student Box */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-900 space-y-3 bg-slate-50/50 dark:bg-dark-900/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-brand-500 to-blue-400 flex items-center justify-center text-white font-extrabold text-xs shadow-inner">
            {profile.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <span className="block text-xs font-bold text-slate-900 dark:text-white truncate leading-tight">
              {profile.name}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 truncate block mt-0.5 uppercase tracking-wider font-semibold">
              {profile.course}
            </span>
          </div>
        </div>

        <button 
          onClick={logout}
          className="w-full py-2 bg-white dark:bg-dark-900 hover:bg-slate-50 dark:hover:bg-dark-950 border border-slate-200 dark:border-slate-800 text-[10px] text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-98"
        >
          <LogOut size={12} className="text-red-500" />
          Desconectar
        </button>
      </div>

    </aside>
  );
}
