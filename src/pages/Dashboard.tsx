import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  GraduationCap, 
  Globe, 
  FileText, 
  Compass, 
  Calendar, 
  UserCheck, 
  FileCheck,
  TrendingUp,
  ExternalLink
} from 'lucide-react';

export default function Dashboard() {
  const { profile, editais, documentos, notifications, inscricao } = useApp();
  const navigate = useNavigate();

  // Dynamic calculations from state
  const totalNotifs = notifications.length;
  const unreadNotifs = notifications.filter(n => !n.read).length;
  const docsApproved = documentos.filter(d => d.status === 'approved').length;
  const docsRejected = documentos.filter(d => d.status === 'rejected');
  const totalDocs = documentos.length;

  const steps = [
    { id: 1, label: 'Inscrição Submetida', date: '10/05/2026', done: true },
    { id: 2, label: 'Validação de Documentos', date: 'Em progresso', done: true, active: true },
    { id: 3, label: 'Análise Acadêmica / Parecer', date: 'Agosto/2026', done: false },
    { id: 4, label: 'Resultado do Edital', date: 'Setembro/2026', done: false }
  ];

  // SVG Chart data points
  // 2021: 45, 2022: 78, 2023: 112, 2024: 154, 2025: 198, 2026: 245
  const chartPoints = [
    { year: '2021', value: 45, x: 40, y: 150 },
    { year: '2022', value: 78, x: 120, y: 125 },
    { year: '2023', value: 112, x: 200, y: 98 },
    { year: '2024', value: 154, x: 280, y: 68 },
    { year: '2025', value: 198, x: 360, y: 38 },
    { year: '2026', value: 245, x: 440, y: 10 }
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      
      {/* 1. TOP STATS BAR SKELETON */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* IRA Score card */}
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-4 group"
        >
          <div className="p-3 bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 rounded-xl group-hover:scale-105 transition-transform duration-200">
            <GraduationCap size={20} />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none">Índice Acadêmico (IRA)</span>
            <span className="text-xl font-extrabold text-slate-900 dark:text-white mt-1.5 block">{profile.ira?.toFixed(2)} / 10.0</span>
            <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1 block">Supera 92% da média geral</span>
          </div>
        </motion.div>

        {/* Global Opportunities card */}
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="p-5 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-4 group"
        >
          <div className="p-3 bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 rounded-xl group-hover:scale-105 transition-transform duration-200">
            <Globe size={20} />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none">Editais & Vagas DRI</span>
            <span className="text-xl font-extrabold text-slate-900 dark:text-white mt-1.5 block">120+ Vagas Ativas</span>
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mt-1 block">Em 34 países conveniados</span>
          </div>
        </motion.div>

        {/* Checked documents status */}
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-5 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-4 group"
        >
          <div className={`p-3 rounded-xl transition-transform duration-200 ${docsRejected.length > 0 ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400' : 'bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400'}`}>
            <FileCheck size={20} />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none">Pasta de Documentos</span>
            <span className="text-xl font-extrabold text-slate-900 dark:text-white mt-1.5 block">{docsApproved} / {totalDocs} Homologados</span>
            {docsRejected.length > 0 ? (
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 mt-1 block flex items-center gap-1">
                <AlertTriangle size={10} className="animate-pulse" /> Requer Correção Crítica!
              </span>
            ) : (
              <span className="text-[10px] font-semibold text-slate-500 mt-1 block">Sincronizado com guichê DRI</span>
            )}
          </div>
        </motion.div>

        {/* Global Days to limit exchange calendar */}
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-5 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-4 group"
        >
          <div className="p-3 bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 rounded-xl group-hover:scale-105 transition-transform duration-200">
            <Calendar size={20} />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none">Fechamento do Calendário</span>
            <span className="text-xl font-extrabold text-slate-900 dark:text-white mt-1.5 block">48 Dias Restantes</span>
            <span className="text-[10px] font-semibold text-brand-600 dark:text-brand-400 mt-1 block">Ciclo Escolar de Bolsas 2026.2</span>
          </div>
        </motion.div>

      </div>

      {/* 2. DYNAMIC CRITICAL ALERT AREA IF MOTIVATION REJECTED */}
      {docsRejected.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-5 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/10 border border-amber-200 dark:border-amber-900/60 rounded-2xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 bg-amber-500 text-white rounded-xl shadow-md">
              <AlertTriangle size={18} className="animate-bounce" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-900 dark:text-amber-200 uppercase tracking-wide">Pendência Crítica na Validação de Documentos</h4>
              <p className="text-xs text-amber-700 dark:text-amber-400 mt-1 leading-relaxed max-w-2xl">
                Sua <strong>{docsRejected[0].title}</strong> foi recusada pelo analista de intercâmbio com o motivo: 
                <span className="text-amber-900 dark:text-amber-300 font-bold block mt-1 italic">"{docsRejected[0].reason}"</span>
              </p>
            </div>
          </div>
          <Link 
            to="/documentos" 
            className="px-4.5 py-2.5 bg-amber-600 hover:bg-amber-700 dark:bg-amber-900 dark:hover:bg-amber-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm shrink-0 flex items-center gap-1.5 cursor-pointer"
          >
            Corrigir e Reenviar <ArrowRight size={14} />
          </Link>
        </motion.div>
      )}

      {/* 3. CENTER DASHBOARD LAYOUT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Area (8 Columns): Timeline tracker and Graph */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* STEPPER: Candidacy visual roadmap flowchart */}
          <div className="p-6 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                Fluxo de Candidatura Ativo: 2026.2
              </h3>
              <span className="px-2.5 py-1 bg-brand-50 dark:bg-brand-950/40 border border-brand-100 dark:border-brand-900/60 text-[10px] font-extrabold uppercase tracking-wide text-brand-600 dark:text-brand-400 rounded-lg">
                Fase 2 de 4: Verificação de Pasta
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 relative pt-2">
              {/* Simulated Connective Line */}
              <div className="absolute top-[21px] left-[10%] right-[10%] h-[2px] bg-slate-100 dark:bg-slate-800 -z-1"></div>
              <div className="absolute top-[21px] left-[10%] w-[33%] h-[2px] bg-brand-500 -z-1 transition-all"></div>

              {steps.map((st) => (
                <div key={st.id} className="flex flex-col items-center text-center relative">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-xs border transition-all ${
                    st.active 
                      ? 'bg-brand-600 border-brand-600 text-white ring-4 ring-brand-100 dark:ring-brand-950/50' 
                      : st.done 
                        ? 'bg-brand-50 dark:bg-brand-950 border-brand-400 text-brand-600' 
                        : 'bg-white dark:bg-dark-950 border-slate-200 dark:border-slate-800 text-slate-400'
                  }`}>
                    {st.done && !st.active ? <CheckCircle2 size={13} className="text-brand-600" /> : st.id}
                  </div>
                  <span className="block text-[10px] font-bold text-slate-800 dark:text-slate-200 uppercase tracking-tight mt-2 leading-none">{st.label}</span>
                  <span className="hidden sm:block text-[9px] text-slate-400 mt-1 font-mono font-bold uppercase">{st.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* DYNAMIC GRAPHS: Custom styled interactive line chart SVG */}
          <div className="p-6 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <TrendingUp className="text-brand-500" size={16} /> Volume de Intercâmbios DRI
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500">Fluxo histórico de alunos da universidade enviados ao exterior</p>
              </div>
              <div className="flex gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-brand-500"></span> Alunos/Ano</span>
              </div>
            </div>

            {/* SVG Visual Graph */}
            <div className="relative pt-2">
              <svg viewBox="0 0 480 180" className="w-full h-[180px] overflow-visible">
                <defs>
                  {/* Linear gradient for filling under the spline graph */}
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0f62fe" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#0f62fe" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Horizontal reference lines */}
                <line x1="20" y1="150" x2="460" y2="150" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-slate-800" />
                <line x1="20" y1="98" x2="460" y2="98" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-slate-800" strokeDasharray="4 4" />
                <line x1="20" y1="38" x2="460" y2="38" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-slate-800" />

                {/* Filled gradient area */}
                <path 
                  d="M 40 150 L 40 150 L 120 125 L 200 98 L 280 68 L 360 38 L 440 10 L 440 150 Z" 
                  fill="url(#chartGrad)" 
                />

                {/* Spline Blue Line Vector */}
                <path 
                  d="M 40 150 L 120 125 L 200 98 L 280 68 L 360 38 L 440 10" 
                  fill="none" 
                  stroke="#0f62fe" 
                  strokeWidth="3.5" 
                  strokeLinecap="round"
                />

                {/* Data point glowing rings and interactive dots */}
                {chartPoints.map((pt, index) => (
                  <g key={index} className="group cursor-pointer">
                    <circle cx={pt.x} cy={pt.y} r="5" fill="#0f62fe" stroke="#ffffff" strokeWidth="2" className="dark:stroke-dark-900 duration-200 hover:scale-125" />
                    <text x={pt.x} y={pt.y - 12} textAnchor="middle" className="text-[10px] font-mono font-bold fill-brand-600 dark:fill-brand-400 opacity-80">
                      {pt.value}
                    </text>
                  </g>
                ))}

                {/* Y Axis Reference Labels */}
                <text x="14" y="153" textAnchor="end" className="text-[8px] font-bold text-slate-300 font-mono">0</text>
                <text x="14" y="101" textAnchor="end" className="text-[8px] font-bold text-slate-300 font-mono">100</text>
                <text x="14" y="41" textAnchor="end" className="text-[8px] font-bold text-slate-300 font-mono">200</text>

                {/* X Axis Reference Labels */}
                {chartPoints.map((pt, index) => (
                  <text key={index} x={pt.x} y="170" textAnchor="middle" className="text-[10px] font-extrabold text-slate-400 font-mono">
                    {pt.year}
                  </text>
                ))}
              </svg>
            </div>
          </div>

        </div>

        {/* Right Area (4 Columns): Deadlines and spotlight university cards */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Card: Pending / Action required tasks checklists */}
          <div className="p-6 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-5">
            <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider pb-3 border-b border-slate-100 dark:border-slate-800">
              Próximas Metas e Prazos
            </h3>

            <div className="space-y-4">
              {[
                { date: '15 Jul', title: 'Submissão Básica', status: 'done', desc: 'Preencher dados pessoais' },
                { date: '21 Jul', title: 'Upload Carta Assinada', status: 'alert', desc: 'Carta recusada pelo DRI' },
                { date: '05 Ago', title: 'Testes de Proficiência', status: 'pending', desc: 'Anexar PDF provisório ou IELTS' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-3 text-xs items-start">
                  <div className="text-right shrink-0">
                    <span className="block font-black text-slate-950 dark:text-white font-mono leading-none">{item.date.split(' ')[0]}</span>
                    <span className="text-[10px] font-bold text-slate-400 font-mono uppercase block mt-1">{item.date.split(' ')[1]}</span>
                  </div>
                  <div className="w-px h-8 bg-slate-100 dark:bg-slate-800 self-stretch shrink-0 mt-0.5"></div>
                  <div className="flex-1">
                    <h5 className="font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                      {item.title}
                      {item.status === 'done' && <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>}
                      {item.status === 'alert' && <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>}
                    </h5>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase mt-0.5 font-semibold tracking-wide leading-tight">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link 
              to="/documentos" 
              className="mt-6 w-full py-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-dark-950 dark:hover:bg-dark-900 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider text-[10px] rounded-xl flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-800 transition-all cursor-pointer shadow-sm"
            >
              Exibir todas as pendências <ArrowRight size={12} />
            </Link>
          </div>

          {/* Carousel spotlight of peak university destinations */}
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white relative overflow-hidden group">
            {/* Gradient accent overlay inside */}
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-brand-500 rounded-full mix-blend-screen filter blur-[50px] opacity-[0.2] pointer-events-none"></div>

            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Edital Recomendado</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-400">10 Vagas Livres</span>
            </div>

            <div className="space-y-4">
              <div className="flex gap-3">
                <span className="text-2xl mt-0.5">🇩🇪</span>
                <div>
                  <h4 className="font-extrabold text-white text-sm group-hover:text-brand-400 transition-colors">Technical University of Munich</h4>
                  <p className="text-[11px] text-slate-400 uppercase font-semibold mt-0.5">Munique, Alemanha • Bolsas de € 850</p>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-wider">
                Excepcional fluxo de cooperação curricular de software com a Alemanha. Isenção integral de propinas estrangeiras.
              </p>

              <div className="pt-3 flex gap-3">
                <Link 
                  to="/editais" 
                  className="flex-1 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-[10px] font-extrabold uppercase tracking-wide flex items-center justify-center gap-1 shadow-md shadow-brand-100 dark:shadow-none transition-transform cursor-pointer"
                >
                  Ver Edital <ArrowRight size={10} />
                </Link>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
