import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  GraduationCap, 
  Calendar, 
  Filter, 
  Sparkles, 
  DollarSign, 
  ArrowRight, 
  X, 
  BookOpen, 
  Award, 
  Clock, 
  Check, 
  AlertCircle 
} from 'lucide-react';
import { Edital } from '../types';

export default function Editais() {
  const { editais, updateInscricao } = useApp();
  const navigate = useNavigate();

  // Search & Filter state
  const [search, setSearch] = useState('');
  const [selectedContinent, setSelectedContinent] = useState<string | null>(null);
  const [onlyScholarships, setOnlyScholarships] = useState(false);
  
  // Selected edital for detail modal
  const [activeEdital, setActiveEdital] = useState<Edital | null>(null);

  // Filtered array
  const filteredEditais = useMemo(() => {
    return editais.filter(item => {
      const matchesSearch = 
        item.university.toLowerCase().includes(search.toLowerCase()) ||
        item.country.toLowerCase().includes(search.toLowerCase()) ||
        item.desc.toLowerCase().includes(search.toLowerCase());

      const matchesContinent = selectedContinent ? item.continent === selectedContinent : true;
      const matchesScholarship = onlyScholarships ? item.bolsa === true : true;

      return matchesSearch && matchesContinent && matchesScholarship;
    });
  }, [editais, search, selectedContinent, onlyScholarships]);

  // Click handler to immediately trigger apply
  const handleApply = (edital: Edital) => {
    updateInscricao({
      destinationData: {
        universityId: edital.id,
        semesterInicio: '2026.2',
        modalidade: edital.bolsa ? 'Bolsa por Mérito Acadêmico' : 'Intercâmbio Regular (Isento de Taxas)'
      }
    });
    // Scroll to top and navigate
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate('/inscricao');
  };

  const continents = ['Europa', 'América do Norte', 'Ásia', 'Oceania'];

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12 select-none">
      
      {/* Page Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
          Editais de Mobilidade
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Encontre e candidate-se para intercâmbios e bolsas acadêmicas internacionais conveniadas.
        </p>
      </div>

      {/* Search & Shortcuts tool rail */}
      <div className="flex flex-col md:flex-row gap-4 items-center bg-white dark:bg-dark-900 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
        <div className="flex-1 w-full relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Qual universidade, país ou destino você procura hoje?" 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 focus:border-brand-500 focus:bg-white dark:focus:bg-dark-900 rounded-xl outline-none text-xs transition-all"
          />
        </div>

        {/* Live dynamic quick tags directly inside search bar */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto shrink-0 pb-1 md:pb-0">
          <button 
            onClick={() => setSelectedContinent(null)}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              selectedContinent === null 
                ? 'bg-brand-600 text-white shadow-sm' 
                : 'bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
            }`}
          >
            Todos
          </button>
          {continents.map(c => (
            <button 
              key={c}
              onClick={() => setSelectedContinent(c)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                selectedContinent === c 
                  ? 'bg-brand-600 text-white shadow-sm' 
                  : 'bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Main Layout containing Facet panel and list results */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Side: Advanced checkboxes */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="p-5 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-4">
            <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Filter size={14} className="text-brand-500" /> Filtros Avançados
            </h3>

            <div className="pt-2 space-y-4 border-t border-slate-100 dark:border-slate-850">
              <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest pb-1">Auxílio Financeiro</span>
              
              <label className="flex items-center gap-3 text-xs text-slate-700 dark:text-slate-300 font-bold uppercase tracking-tighter cursor-pointer group select-none">
                <input 
                  type="checkbox"
                  checked={onlyScholarships}
                  onChange={(e) => setOnlyScholarships(e.target.checked)}
                  className="rounded border-slate-300 dark:border-slate-800 text-brand-600 focus:ring-brand-500 h-4 w-4 transition-colors"
                />
                <span>Excluir vagas sem bolsa</span>
              </label>
            </div>

            <div className="bg-brand-50 dark:bg-brand-950/20 p-4 rounded-xl border border-brand-100 dark:border-brand-900/40 space-y-1.5 text-[10px]">
              <div className="flex items-center gap-1 font-bold text-brand-900 dark:text-brand-300">
                <Sparkles size={12} />
                <span>Compatibilidade de Vagas</span>
              </div>
              <p className="text-brand-700 dark:text-brand-400 leading-relaxed uppercase tracking-wider">
                Exibindo apenas destinos compatíveis com os eixos acadêmicos da sua matriz curricular de Engenharia de Software.
              </p>
            </div>
          </div>
        </aside>

        {/* Right Side: Grid of available options */}
        <section className="lg:col-span-3 space-y-6">
          {filteredEditais.length === 0 ? (
            <div className="p-16 text-center bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-4">
              <AlertCircle size={40} className="text-slate-300 mx-auto" />
              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">Nenhum programa correspondente encontrado</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto leading-relaxed">
                  Tente reajustar suas palavras-chave na barra de buscas ou desmarque os filtros de auxílio ﬁnanceiro.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredEditais.map((prog, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  key={prog.id} 
                  className="bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-lg transition-all flex flex-col justify-between overflow-hidden group hover:border-brand-300 dark:hover:border-brand-900"
                >
                  
                  {/* Photo representing the city with absolute details */}
                  <div className="h-44 w-full relative overflow-hidden bg-slate-900">
                    <img 
                      src={prog.imagem} 
                      alt={prog.university}
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Absolute continent and country labels */}
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <span className="px-2 py-1 bg-black/50 hover:bg-black/70 backdrop-blur-md text-[9px] font-extrabold text-white uppercase tracking-widest rounded-lg border border-white/10">
                        {prog.country}
                      </span>
                      {prog.bolsa && (
                        <span className="px-2 py-1 bg-emerald-600/90 backdrop-blur-md text-[9px] font-extrabold text-white uppercase tracking-widest rounded-lg border border-emerald-400/20 flex items-center gap-0.5">
                          <DollarSign size={10} /> Bolsa
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-3">
                      <span className="text-2xl drop-shadow">{prog.flag}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h4 className="font-extrabold text-base text-slate-900 dark:text-white leading-tight hover:text-brand-600 transition-colors">
                        {prog.university}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                        {prog.desc}
                      </p>
                    </div>

                    {/* Meta horizontal guide lines */}
                    <div className="py-3 border-y border-slate-100 dark:border-slate-800/80 flex justify-between text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                      <span className="flex items-center gap-1.5"><Calendar size={13} className="text-brand-500" /> {prog.deadline}</span>
                      <span className="flex items-center gap-1.5"><GraduationCap size={13} className="text-brand-500" /> {prog.vagas} Vagas</span>
                    </div>

                    {/* Quick Button operations linking directly */}
                    <div className="flex gap-2.5 pt-1.5">
                      <button 
                        onClick={() => setActiveEdital(prog)}
                        className="flex-1 py-2 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-700 dark:text-slate-300 font-extrabold uppercase text-[10px] tracking-wider rounded-xl transition-all cursor-pointer shadow-sm"
                      >
                        Ver Detalhes
                      </button>
                      <button 
                        onClick={() => handleApply(prog)}
                        className="flex-1 py-2 bg-brand-600 hover:bg-brand-700 text-white font-extrabold uppercase text-[10px] tracking-wider rounded-xl transition-all shadow-md shadow-brand-100 dark:shadow-none flex items-center justify-center gap-1 cursor-pointer"
                      >
                        Candidatar-se <ArrowRight size={11} />
                      </button>
                    </div>
                  </div>

                </motion.div>
              ))}
            </div>
          )}
        </section>

      </div>

      {/* 4. MODAL: FULL DETAILED VIEW POPUP SHEET */}
      <AnimatePresence>
        {activeEdital && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              
              {/* Header block within modal */}
              <div className="h-44 w-full relative overflow-hidden bg-slate-950">
                <img 
                  src={activeEdital.imagem} 
                  alt={activeEdital.university} 
                  className="w-full h-full object-cover opacity-70"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setActiveEdital(null)}
                  className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/95 text-white rounded-full border border-white/10 transition-colors cursor-pointer"
                >
                  <X size={15} />
                </button>
                
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="flex gap-2 items-center text-xs font-black uppercase text-brand-200">
                    <span>{activeEdital.flag}</span>
                    <span>{activeEdital.country} • {activeEdital.continent}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black mt-1 leading-tight text-white">
                    {activeEdital.university}
                  </h3>
                </div>
              </div>

              {/* Detailed specs */}
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Description */}
                <div className="space-y-2">
                  <span className="block text-[10px] font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest leading-none">Sobre o Destino</span>
                  <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed">
                    {activeEdital.desc}
                  </p>
                </div>

                {/* Technical grids */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-100 dark:border-slate-800/80 py-4 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <div className="space-y-1">
                    <span className="block text-[9px] text-slate-400 uppercase font-black tracking-wider">Auxílio Programado</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-extrabold flex items-center gap-0.5">
                      {activeEdital.bolsaValor ? activeEdital.bolsaValor : 'Intercâmbio Sem Bolsa'}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[9px] text-slate-400 uppercase font-black tracking-wider">Idioma Requerido</span>
                    <span className="font-extrabold text-slate-700 dark:text-slate-300 block">{activeEdital.idiomaExigido}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[9px] text-slate-400 uppercase font-black tracking-wider">Prazo DRI</span>
                    <span className="font-extrabold text-slate-700 dark:text-slate-300 block text-brand-600 dark:text-brand-400">{activeEdital.deadline}</span>
                  </div>
                </div>

                {/* Split lists: Requirements and benefits */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Requirements */}
                  <div className="space-y-3">
                    <h5 className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-1.5">
                      <BookOpen size={13} className="text-brand-500" /> Requisitos Básicos
                    </h5>
                    <ul className="space-y-2 text-[11px] text-slate-500 dark:text-slate-400">
                      {activeEdital.requisitos.map((req, i) => (
                        <li key={i} className="flex gap-2 items-start leading-relaxed uppercase tracking-wide">
                          <span className="text-red-500 shrink-0 mt-0.5">*</span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-3">
                    <h5 className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-1.5">
                      <Award size={13} className="text-emerald-600" /> Benefícios Previstos
                    </h5>
                    <ul className="space-y-2 text-[11px] text-slate-500 dark:text-slate-400">
                      {activeEdital.beneficios.map((ben, i) => (
                        <li key={i} className="flex gap-2 items-start leading-relaxed uppercase tracking-wide">
                          <Check size={11} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span>{ben}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Steps and timeline inside modal */}
                <div className="space-y-3 p-4 bg-slate-50 dark:bg-dark-950 rounded-xl border border-slate-100 dark:border-slate-800">
                  <h5 className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-1.5">
                    <Clock size={13} className="text-brand-500" /> Linha do Tempo do Edital
                  </h5>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-[10px] font-semibold">
                    {activeEdital.timeline?.map((tm, idx) => (
                      <div key={idx} className="space-y-1">
                        <span className="block text-slate-400 uppercase tracking-widest leading-none">{tm.title}</span>
                        <span className="text-slate-800 dark:text-slate-300 font-extrabold uppercase mt-1 block">{tm.date}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer modal operations */}
                <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button 
                    onClick={() => setActiveEdital(null)}
                    className="px-5 py-2.5 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 uppercase cursor-pointer"
                  >
                    Voltar
                  </button>
                  <button 
                    onClick={() => {
                      handleApply(activeEdital);
                      setActiveEdital(null);
                    }}
                    className="flex-1 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold uppercase tracking-wider shadow-md shadow-brand-100 dark:shadow-none flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Inscrever-se Neste Programa <ArrowRight size={13} />
                  </button>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
