import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Save, 
  User, 
  BookOpen, 
  MapPin, 
  FileText, 
  Check, 
  Clock, 
  Sparkles, 
  AlertTriangle,
  Send,
  ExternalLink
} from 'lucide-react';

export default function Inscricao() {
  const { profile, editais, inscricao, updateInscricao, submitCandidatura, loading } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState(inscricao.step);
  const [personalPhone, setPersonalPhone] = useState(inscricao.personalData.phone);
  const [personalCpf, setPersonalCpf] = useState(inscricao.personalData.cpf);
  
  const [selectedCourse, setSelectedCourse] = useState(inscricao.academicData.course);
  const [selectedSemester, setSelectedSemester] = useState(inscricao.academicData.semester);
  
  const [selectedUniv, setSelectedUniv] = useState(inscricao.destinationData.universityId);
  const [selectedSemInicio, setSelectedSemInicio] = useState(inscricao.destinationData.semesterInicio);
  const [selectedModalidade, setSelectedModalidade] = useState(inscricao.destinationData.modalidade);
  
  const [motivationText, setMotivationText] = useState(inscricao.motivation);
  const [draftAlert, setDraftAlert] = useState(false);

  // Active steps metadata
  const steps = [
    { id: 1, title: 'Identificação', subtitle: 'Informações Pessoais', icon: User },
    { id: 2, title: 'Acadêmico', subtitle: 'Curso e Idiomas', icon: BookOpen },
    { id: 3, title: 'Destino', subtitle: 'Instituição & Período', icon: MapPin },
    { id: 4, title: 'Motivação', subtitle: 'Carta de Apresentação', icon: FileText }
  ];

  // Save draft locally
  const handleSaveDraft = () => {
    updateInscricao({
      step,
      personalData: {
        fullName: profile.name,
        email: profile.email,
        phone: personalPhone,
        cpf: personalCpf
      },
      academicData: {
        course: selectedCourse,
        semester: Number(selectedSemester),
        ira: profile.ira,
        idiomas: profile.idiomas
      },
      destinationData: {
        universityId: selectedUniv,
        semesterInicio: selectedSemInicio,
        modalidade: selectedModalidade
      },
      motivation: motivationText
    });
    setDraftAlert(true);
    setTimeout(() => setDraftAlert(false), 3000);
  };

  const handleNextStep = () => {
    // Save current states to context
    handleSaveDraft();
    setStep(s => Math.min(4, s + 1));
  };

  const handlePrevStep = () => {
    setStep(s => Math.max(1, s - 1));
  };

  const handleSubmit = async () => {
    handleSaveDraft();
    await submitCandidatura();
  };

  // Find currently chosen university
  const chosenUnivDetails = editais.find(e => e.id === selectedUniv);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 select-none">
      
      {/* Stepper Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
          Formulário de Candidatura
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Preencha com exatidão as etapas obrigatórias do processo seletivo do DRI.
        </p>
      </div>

      {/* Stepper Horizontal Node Bar */}
      <div className="bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 rounded-2xl shadow-sm">
        <div className="flex items-center justify-between">
          {steps.map((st, i) => {
            const IconComponent = st.icon;
            const isCurrent = step === st.id;
            const isDone = step > st.id;

            return (
              <div key={st.id} className="flex-1 flex items-center">
                <div className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center border transition-all ${
                    isCurrent 
                      ? 'bg-brand-600 border-brand-600 text-white shadow-md shadow-brand-100 dark:shadow-none' 
                      : isDone 
                        ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-300 text-emerald-600' 
                        : 'bg-slate-50 dark:bg-dark-950 border-slate-200 dark:border-slate-800 text-slate-400'
                  }`}>
                    {isDone ? <Check size={14} className="text-emerald-600" /> : <IconComponent size={14} />}
                  </div>
                  <div className="hidden md:block text-left">
                    <span className={`block text-[10px] font-black uppercase tracking-wider leading-none ${isCurrent ? 'text-brand-600' : 'text-slate-400'}`}>
                      Passo 0{st.id}
                    </span>
                    <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase block mt-1">
                      {st.title}
                    </span>
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 mx-4 h-[2px] hidden sm:block ${step > st.id + 1 ? 'bg-emerald-300' : step > st.id ? 'bg-brand-500' : 'bg-slate-100 dark:bg-slate-800'}`}></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {draftAlert && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-800/40 rounded-xl text-xs font-semibold shadow-sm"
          >
            ✓ Rascunho sincronizado e salvo localmente de forma segura.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container Card of Forms */}
      <div className="bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        
        {inscricao.submitted ? (
          /* Finished State Success */
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-10 text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/40 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center shadow-inner">
              <Check size={32} />
            </div>
            
            <div className="max-w-md mx-auto space-y-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider">Candidatura Concluída com Sucesso!</h3>
              <p className="text-xs text-slate-500 leading-relaxed uppercase tracking-wider">
                Sua ficha de mobilidade já está protocolada no sistema DRI sob o código de rascunho <strong>#DRI-2026-{selectedUniv.toUpperCase().slice(0, 5)}</strong>. 
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-dark-950 rounded-xl border border-slate-100 dark:border-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-400 max-w-lg mx-auto space-y-2 uppercase leading-relaxed tracking-wider">
              <div className="text-slate-800 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800 pb-1.5 flex justify-between items-center">
                <span>Destino Registrado</span>
                <span>{chosenUnivDetails?.university || 'Munique'}</span>
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span>Modalidade</span>
                <span>{selectedModalidade}</span>
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span>Status DRI</span>
                <span className="text-blue-600">Aguardando Validação de Pasta</span>
              </div>
            </div>

            <div className="pt-4 flex gap-3 justify-center">
              <Link 
                to="/acompanhamento" 
                className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-extrabold uppercase text-[10px] tracking-wider rounded-xl transition-all shadow-md shadow-brand-150 cursor-pointer"
              >
                Acompanhar Candidatura
              </Link>
            </div>

          </motion.div>
        ) : (
          /* Stepper forms body */
          <div className="p-6 sm:p-8 space-y-8">
            
            {/* Step 1: Personal Data Form */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 dark:border-slate-850 pb-3">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">1. Dados Pessoais do Candidato</h3>
                  <p className="text-xs text-slate-400">Verifique suas credenciais de identificação civil registradas na base acadêmica.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Nome Completo</label>
                    <div className="p-2.5 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-slate-500 rounded-lg text-xs font-bold uppercase tracking-wide">
                      {profile.name}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">E-mail Institucional</label>
                    <div className="p-2.5 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-slate-500 rounded-lg text-xs font-bold uppercase">
                      {profile.email}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">CPF</label>
                    <input 
                      type="text" 
                      value={personalCpf}
                      onChange={(e) => setPersonalCpf(e.target.value)}
                      placeholder="000.000.000-00"
                      className="w-full p-2.5 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs font-mono outline-none focus:border-brand-500 focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Telefone de Contato</label>
                    <input 
                      type="text" 
                      value={personalPhone}
                      onChange={(e) => setPersonalPhone(e.target.value)}
                      placeholder="(00) 00000-0000"
                      className="w-full p-2.5 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs font-mono outline-none focus:border-brand-500 focus:bg-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Academic Information Form */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 dark:border-slate-850 pb-3">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">2. Situação Curricular Acadêmica</h3>
                  <p className="text-xs text-slate-400">Dados coletados diretamente do histórico para checagem de coeficiente de elegibilidade.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Curso Graduado</label>
                    <select 
                      value={selectedCourse} 
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      className="w-full p-2.5 bg-white dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-lg text-xs font-bold outline-none uppercase"
                    >
                      <option value="Engenharia de Software">Engenharia de Software</option>
                      <option value="Arquitetura e Urbanismo">Arquitetura e Urbanismo</option>
                      <option value="Ciências Econômicas">Ciências Econômicas</option>
                      <option value="Medicina">Medicina</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Semestre Atual</label>
                    <input 
                      type="number" 
                      value={selectedSemester}
                      onChange={(e) => setSelectedSemester(Number(e.target.value))}
                      placeholder="Ex: 5"
                      className="w-full p-2.5 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs outline-none focus:border-brand-500 focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Índice de Rendimento Acadêmico (IRA)</label>
                    <div className="p-2.5 bg-slate-100 dark:bg-dark-800 border border-slate-250 text-slate-500 rounded-lg text-xs font-bold font-mono">
                      {profile.ira?.toFixed(2)} (Valores atualizados e homologados sob rito acadêmico)
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Proficiência de Idiomas Declarada</label>
                    <div className="p-2.5 bg-slate-100 dark:bg-dark-800 border border-slate-250 text-slate-500 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                      <Sparkles size={11} className="text-brand-500 animate-pulse" /> {profile.idiomas.join(' | ')}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Destination selection Form */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 dark:border-slate-850 pb-3">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">3. Destino Internacional Escolhido</h3>
                  <p className="text-xs text-slate-400">Selecione o programa DRI de correspondência para este período de bolsas corporativas.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Universidade de Destino</label>
                    <select 
                      value={selectedUniv} 
                      onChange={(e) => setSelectedUniv(e.target.value)}
                      className="w-full p-2.5 bg-white dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-lg text-xs font-bold outline-none uppercase"
                    >
                      {editais.map(e => (
                        <option key={e.id} value={e.id}>{e.flag} {e.university} ({e.country})</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Modalidade do Benefício</label>
                    <select 
                      value={selectedModalidade} 
                      onChange={(e) => setSelectedModalidade(e.target.value)}
                      className="w-full p-2.5 bg-white dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-lg text-xs font-bold outline-none uppercase"
                    >
                      <option value="Bolsa por Mérito Acadêmico">Bolsa por Mérito Acadêmico (€ 850+)</option>
                      <option value="Bolsa Especial de Vulnerabilidade">Bolsa Especial de Vulnerabilidade</option>
                      <option value="Intercâmbio Regular (Isento de Taxas)">Intercâmbio Regular (Isento de Taxas)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Semestre de Ingresso Estrangeiro</label>
                    <select 
                      value={selectedSemInicio} 
                      onChange={(e) => setSelectedSemInicio(e.target.value)}
                      className="w-full p-2.5 bg-white dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-lg text-xs font-bold outline-none uppercase"
                    >
                      <option value="2026.2">Semestre 2026.2 (Outubro 2026 a Março 2027)</option>
                      <option value="2027.1">Semestre 2027.1 (Março 2027 a Julho 2027)</option>
                    </select>
                  </div>

                  {chosenUnivDetails && (
                    <div className="bg-slate-50 dark:bg-dark-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800 text-[11px] md:col-span-2 flex items-start gap-3 uppercase font-semibold">
                      <div className="text-2xl mt-0.5">{chosenUnivDetails.flag}</div>
                      <div className="space-y-1">
                        <span className="block text-slate-900 dark:text-white font-black leading-tight">Requisitos Específicos: {chosenUnivDetails.university}</span>
                        <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-wider block">
                          Proficiência exigida: <strong>{chosenUnivDetails.idiomaExigido}</strong>. Votação de corte curricular recomendada. Certifique-se de carregar os documentos listados na aba de Documentos.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Step 4: Motivation text Form */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 dark:border-slate-850 pb-3">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">4. Motivação e Viabilidade Acadêmica</h3>
                  <p className="text-xs text-slate-400">Justifique resumidamente sua pretensão acadêmica na instituição de destino parceira.</p>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest block">Mensagem de Apresentação</label>
                  <textarea 
                    value={motivationText}
                    onChange={(e) => setMotivationText(e.target.value)}
                    rows={6}
                    placeholder="Descreva por que você deve ser selecionado para este programa e de que forma o intercâmbio influenciará sua matriz científica..."
                    className="w-full p-3.5 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 rounded-xl text-xs outline-none focus:border-brand-500 focus:bg-white leading-relaxed"
                  />
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex justify-between">
                    <span>Recomendado: de 150 a 500 palavras</span>
                    <span>Contagem: {motivationText.split(' ').filter(Boolean).length} palavras</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2">
                  <h4 className="text-[10px] font-black uppercase text-slate-800 dark:text-white">Confirmação de Integridade Acadêmica</h4>
                  <p className="text-[9px] text-slate-400 leading-relaxed uppercase tracking-wider">
                    Ao confirmar este envio, você assume total veracidade de todas as informações aqui fornecidas e de toda a documentação carregada, sob risco de desclassificação sumária e abertura de processo disciplinar interno.
                  </p>
                </div>
              </div>
            )}

            {/* Stepper Footer actions control buttons */}
            <div className="mt-8 flex justify-between pt-6 border-t border-slate-100 dark:border-slate-850">
              <button 
                type="button"
                onClick={handlePrevStep}
                disabled={step === 1}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl font-bold uppercase text-[10px] tracking-wider border @transition-all cursor-pointer ${
                  step === 1 
                    ? 'border-transparent text-slate-200 cursor-not-allowed' 
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-dark-950'
                }`}
              >
                <ChevronLeft size={14} /> Etapa Anterior
              </button>

              <div className="flex gap-3">
                <button 
                  type="button"
                  onClick={handleSaveDraft}
                  className="flex items-center gap-2 px-5 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl font-bold uppercase text-[10px] tracking-wider text-slate-700 dark:text-slate-350 bg-white dark:bg-dark-950 hover:bg-slate-50 cursor-pointer shadow-sm active:scale-98"
                >
                  <Save size={13} className="text-slate-400" /> Salvar Rascunho
                </button>
                
                {step === 4 ? (
                  <button 
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex items-center gap-2 px-7 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-extrabold uppercase text-[10px] tracking-widest rounded-xl transition-all shadow-md shadow-brand-100 dark:shadow-none cursor-pointer disabled:opacity-85"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        Enviar Candidatura <Send size={11} />
                      </>
                    )}
                  </button>
                ) : (
                  <button 
                    type="button"
                    onClick={handleNextStep}
                    className="flex items-center gap-1.5 px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-extrabold uppercase text-[10px] tracking-widest rounded-xl transition-all shadow-md shadow-brand-100 dark:shadow-none cursor-pointer"
                  >
                    Próxima Etapa <ChevronRight size={13} />
                  </button>
                )}
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
