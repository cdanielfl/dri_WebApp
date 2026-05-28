import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  HelpCircle, 
  MessageSquare, 
  ChevronDown, 
  ChevronUp, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  Search,
  BookOpen,
  ArrowRight,
  Shield,
  CornerDownRight
} from 'lucide-react';
import { Ticket } from '../types';

export default function Suporte() {
  const { tickets, addTicket, sendChatMessage, loading } = useApp();
  
  // Selection logic
  const [activeTicketId, setActiveTicketId] = useState<string>(tickets[0]?.id || '');
  
  // Form values
  const [newSubject, setNewSubject] = useState('');
  const [newMsgText, setNewMsgText] = useState('');
  const [chatInput, setChatInput] = useState('');

  // Search inside FAQ
  const [faqSearch, setFaqSearch] = useState('');

  // Active FAQ accordion index
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Qual o IRA (coeficiente) de corte para as bolsas?',
      a: 'Para programas com auxílio financeiro pleno (como Munique e Sorbonne), recomenda-se IRA superior a 8.0. Candidaturas com IRA abaixo desse índice podem ser deferidas apenas se houver vagas ociosas.'
    },
    {
      q: 'O que acontece se eu não possuir passaporte no ato de inscrição?',
      a: 'Você pode concluir sua inscrição anexando o comprovante de agendamento de emissão da Polícia Federal na vaga do passaporte. O documento oficial deve ser carregado obrigatoriamente até a fase de entrevista.'
    },
    {
      q: 'Posso candidatar-me a mais de uma universidade simultaneamente?',
      a: 'Sim, o formulário de candidatura aceita uma escolha principal por ciclo. No entanto, na entrevista técnica você poderá manifestar interesse em destinos de contingência caso sua média seja elegível.'
    },
    {
      q: 'Como é calculado o reembolso das passagens aéreas?',
      a: 'Para os convênios de Munique e Stanford, o DRI não reembolsa: a passagem de ida e volta é comprada e emitida de forma direta pelo setor de fomento internacional, sem custo antecipado para o estudante.'
    }
  ];

  const filteredFaqs = faqs.filter(f => 
    f.q.toLowerCase().includes(faqSearch.toLowerCase()) || 
    f.a.toLowerCase().includes(faqSearch.toLowerCase())
  );

  const selectedTicket = tickets.find(t => t.id === activeTicketId) || tickets[0];

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject || !newMsgText) return;
    
    addTicket(newSubject, newMsgText);
    
    // reset form fields
    setNewSubject('');
    setNewMsgText('');
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput || !selectedTicket) return;

    sendChatMessage(selectedTicket.id, chatInput);
    setChatInput('');
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12 select-none">
      
      {/* Page Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
          Canais de Suporte
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Tire dúvidas frequentes com nossa base e converse por chat em tempo real com analistas DRI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Ticket openers and self-help FAQs (7 rows/cols) */}
        <section className="lg:col-span-7 space-y-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* FAQ Accordion container */}
            <div className="p-5 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-850">
                <HelpCircle className="text-brand-500" size={18} />
                <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Perguntas Frequentes</h3>
              </div>

              {/* Dynamic Search */}
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  value={faqSearch}
                  onChange={(e) => setFaqSearch(e.target.value)}
                  placeholder="Pesquisar na base..." 
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 rounded-lg text-[10px] outline-none"
                />
              </div>

              <div className="space-y-2 mt-2 max-h-[200px] overflow-y-auto pr-1">
                {filteredFaqs.map((faq, i) => (
                  <div key={i} className="border border-slate-100 dark:border-slate-850 rounded-xl overflow-hidden text-xs">
                    <button 
                      onClick={() => setOpenFaqIdx(openFaqIdx === i ? null : i)}
                      className="w-full p-2.5 bg-slate-50/50 dark:bg-dark-950/20 hover:bg-slate-50 text-left font-bold text-slate-800 dark:text-slate-350 flex justify-between items-center transition-all cursor-pointer text-[10px]"
                    >
                      <span className="truncate pr-2">{faq.q}</span>
                      <span className="text-slate-400 shrink-0">
                        {openFaqIdx === i ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                      </span>
                    </button>
                    {openFaqIdx === i && (
                      <div className="p-3 bg-white dark:bg-dark-900 border-t border-slate-100 dark:border-slate-850 text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-wide">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Ticket Creator panel */}
            <div className="p-5 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-850">
                <MessageSquare className="text-brand-500" size={18} />
                <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Novo Chamado</h3>
              </div>

              <form onSubmit={handleCreateTicket} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase text-slate-400 block tracking-wider">Assunto resumido</label>
                  <input 
                    type="text" 
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    required
                    className="w-full p-2 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-[10px] uppercase font-bold text-slate-800 dark:text-slate-200 rounded-lg outline-none focus:border-brand-500 focus:bg-white" 
                    placeholder="Ex: Divergência de IRA" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase text-slate-400 block tracking-wider">Mensagem detalhada</label>
                  <textarea 
                    value={newMsgText}
                    onChange={(e) => setNewMsgText(e.target.value)}
                    required
                    rows={2.5}
                    className="w-full p-2.5 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-[10px] text-slate-700 dark:text-slate-300 rounded-lg outline-none focus:border-brand-500 focus:bg-white" 
                    placeholder="Descreva seu requerimento..." 
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-2 bg-brand-600 hover:bg-brand-700 text-white text-[10px] font-extrabold uppercase tracking-widest rounded-lg transition-all shadow-sm active:scale-98 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Plus size={11} /> Abrir Requerimento DRI
                </button>
              </form>
            </div>

          </div>

          {/* Quick Repositories of Handbooks and manuals */}
          <div className="p-6 bg-slate-50 dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex gap-4 items-start text-center sm:text-left flex-col sm:flex-row">
              <div className="p-3 bg-brand-100 rounded-xl text-brand-700 shrink-0 mx-auto">
                <BookOpen size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-black uppercase text-slate-900 dark:text-white tracking-wider">Repositório de Manuais DRI</h4>
                <p className="text-[10px] text-slate-400 uppercase leading-relaxed tracking-wider">
                  Baixe apostilas de equivalências, regimentos internos de bolsas e formulários de plano de estudos padrão.
                </p>
              </div>
            </div>

            <button className="px-5 py-2.5 bg-white dark:bg-dark-950 hover:bg-slate-50 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-extrabold uppercase tracking-wider rounded-xl transition-all shadow-sm shrink-0 cursor-pointer flex items-center gap-1.5">
              Acessar Repositório <ArrowRight size={12} />
            </button>
          </div>

        </section>

        {/* RIGHT COLUMN: Interactive live chat terminal (5 rows/cols) */}
        <section className="lg:col-span-5">
          <div className="bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-lg h-[460px] flex flex-col justify-between">
            
            {/* Header chat block */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between shadow-md shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider leading-none">Canal de Chat DRI</h3>
                  {selectedTicket ? (
                    <span className="text-[9px] text-slate-400 block mt-1 uppercase font-bold truncate max-w-[170px]">{selectedTicket.subject}</span>
                  ) : (
                    <span className="text-[9px] text-slate-400 block mt-1 uppercase">Suporte Acadêmico Online</span>
                  )}
                </div>
              </div>

              {selectedTicket && (
                <span className={`px-2 py-0.5 text-[8px] font-extrabold uppercase rounded ${
                  selectedTicket.status === 'open' ? 'bg-green-950/40 text-green-400 border border-green-500/35' : 'bg-slate-800 text-slate-400'
                }`}>
                  {selectedTicket.status === 'open' ? 'Aberto' : 'Resolvido'}
                </span>
              )}
            </div>

            {/* Body of Chat message list */}
            <div className="flex-1 p-4 space-y-3.5 overflow-y-auto bg-slate-50/50 dark:bg-dark-950/20">
              
              {/* Ticket selector dropdown list for switching active chat threads */}
              <div className="pb-3 border-b border-slate-100 dark:border-slate-850 flex items-center justify-between">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Discussões Ativas:</span>
                <select 
                  value={activeTicketId}
                  onChange={(e) => setActiveTicketId(e.target.value)}
                  className="p-1.5 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-[10px] font-bold rounded"
                >
                  {tickets.map(t => (
                    <option key={t.id} value={t.id}>#[{t.id.slice(-4)}] {t.subject}</option>
                  ))}
                </select>
              </div>

              {selectedTicket ? (
                selectedTicket.messages.map((m) => {
                  const isStudent = m.sender === 'student';
                  
                  return (
                    <div 
                      key={m.id}
                      className={`flex flex-col max-w-[85%] gap-1 ${isStudent ? 'ml-auto items-end animate-slide-up' : 'items-start'}`}
                    >
                      {/* Name tags */}
                      <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">
                        {isStudent ? 'Você' : 'Analista DRI'}
                      </span>
                      
                      {/* Text boxes */}
                      <div className={`p-3 rounded-xl border text-[10.5px] leading-relaxed uppercase tracking-tight ${
                        isStudent 
                          ? 'bg-brand-600 border-brand-500 text-white rounded-tr-none shadow-sm' 
                          : 'bg-white dark:bg-dark-900 border-slate-200 dark:border-slate-850 text-slate-800 dark:text-slate-300 rounded-tl-none shadow-sm'
                      }`}>
                        {m.text}
                      </div>

                      {/* Time indicators */}
                      <span className="text-[8px] text-slate-350 dark:text-slate-600 font-mono italic">
                        {m.time}
                      </span>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 text-slate-400 space-y-2">
                  <HelpCircle size={24} className="mx-auto text-slate-300" />
                  <p className="text-[10px] font-bold">Nenhum chamado ativo selecionado</p>
                </div>
              )}

            </div>

            {/* Input keyboard tool area */}
            <form onSubmit={handleSendChat} className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-dark-900 flex gap-2.5 shrink-0">
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={!selectedTicket || selectedTicket.status === 'closed'}
                placeholder={selectedTicket?.status === 'closed' ? "ESTE CHAMADO FOI ENCERRADO." : "Digite sua dúvida ou mensagem de ajuste..."}
                className="flex-1 px-3 py-2 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-[10.5px] outline-none rounded-xl focus:border-brand-500 focus:bg-white text-slate-800 dark:text-slate-200"
              />
              <button 
                type="submit"
                disabled={!chatInput || selectedTicket?.status === 'closed'}
                className="p-2.5 bg-slate-900 hover:bg-slate-950 text-white dark:bg-dark-950 hover:dark:bg-black rounded-xl transition-colors shrink-0 disabled:opacity-40 select-none cursor-pointer"
              >
                <Send size={13} />
              </button>
            </form>

          </div>
        </section>

      </div>

    </div>
  );
}
