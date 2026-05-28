export interface Edital {
  id: string;
  university: string;
  country: string;
  flag: string;
  continent: string;
  deadline: string;
  vagas: number;
  bolsa: boolean;
  bolsaValor?: string;
  idiomaExigido: string;
  imagem: string;
  desc: string;
  requisitos: string[];
  beneficios: string[];
  documentosExigidos: string[];
  timeline: { title: string; date: string }[];
}

export interface DocumentRow {
  id: string;
  title: string;
  status: 'pending' | 'submitted' | 'approved' | 'rejected';
  date?: string;
  reason?: string;
  fileSize?: string;
  fileName?: string;
}

export interface NotificationItem {
  id: string;
  type: 'alert' | 'success' | 'warning' | 'info' | 'mail';
  title: string;
  message: string;
  time: string;
  read: boolean;
  category: 'edital' | 'documento' | 'suporte' | 'geral';
}

export interface ChatMessage {
  id: string;
  sender: 'student' | 'agent';
  text: string;
  time: string;
}

export interface Ticket {
  id: string;
  subject: string;
  status: 'open' | 'closed';
  date: string;
  messages: ChatMessage[];
}

export interface StudentProfile {
  name: string;
  matricula: string;
  email: string;
  phone: string;
  course: string;
  semester: number;
  ira: number;
  idiomas: string[];
  theme: 'light' | 'dark';
  language: 'pt' | 'en' | 'es';
}

export interface InscricaoState {
  step: number;
  personalData: {
    fullName: string;
    email: string;
    phone: string;
    cpf: string;
  };
  academicData: {
    course: string;
    semester: number;
    ira: number;
    idiomas: string[];
  };
  destinationData: {
    universityId: string;
    semesterInicio: string;
    modalidade: string;
  };
  motivation: string;
  submitted: boolean;
}
