import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  HelpCircle, 
  AlertTriangle,
  Play,
  ArrowUpRight,
  Info,
  Check
} from 'lucide-react';
import { DocumentRow } from '../types';

export default function Documentos() {
  const { documentos, uploadDocument, loading } = useApp();
  
  // Selection state for which document to upload
  const [selectedDocId, setSelectedDocId] = useState<string>(documentos[2].id); // defaults to rejected motivation letter
  const [dragActive, setDragActive] = useState(false);
  const [simulatedProgress, setSimulatedProgress] = useState<number | null>(null);
  const [uploadSuccessMessage, setUploadSuccessMessage] = useState<string>('');
  
  // Stats
  const totalRequired = documentos.length;
  const approvedDocs = documentos.filter(d => d.status === 'approved').length;
  const submittedDocs = documentos.filter(d => d.status === 'submitted').length;
  const isRejectedDocs = documentos.filter(d => d.status === 'rejected').length;

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Status styling helpers
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle2 size={16} className="text-emerald-500" />;
      case 'submitted': return <Clock size={16} className="text-blue-500 animate-pulse" />;
      case 'rejected': return <XCircle size={16} className="text-amber-500" />;
      default: return <HelpCircle size={16} className="text-slate-300 dark:text-slate-700" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'approved': 
        return <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-250 text-[9px] font-extrabold uppercase tracking-widest rounded">Aprovado</span>;
      case 'submitted': 
        return <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 text-[9px] font-extrabold uppercase tracking-widest rounded">Em Análise</span>;
      case 'rejected': 
        return <span className="px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-250 text-[9px] font-extrabold uppercase tracking-widest rounded animate-pulse">Rejeitado</span>;
      default: 
        return <span className="px-2 py-0.5 bg-slate-50 text-slate-400 border border-slate-200 text-[9px] font-bold uppercase tracking-widest rounded">Pendente</span>;
    }
  };

  // Simulates file selection and triggers upload sequence
  const handleSimulateUpload = (fileName: string, size: string) => {
    if (!selectedDocId) return;
    setSimulatedProgress(0);
    setUploadSuccessMessage('');

    const interval = setInterval(() => {
      setSimulatedProgress(p => {
        if (p === null) return 0;
        if (p >= 100) {
          clearInterval(interval);
          // Commit to context
          uploadDocument(selectedDocId, fileName, size);
          
          const title = documentos.find(d => d.id === selectedDocId)?.title;
          setUploadSuccessMessage(`Ficheiro "${fileName}" enviado para "${title}" com total êxito!`);
          
          setTimeout(() => {
            setSimulatedProgress(null);
          }, 1500);
          return 100;
        }
        return p + 25;
      });
    }, 200);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const onDragLeave = () => {
    setDragActive(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      handleSimulateUpload(file.name, `${(file.size / (1024 * 1024)).toFixed(1)} MB`);
    }
  };

  const triggerInputClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      handleSimulateUpload(file.name, `${(file.size / (1024 * 1024)).toFixed(1)} MB`);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12 select-none">
      
      {/* Page Header with Stats pills */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
            Pasta de Documentos
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Gerencie os comprovantes obrigatórios da sua candidatura. Envie em PDF até 5MB.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-850 rounded-xl text-xs font-bold flex items-center gap-2">
            <span className="text-slate-400">EXIGIDOS:</span>
            <span className="text-slate-900 dark:text-white font-mono">{totalRequired}</span>
          </div>
          <div className="px-3.5 py-1.5 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-850 rounded-xl text-xs font-bold flex items-center gap-2">
            <span className="text-emerald-500">APROVADOS:</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-mono font-black">{approvedDocs}</span>
          </div>
          <div className="px-3.5 py-1.5 bg-brand-50 dark:bg-brand-950/30 border border-brand-100 rounded-xl text-xs font-bold flex items-center gap-2">
            <span className="text-brand-600">EM ANÁLISE:</span>
            <span className="text-brand-700 dark:text-brand-400 font-mono font-black">{submittedDocs}</span>
          </div>
        </div>
      </div>

      {/* Main Table View */}
      <div className="bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/55 dark:bg-dark-950/40 border-b border-slate-200 dark:border-slate-850 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                <th className="p-4 pl-6">Requisito do Edital</th>
                <th className="p-4">Status DRI</th>
                <th className="p-4">Arquivo Enviado</th>
                <th className="p-4 pr-6">Ação de Upload</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-850 text-xs">
              {documentos.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/40 dark:hover:bg-dark-950/20 transition-all">
                  
                  {/* Title and rejection reason banner */}
                  <td className="p-4 pl-6 max-w-sm">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 shrink-0">
                        {getStatusIcon(doc.status)}
                      </div>
                      <div>
                        <span className="font-extrabold text-slate-900 dark:text-white uppercase tracking-tight block">
                          {doc.title}
                        </span>
                        {doc.status === 'rejected' && (
                          <div className="mt-1.5 p-2 bg-amber-50 dark:bg-amber-950/20 border-l-2 border-amber-500 text-[10px] text-amber-800 dark:text-amber-400 rounded flex items-start gap-1 font-semibold leading-relaxed">
                            <AlertTriangle size={11} className="shrink-0 text-amber-500 mt-0.5" />
                            <span>{doc.reason}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  
                  {/* Status label */}
                  <td className="p-4">
                    {getStatusLabel(doc.status)}
                  </td>
                  
                  {/* Render simulated filename */}
                  <td className="p-4">
                    {doc.fileName ? (
                      <div className="space-y-0.5 font-mono text-[10px]">
                        <span className="font-extrabold text-slate-700 dark:text-slate-300 truncate max-w-[150px] inline-block">{doc.fileName}</span>
                        <span className="text-slate-400 block font-normal">{doc.fileSize} • {doc.date}</span>
                      </div>
                    ) : (
                      <span className="text-slate-350 dark:text-slate-500 italic font-medium">Nenhum arquivo enviado</span>
                    )}
                  </td>

                  {/* Fast action shortcut */}
                  <td className="p-4 pr-6">
                    <button 
                      onClick={() => {
                        setSelectedDocId(doc.id);
                        // focus down to upload section
                        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                      }}
                      className={`px-3 py-1.5 rounded-lg font-bold uppercase text-[9px] tracking-wider transition-all cursor-pointer ${
                        doc.status === 'approved'
                          ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-200 cursor-not-allowed'
                          : 'bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 hover:border-brand-500 hover:text-brand-600 text-slate-600 dark:text-slate-300'
                      }`}
                      disabled={doc.status === 'approved'}
                    >
                      {doc.status === 'approved' ? 'Homologado ✓' : doc.status === 'submitted' ? 'Substituir' : doc.status === 'rejected' ? 'Enviar Correção' : 'Subir PDF'}
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Drag & Drop Center widget */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Drag Zone (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-5 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Enviar Documento Ativo</h3>
                <p className="text-[11px] text-slate-400">Associe o PDF correspondente ao requisito da candidatura.</p>
              </div>

              {/* Destination Dropdown */}
              <select 
                value={selectedDocId} 
                onChange={(e) => {
                  setSelectedDocId(e.target.value);
                  setUploadSuccessMessage('');
                }}
                className="p-2 bg-slate-50 dark:bg-dark-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-lg outline-none uppercase"
              >
                {documentos.map(d => (
                  <option key={d.id} value={d.id} disabled={d.status === 'approved'}>
                    {d.status === 'approved' ? '✓ ' : ''}{d.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Simulated Interactive drag & drop canvas */}
            <div 
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onClick={triggerInputClick}
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                dragActive 
                  ? 'border-brand-500 bg-brand-50/20 dark:bg-brand-950/10' 
                  : 'border-slate-200 dark:border-slate-800 hover:border-brand-400 bg-slate-50/50 dark:bg-dark-950/40'
              }`}
            >
              {/* Hidden indigenous file input */}
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={onFileSelect}
                className="hidden" 
                accept=".pdf"
              />

              <AnimatePresence mode="wait">
                {simulatedProgress !== null ? (
                  /* Upload Loading Progress bar widget inside */
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="max-w-xs mx-auto space-y-4 py-4"
                  >
                    <div className="w-10 h-10 border-4 border-brand-500/30 border-t-brand-600 rounded-full animate-spin mx-auto"></div>
                    <div className="space-y-1.5">
                      <span className="block text-xs font-extrabold uppercase text-slate-800 dark:text-white">Carregando arquivo PDF...</span>
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-dark-800 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-600 rounded-full" style={{ width: `${simulatedProgress}%` }}></div>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono font-bold leading-none">{simulatedProgress}% concluído</span>
                    </div>
                  </motion.div>
                ) : uploadSuccessMessage ? (
                  /* Upload Success confirmation representation */
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-4 space-y-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 border border-emerald-250 mx-auto flex items-center justify-center">
                      <Check size={18} />
                    </div>
                    <span className="block text-xs font-extrabold text-emerald-800 dark:text-emerald-400 uppercase tracking-widest">{uploadSuccessMessage}</span>
                    <span className="text-[10px] text-slate-400 block">Status atualizado instantaneamente no portal DRI.</span>
                  </motion.div>
                ) : (
                  /* Standard trigger screen instruction manual */
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-brand-100 dark:bg-brand-950/10 text-brand-600 rounded-full mx-auto flex items-center justify-center">
                      <Upload size={18} />
                    </div>
                    <div className="space-y-1 max-w-sm mx-auto">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Arraste seu arquivo PDF aqui pra enviar</h4>
                      <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-wider">
                        Para simular o upload, arraste um pdf escolar simulado ou clique em qualquer ponto desta caixa para simular um envio.
                      </p>
                    </div>
                    <span className="inline-block mt-2 px-3 py-1 bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 rounded-lg text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                      Fazer Busca de Arquivos
                    </span>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Instructions / Guidelines (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 bg-slate-900 border border-slate-850 rounded-2xl text-white space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest pb-2 border-b border-slate-800">
              Checklist e Instruções
            </h3>

            <div className="space-y-3.5 text-[10px] font-bold text-slate-300 uppercase tracking-wider leading-relaxed">
              {[
                { label: 'Assinaturas requeridas', v: 'Certifique-se de recolher a assinatura GOV.BR de todos os docentes recomendadores.' },
                { label: 'Tradução não obrigatória', v: 'O edital TUM de Munique aceita históricos em língua portuguesa durante a primeira rodada DRI.' },
                { label: 'Formato e tamanho de rede', v: 'Somente arquivos .pdf serão homologados. A rede limita uploads individuais em até 5.0 MB.' }
              ].map((item, idx) => (
                <div key={idx} className="space-y-1 border-b border-slate-800 pb-2.5 last:border-0 last:pb-0">
                  <span className="text-brand-400 block">{idx+1}. {item.label}</span>
                  <p className="text-slate-450 font-medium normal-case tracking-normal">{item.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
