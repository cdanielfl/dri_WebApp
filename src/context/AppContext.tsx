import React, { createContext, useContext, useState, useEffect } from 'react';
import { Edital, DocumentRow, NotificationItem, Ticket, StudentProfile, InscricaoState, ChatMessage } from '../types';

interface AppContextType {
  user: { loggedIn: boolean; token: string | null } | null;
  profile: StudentProfile;
  editais: Edital[];
  documentos: DocumentRow[];
  notifications: NotificationItem[];
  tickets: Ticket[];
  inscricao: InscricaoState;
  loading: boolean;
  login: (matricula: string, pass: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (profile: Partial<StudentProfile>) => void;
  updateInscricao: (inscricao: Partial<InscricaoState>) => void;
  uploadDocument: (id: string, fileName: string, fileSize: string) => Promise<void>;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  addTicket: (subject: string, message: string) => void;
  sendChatMessage: (ticketId: string, text: string) => void;
  submitCandidatura: () => Promise<void>;
  setLoading: (l: boolean) => void;
}

const initialProfile: StudentProfile = {
  name: 'Lucas Ferreira de Souza',
  matricula: '202310459',
  email: 'lucas.souza@universidade.edu.br',
  phone: '(11) 98765-4321',
  course: 'Engenharia de Software',
  semester: 5,
  ira: 8.92,
  idiomas: ['Inglês B2', 'Espanhol A2'],
  theme: 'light',
  language: 'pt',
};

const initialEditais: Edital[] = [
  {
    id: 'tum-munich',
    university: 'Technical University of Munich',
    country: 'Alemanha',
    flag: '🇩🇪',
    continent: 'Europa',
    deadline: '15 Jul 2026',
    vagas: 4,
    bolsa: true,
    bolsaValor: '€ 850 / mês + isenção de taxas',
    idiomaExigido: 'Inglês B2 / Alemão A2',
    imagem: 'https://images.unsplash.com/photo-1595113316349-9fa4ee24f880?auto=format&fit=crop&q=80&w=600',
    desc: 'Oportunidade para estudantes de tecnologia e engenharia em uma das melhores universidades técnicas do mundo. Viva em Munique e colabore em projetos globais inovadores.',
    requisitos: [
      'Ter concluído pelo menos 40% do curso de graduação',
      'IRA (Média Global) mínima de 8.0',
      'Certificado de proﬁciência comprovando nível de inglês B2',
      'Plano de estudos aprovado pelo coordenador'
    ],
    beneficios: [
      'Bolsa mensal de auxílio moradia e alimentação (€ 850/mês)',
      'Isenção total de mensalidades na universidade alemã',
      'Curso intensivo de alemão gratuito pré-semestre de 1 mês',
      'Acesso livre a toda infraestrutura de pesquisa e bibliotecas'
    ],
    documentosExigidos: [
      'Histórico acadêmico oficial com carimbo',
      'Certificado de proficiência em língua estrangeira',
      'Plano de estudos assinado',
      'Carta de motivação (em inglês)'
    ],
    timeline: [
      { title: 'Submissão de Candidatura', date: 'Ate 15/07/2026' },
      { title: 'Pré-seleção DRI', date: '25/07/2026' },
      { title: 'Entrevistas Técnicas', date: '01 a 05/08/2026' },
      { title: 'Divulgação dos Resultados', date: '15/08/2026' }
    ]
  },
  {
    id: 'univ-porto',
    university: 'Universidade do Porto',
    country: 'Portugal',
    flag: '🇵🇹',
    continent: 'Europa',
    deadline: '20 Jul 2026',
    vagas: 6,
    bolsa: false,
    idiomaExigido: 'Português',
    imagem: 'https://images.unsplash.com/photo-1555992336-03a23c7b20eb?auto=format&fit=crop&q=80&w=600',
    desc: 'Mobilidade em ambiente histórico acadêmico em Portugal. Excelente compatibilidade curricular para todos os cursos brasileiros sem barreiras linguísticas.',
    requisitos: [
      'Semestre mínimo requerido: 3º semestre',
      'IRA superior a 7.5',
      'Aprovação prévia do plano de equivalência de matérias'
    ],
    beneficios: [
      'Intercâmbio simplificado sem taxas de inscrição',
      'Compatibilidade integral com créditos do Brasil',
      'Integração na comunidade europeia de estudantes (ERASMUS+ local)'
    ],
    documentosExigidos: [
      'Histórico Escolar Atualizado',
      'Passaporte Válido',
      'Carta de Apresentação'
    ],
    timeline: [
      { title: 'Submissão', date: 'Até 20/07/2026' },
      { title: 'Análise de Históricos', date: '30/07/2026' },
      { title: 'Resultado Preliminar', date: '08/08/2026' }
    ]
  },
  {
    id: 'sorbonne',
    university: 'Sorbonne Université',
    country: 'França',
    flag: '🇫🇷',
    continent: 'Europa',
    deadline: '10 Jun 2026',
    vagas: 2,
    bolsa: true,
    bolsaValor: '€ 900 / mês',
    idiomaExigido: 'Francês B1 / Inglês B2',
    imagem: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=600',
    desc: 'Estude na renomada Universidade da Sorbonne, no coração de Paris. Programas de excelência em Ciências Biológicas, Filosofia e Engenharia Civil.',
    requisitos: [
      'Estar matriculado a partir do 4º semestre',
      'Idioma francês ou inglês comprovado',
      'Carta de recomendação acadêmica'
    ],
    beneficios: [
      'Ajuda de custo governamental moradia (CAF)',
      'Bolsa institucional Sorbonne Alliance (€ 900/mês)',
      'Refeições subsidiadas nos restaurantes universitários'
    ],
    documentosExigidos: [
      'Copia do histórico autenticado DRI',
      'Curriculum Vitae em Francês',
      'Duas cartas de recomendação acadêmica'
    ],
    timeline: [
      { title: 'Fechamento de Envio', date: '10/06/2026' },
      { title: 'Análise Acadêmica', date: '18/06/2026' },
      { title: 'Divulgação dos Aprovados', date: '30/06/2026' }
    ]
  },
  {
    id: 'sydney-uni',
    university: 'University of Sydney',
    country: 'Austrália',
    flag: '🇦🇺',
    continent: 'Oceania',
    deadline: '05 Ago 2026',
    vagas: 3,
    bolsa: true,
    bolsaValor: 'AUD$ 1.500 auxílio viagem único',
    idiomaExigido: 'Inglês IELTS 6.5 ou TOEFL iBT 85',
    imagem: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=600',
    desc: 'Consistente entre as 50 melhores universidades do globo. Viva a experiência incrível de estudar e morar em Sydney, em um campus de arquitetura neo-gótica esplêndida.',
    requisitos: [
      'Exame oficial IELTS ou TOEFL válido',
      'Média aritmética (IRA) mínima de 8.5',
      'Disponibilidade para cursar pelo menos 3 disciplinas'
    ],
    beneficios: [
      'Ajuda de custo viagem AUD$ 1.500',
      'Descontos exclusivos em moradias internas parceiras',
      'Suporte a imigração estudantil e carona em aeroporto'
    ],
    documentosExigidos: [
      'Score report oficial IELTS/TOEFL',
      'Histórico Escolar em Inglês Traduzido',
      'Carta de Próprio Punho declarando propósitos'
    ],
    timeline: [
      { title: 'Inscrições Finais', date: '05/08/2026' },
      { title: 'Resultado das Vagas', date: '25/08/2026' }
    ]
  },
  {
    id: 'kyonggi',
    university: 'Kyonggi University',
    country: 'Coreia do Sul',
    flag: '🇰🇷',
    continent: 'Ásia',
    deadline: '30 Jun 2026',
    vagas: 5,
    bolsa: true,
    bolsaValor: 'Isenção de Moradia Estudantil + KRW 500.000 / mês',
    idiomaExigido: 'Inglês B2 / Coreano Básico',
    imagem: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=600',
    desc: 'Imersão cultural fantástica na Coreia do Sul. Kyonggi oferece um centro de tecnologia extraordinário no distrito de Suwon, focado em ciências biomédicas e gestão de jogos.',
    requisitos: [
      'Média de nota ponderada DRI superior a 7.0',
      'Inglês B2 ou superior',
      'Formulário específico do Ministério Coreano'
    ],
    beneficios: [
      'Quarto duplo garantido na residência oficial GRATUITO',
      'Ajuda mensal de KRW 500.000 para alimentação',
      'Aulas extras de língua e costura histórica coreana'
    ],
    documentosExigidos: [
      'Formulário Kyonggi assinado com foto',
      'Atestado de matrícula e exames médicos (Tuberculose)',
      'Extrato bancário comprovando fundos complementares'
    ],
    timeline: [
      { title: 'Prazo Limite', date: '30/06/2026' },
      { title: 'Avaliação Internacional', date: '10/07/2026' }
    ]
  },
  {
    id: 'stanford-univ',
    university: 'Stanford University (Alliance)',
    country: 'Estados Unidos',
    flag: '🇺🇸',
    continent: 'América do Norte',
    deadline: '10 Jul 2026',
    vagas: 1,
    bolsa: true,
    bolsaValor: 'US$ 2.000 / mês + passagens aéreas',
    idiomaExigido: 'Inglês C1 Avançado Exclusivo',
    imagem: 'https://images.unsplash.com/photo-1508824623134-bf7bfbe48990?auto=format&fit=crop&q=80&w=600',
    desc: 'O mais seletivo programa DRI, em parceria com o consórcio do Vale do Silício. Foco extremo em Computação, Inteligência Artificial e Biotecnologia.',
    requisitos: [
      'Semestre recomendado: do 5º ao 8º semestre',
      'IRA superior a 9.5',
      'Passaporte já emitido com visto de estudante válido',
      'Histórico comprovado de liderança ou iniciação científica'
    ],
    beneficios: [
      'Auxílio de US$ 2.000 mensais',
      'Reserva aérea ida e volta em classe executiva incluída',
      'Mentor exclusivo no departamento correspondente em Stanford'
    ],
    documentosExigidos: [
      'Declaração de Proficiência C1 (TOEFL 110+)',
      'Portfólio ou Artigo publicado oficial',
      'Três cartas de professores doutores brasileiros'
    ],
    timeline: [
      { title: 'Data Limite Inscrições', date: '10/07/2026' },
      { title: 'Julgamento Colegiado', date: '21/07/2026' },
      { title: 'Entrevistas por Videoconferência', date: '28/07/2026' }
    ]
  }
];

const initialDocumentos: DocumentRow[] = [
  {
    id: 'doc-historico',
    title: 'Histórico Escolar Acadêmico',
    status: 'approved',
    date: '10/05/2026',
    fileName: 'historico_oficial_lucas_2023.pdf',
    fileSize: '1.4 MB'
  },
  {
    id: 'doc-passaporte',
    title: 'Cópia do Passaporte (Válido)',
    status: 'submitted',
    date: '12/05/2026',
    fileName: 'passaporte_lucas_souza.pdf',
    fileSize: '3.2 MB'
  },
  {
    id: 'doc-carta',
    title: 'Carta de Motivação Acadêmica',
    status: 'rejected',
    date: '14/05/2026',
    reason: 'Falta assinatura oficial ou certificado digital - por favor, envie o documento assinado à caneta azul ou com assinatura GOV.BR.',
    fileName: 'carta_motivacao_munich_v1.pdf',
    fileSize: '950 KB'
  },
  {
    id: 'doc-idioma',
    title: 'Certificado de Proficiência em Idiomas',
    status: 'pending',
  },
  {
    id: 'doc-recomendacao',
    title: 'Carta de Recomendação de Docente',
    status: 'pending',
  }
];

const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'alert',
    title: 'Carta de Motivação Recusada',
    message: 'Sua Carta de Motivação para Munique foi recusada pela DRI devido à falta de assinatura digital. Atualize o arquivo.',
    time: 'Há 1 dia',
    read: false,
    category: 'documento',
  },
  {
    id: 'notif-2',
    type: 'success',
    title: 'Histórico Escolar Aprovado',
    message: 'Seu Histórico Escolar Oficial foi analisado e devidamente validado pela equipe técnica do DRI.',
    time: 'Há 3 dias',
    read: false,
    category: 'documento',
  },
  {
    id: 'notif-3',
    type: 'info',
    title: 'Novo Edital Aberto: Sorbonne Paris',
    message: 'As candidaturas para o ciclo Sorbonne Alliance 2026.2 foram formalmente liberadas. Confira as vagas.',
    time: 'Há 1 semana',
    read: true,
    category: 'edital',
  },
  {
    id: 'notif-4',
    type: 'mail',
    title: 'Agendamento de Dúvidas via Chat',
    message: 'Agora você pode acionar a equipe DRI para chat em tempo real de segunda a sexta, das 9h às 17h.',
    time: 'Há 2 semanas',
    read: true,
    category: 'suporte',
  }
];

const initialTickets: Ticket[] = [
  {
    id: 'ticket-1',
    subject: 'Problema no envio do certificado de idiomas',
    status: 'open',
    date: '24/05/2026',
    messages: [
      { id: 'm1', sender: 'student', text: 'Olá, estou tentando subir meu PDF do TOEFL de 4.8MB mas o sistema acusa erro de conexão.', time: '10:15 AM' },
      { id: 'm2', sender: 'agent', text: 'Olá Lucas! Reduzimos a restrição de rede temporariamente. Tente recriar o PDF ou otimizar as imagens para caber no limite de 5MB. Se o erro persistir, você pode nos mandar por aqui.', time: '11:30 AM' }
    ]
  },
  {
    id: 'ticket-2',
    subject: 'Dúvidas sobre equivalência de disciplinas em Munique',
    status: 'closed',
    date: '15/05/2026',
    messages: [
      { id: 'm3', sender: 'student', text: 'Eu preciso aprovar o plano de estudo de Munique antes de enviar a candidatura principal?', time: '02:00 PM' },
      { id: 'm4', sender: 'agent', text: 'Sim, Lucas. O coordenador do seu curso (Software) precisa formalizar o parecer. Baixe o formulário no nosso repositório de manuais na página de Suporte e colete a assinatura digital dele.', time: '04:15 PM' },
      { id: 'm5', sender: 'student', text: 'Entendi, já falei com ele e está tudo de acordo. Muito obrigado!', time: '04:30 PM' }
    ]
  }
];

const initialInscricao: InscricaoState = {
  step: 1,
  personalData: {
    fullName: 'Lucas Ferreira de Souza',
    email: 'lucas.souza@universidade.edu.br',
    phone: '(11) 98765-4321',
    cpf: '123.456.789-00'
  },
  academicData: {
    course: 'Engenharia de Software',
    semester: 5,
    ira: 8.92,
    idiomas: ['Inglês B2', 'Espanhol A2']
  },
  destinationData: {
    universityId: 'tum-munich',
    semesterInicio: '2026.2',
    modalidade: 'Bolsa de Mérito Acadêmico'
  },
  motivation: 'Estudar na TUM sempre foi meu maior objetivo acadêmico. Desejo me aprofundar em Engenharia de Requisitos Moleculares e Sistemas Computacionais Heterogêneos de Alto Desempenho. Acredito que essa oportunidade impulsionará minha carreira em pesquisa.',
  submitted: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<{ loggedIn: boolean; token: string | null } | null>(() => {
    const saved = localStorage.getItem('dri_user');
    return saved ? JSON.parse(saved) : { loggedIn: true, token: 'fake-jwt-token-dri-12345' };
  });

  const [profile, setProfile] = useState<StudentProfile>(initialProfile);
  const [editais, setEditais] = useState<Edital[]>(initialEditais);
  const [documentos, setDocumentos] = useState<DocumentRow[]>(initialDocumentos);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [inscricao, setInscricao] = useState<InscricaoState>(initialInscricao);
  const [loading, setLoadingState] = useState<boolean>(false);

  // Synchronize on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoadingState(true);
        const res = await fetch('/api/data');
        if (res.ok) {
          const data = await res.json();
          if (data.profile) setProfile(data.profile);
          if (data.editais) setEditais(data.editais);
          if (data.documentos) setDocumentos(data.documentos);
          if (data.notifications) setNotifications(data.notifications);
          if (data.tickets) setTickets(data.tickets);
          if (data.inscricao) setInscricao(data.inscricao);
        }
      } catch (err) {
        console.warn('API is unreachable, falling back to cached system elements.', err);
      } finally {
        setLoadingState(false);
      }
    };
    fetchData();
  }, []);

  // Sync session state to localStorage
  useEffect(() => {
    localStorage.setItem('dri_user', JSON.stringify(user));
  }, [user]);

  // Apply simulated theme to document element
  useEffect(() => {
    const classList = document.documentElement.classList;
    if (profile.theme === 'dark') {
      classList.add('dark');
    } else {
      classList.remove('dark');
    }
  }, [profile.theme]);

  const setLoading = (l: boolean) => {
    setLoadingState(l);
  };

  const login = async (matricula: string, pass: string): Promise<boolean> => {
    setLoadingState(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matricula, pass }),
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        if (data.profile) setProfile(data.profile);
        return true;
      }
    } catch (err) {
      console.error('Login action connection issue:', err);
    } finally {
      setLoadingState(false);
    }
    return false;
  };

  const logout = () => {
    setUser({ loggedIn: false, token: null });
  };

  const updateProfile = async (p: Partial<StudentProfile>) => {
    setLoadingState(true);
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(p),
      });
      if (res.ok) {
        const data = await res.json();
        setProfile(data.profile);
        setInscricao(data.inscricao);
      }
    } catch (err) {
      console.error('Profile update connection issue:', err);
    } finally {
      setLoadingState(false);
    }
  };

  const updateInscricao = async (ins: Partial<InscricaoState>) => {
    try {
      const res = await fetch('/api/inscricao', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ins),
      });
      if (res.ok) {
        const data = await res.json();
        setInscricao(data);
      }
    } catch (err) {
      console.error('Candidacy state synchronize issue:', err);
    }
  };

  const uploadDocument = async (id: string, fileName: string, fileSize: string): Promise<void> => {
    setLoadingState(true);
    try {
      const res = await fetch('/api/documentos/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, fileName, fileSize }),
      });
      if (res.ok) {
        const data = await res.json();
        setDocumentos(data.documentos);
        setNotifications(data.notifications);
      }
    } catch (err) {
      console.error('Document upload transfer failure:', err);
    } finally {
      setLoadingState(false);
    }
  };

  const markNotificationAsRead = async (id: string) => {
    try {
      const res = await fetch(`/api/notifications/${id}/read`, {
        method: 'PUT'
      });
      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
      }
    } catch (err) {
      console.error('Notification read update issue:', err);
    }
  };

  const markAllNotificationsAsRead = async () => {
    try {
      const res = await fetch('/api/notifications/read-all', {
        method: 'POST'
      });
      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
      }
    } catch (err) {
      console.error('Notifications batch update issue:', err);
    }
  };

  const addTicket = async (subject: string, message: string) => {
    setLoadingState(true);
    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, message }),
      });
      if (res.ok) {
        const data = await res.json();
        setTickets(data.tickets);
        setNotifications(data.notifications);
      }
    } catch (err) {
      console.error('Ticket registration failure:', err);
    } finally {
      setLoadingState(false);
    }
  };

  const sendChatMessage = async (ticketId: string, text: string) => {
    try {
      const res = await fetch(`/api/tickets/${ticketId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (res.ok) {
        const updatedTicket = await res.json();
        setTickets(prev => prev.map(t => t.id === ticketId ? updatedTicket : t));
      }
    } catch (err) {
      console.error('Chat routing transmission failure:', err);
    }
  };

  const submitCandidatura = async () => {
    setLoadingState(true);
    try {
      const res = await fetch('/api/inscricao/submit', {
        method: 'POST'
      });
      if (res.ok) {
        const data = await res.json();
        setInscricao(data.inscricao);
        setNotifications(data.notifications);
      }
    } catch (err) {
      console.error('Main submission action failure:', err);
    } finally {
      setLoadingState(false);
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      profile,
      editais,
      documentos,
      notifications,
      tickets,
      inscricao,
      loading,
      login,
      logout,
      updateProfile,
      updateInscricao,
      uploadDocument,
      markNotificationAsRead,
      markAllNotificationsAsRead,
      addTicket,
      sendChatMessage,
      submitCandidatura,
      setLoading
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
