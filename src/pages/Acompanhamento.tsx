import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  MessageSquare, 
  ArrowRight, 
  User, 
  Calendar, 
  Compass, 
  History,
  Info
} from 'lucide-react';

export default function Acompanhamento() {
  const { documentos, profile, editais, inscricao } = useApp();
  const navigate = useNavigate();

  // Calculate actual approved percentage from context
  const totalDocs = documentos.length;
  const approvedDocs = documentos.filter(d => d.status === 'approved').length;
  const progressPercent = Math.round((approvedDocs / totalDocs) * 100);

  const selectedUniv = editais.find(e => e.id === inscricao.destinationData.universityId) || editais[0];

  const stages = [
    { 
      id: 1, 
      name: 'Inscrição Enviada', 
      status: 'completed', 
      date: '10/05/2026', 
      desc: 'Formulário de candidatura e dados identificados devidamente integrados no sistema DRI.' 
    },
    { 
      id: 2, 
      name: 'Validação da Pasta de Documentos', 
      status: 'current', 
      date: 'Em Progresso', 
      desc: `Checagem oficial das certidões anexadas. Você possui ${approvedDocs} de ${totalDocs} certidões aprovadas.` 
    },
    { 
      id: 3, 
      name: 'Entrevista Individual DRI/Coordenação', 
      status: 'upcoming', 
      date: 'Agendada - 05 a 08/08/2026', 
      desc: 'Banca técnica em língua estrangeira para aferição de fluência e projeto de disciplinas.' 
    },
    { 
      id: 4, 
      name: 'Resultado Homologado e Visto', 
      status: 'upcoming', 
      date: 'Previsão - 20/08/2026', 
      desc: 'Divulgação da lista oficial das cartas de aceitação internacional e início do rito consular.' 
    }
  ];

  // Dynamic comments matching current state
  const avaliacoesLog = [
    {
      id: 1,
      analyst: 'Dra. Cláudia Borges Pinto',
      role: 'Coordenadora de Mobilidade Europeia • DRI',
      date: '14/05/2026 - 15:42',
      text: `Sua Carta de Motivação para Munique está sem a assinatura regulamentar do GOV.BR ou assinatura digital válida. Por favor, faça a correção e reenvie na aba "Documentos" do portal para liberarmos a homologação.`,
      type: 'warning'
    },
    {
      id: 2,
      analyst: 'Prof. Dr. Ricardo Fonseca',
      role: 'Presidente da Comissão de Seleção DRI',
      date: '11/05/2026 - 09:12',
      text: `Estudante com bom nível acadêmico. IRA de ${profile.ira?.toFixed(2)} compatível com o patamar premium da Technical University of Munich. Pasta pré-avaliada com parecer inicial favorável.`,
      type: 'success'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 select-none">
      
      {/* Header section */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
          Acompanhamento
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Monitore o andamento do seu processo de intercâmbio com as notas da comissão avaliadora.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Dynamic Pipeline checklist (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Main vertical progression container */}
          <div className="p-6 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-8 relative overflow-hidden">
            
            {/* Structural side graphic timeline track line */}
            <div className="absolute left-[33px] top-10 bottom-10 w-0.5 bg-slate-100 dark:bg-slate-800 -z-0"></div>

            <div className="space-y-8 z-10 relative">
              {stages.map((st, idx) => {
                const isCompleted = st.status === 'completed';
                const isCurrent = st.status === 'current';
                
                return (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    key={st.id} 
                    className="flex gap-6 items-start"
                  >
                    
                    {/* Visual state markers */}
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center border shrink-0 text-xs font-bold transition-all ${
                      isCompleted 
                        ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-300 text-emerald-600' 
                        : isCurrent 
                          ? 'bg-brand-600 border-brand-600 text-white ring-4 ring-brand-100 dark:ring-brand-950/40 shadow-sm' 
                          : 'bg-white dark:bg-dark-950 border-slate-200 dark:border-slate-800 text-slate-300'
                    }`}>
                      {isCompleted ? <CheckCircle2 size={16} /> : <span>0{st.id}</span>}
                    </div>

                    {/* Step details contents */}
                    <div className="flex-1 space-y-1.5">
                      <div className="flex justify-between items-start">
                        <h4 className={`font-extrabold text-sm uppercase tracking-tight ${
                          isCompleted ? 'text-slate-900 dark:text-white' : isCurrent ? 'text-brand-600 dark:text-brand-400 font-extrabold' : 'text-slate-400 dark:text-slate-600'
                        }`}>
                          {st.name}
                        </h4>
                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 font-mono uppercase">
                          {st.date}
                        </span>
                      </div>
                      
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-wide">
                        {st.desc}
                      </p>

                      {/* Display progress indicator inside the active stage */}
                      {isCurrent && (
                        <div className="mt-4 p-4.5 bg-slate-50 dark:bg-dark-950 border border-slate-100 dark:border-slate-850 rounded-xl space-y-3.5">
                          <div className="flex justify-between text-[10px] font-black uppercase text-slate-700 dark:text-slate-300 tracking-wider">
                            <span>Homologação Escolar</span>
                            <span>{progressPercent}% validado</span>
                          </div>
                          
                          <div className="w-full h-2 bg-slate-200 dark:bg-dark-850 rounded-full overflow-hidden">
                            <div className="h-full bg-brand-600 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
                          </div>

                          <div className="flex items-center gap-1.5 text-[10px] text-slate-400 uppercase tracking-widest font-semibold pt-1 leading-none">
                            <Info size={11} className="text-brand-500" />
                            <span>Aprovados {approvedDocs} de {totalDocs} documentos obrigatórios na sua pasta.</span>
                          </div>
                        </div>
                      )}

                    </div>

                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Evaluation reviews log timeline & help card (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Timeline of Coordinator comments */}
          <div className="p-5 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-4">
            <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <History size={14} className="text-brand-500" /> Notas de Avaliação DRI
            </h3>

            <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-850">
              {avaliacoesLog.map((log) => (
                <div key={log.id} className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-850/80 bg-slate-50/50 dark:bg-dark-950/10 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-brand-100 text-brand-700 font-bold flex items-center justify-center text-[10px] uppercase">
                      {log.analyst.slice(5, 7).toUpperCase()}
                    </div>
                    <div>
                      <span className="block text-[11px] font-black text-slate-900 dark:text-white leading-none">{log.analyst}</span>
                      <span className="text-[9px] text-slate-400 block mt-0.5 font-medium leading-none">{log.role}</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-tight">
                    {log.text}
                  </p>

                  <span className="block text-[9px] font-mono font-bold text-slate-400 text-right">
                    {log.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Help assistance CTA card */}
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
            <div className="flex items-center gap-2.5">
              <MessageSquare className="text-brand-400" size={18} />
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-300">Dúvidas com as datas?</span>
            </div>
            
            <p className="text-[10px] text-slate-450 uppercase leading-relaxed font-bold tracking-wider">
              Abra um ticket ou converse por chat diretamente com a equipe técnica da DRI de segunda a sexta para dirimir dúvidas acadêmicas.
            </p>

            <Link 
              to="/suporte" 
              className="w-full py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-[10px] font-extrabold uppercase tracking-wide flex items-center justify-center gap-1.5 shadow-md shadow-brand-100 transition-all cursor-pointer"
            >
              Falar com o Suporte <ArrowRight size={11} />
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
