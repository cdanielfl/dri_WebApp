import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;
const DB_PATH = path.join(process.cwd(), 'db.json');

// Ensure database file parsed correctly
async function readDb() {
  try {
    const data = await fs.promises.readFile(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading database file, using fallback file or loading defaults', err);
    throw err;
  }
}

async function writeDb(data: any) {
  try {
    await fs.promises.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing to database file', err);
    throw err;
  }
}

async function startServer() {
  // Use express json parser for requests body
  app.use(express.json());

  // -------------------------------------------------------------
  // API Routes
  // -------------------------------------------------------------

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Get all data at once to synchronize state
  app.get('/api/data', async (req, res) => {
    try {
      const db = await readDb();
      res.json(db);
    } catch (err) {
      res.status(500).json({ error: 'Failed to retrieve database records' });
    }
  });

  // Authentication login
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { matricula, pass } = req.body;
      const db = await readDb();
      if (matricula && pass) {
        res.json({
          success: true,
          user: { loggedIn: true, token: `jwt-dri-token-${Date.now()}` },
          profile: db.profile
        });
      } else {
        res.status(400).json({ error: 'Credenciais inválidas' });
      }
    } catch (err) {
      res.status(500).json({ error: 'Server authentication issue' });
    }
  });

  // Update profile
  app.put('/api/profile', async (req, res) => {
    try {
      const updatedProfile = req.body;
      const db = await readDb();
      
      db.profile = { ...db.profile, ...updatedProfile };

      // Propagate changes to the current enrollment personal details if modified
      if (updatedProfile.name || updatedProfile.email || updatedProfile.phone) {
        db.inscricao.personalData = {
          ...db.inscricao.personalData,
          fullName: updatedProfile.name || db.inscricao.personalData.fullName,
          email: updatedProfile.email || db.inscricao.personalData.email,
          phone: updatedProfile.phone || db.inscricao.personalData.phone,
        };
      }

      await writeDb(db);
      res.json({ profile: db.profile, inscricao: db.inscricao });
    } catch (err) {
      res.status(500).json({ error: 'Failed to update student profile' });
    }
  });

  // Update draft registration (Save Draft)
  app.put('/api/inscricao', async (req, res) => {
    try {
      const draftState = req.body;
      const db = await readDb();

      db.inscricao = { ...db.inscricao, ...draftState };
      await writeDb(db);
      res.json(db.inscricao);
    } catch (err) {
      res.status(500).json({ error: 'Failed to save candidacy draft' });
    }
  });

  // Submit main application
  app.post('/api/inscricao/submit', async (req, res) => {
    try {
      const db = await readDb();
      
      db.inscricao.submitted = true;

      // Find selected university to generate personalized congratulations text
      const selectedUnivId = db.inscricao.destinationData?.universityId || 'tum-munich';
      const selectedUniv = db.editais.find((e: any) => e.id === selectedUnivId);
      const univName = selectedUniv ? selectedUniv.university : 'escolhida';

      // Insert fresh notification
      const newNotif = {
        id: `notif-ins-success-${Date.now()}`,
        type: 'success',
        title: 'Candidatura de Intercâmbio Enviada!',
        message: `Sua candidatura para a universidade ${univName} foi formalmente submetida. Acompanhe na aba Acompanhamento.`,
        time: 'Agora mesmo',
        read: false,
        category: 'geral'
      };

      db.notifications = [newNotif, ...db.notifications];

      await writeDb(db);
      res.json({ inscricao: db.inscricao, notifications: db.notifications });
    } catch (err) {
      res.status(500).json({ error: 'Failed to process candidacy submission' });
    }
  });

  // Upload/replace document
  app.post('/api/documentos/upload', async (req, res) => {
    try {
      const { id, fileName, fileSize } = req.body;
      const db = await readDb();

      let targetDocTitle = 'Requisito';
      db.documentos = db.documentos.map((doc: any) => {
        if (doc.id === id) {
          targetDocTitle = doc.title;
          return {
            ...doc,
            status: 'submitted',
            date: new Date().toLocaleDateString('pt-BR'),
            fileName,
            fileSize,
            reason: undefined
          };
        }
        return doc;
      });

      // Register matching notification
      const newNotif = {
        id: `notif-doc-up-${Date.now()}`,
        type: 'info',
        title: 'Documento Recebido pelo DRI',
        message: `O arquivo "${fileName}" do requisito "${targetDocTitle}" foi carregado com sucesso e entrou em análise acadêmica.`,
        time: 'Agora mesmo',
        read: false,
        category: 'documento'
      };

      db.notifications = [newNotif, ...db.notifications];

      await writeDb(db);
      res.json({ documentos: db.documentos, notifications: db.notifications });
    } catch (err) {
      res.status(500).json({ error: 'Failed to upload document file' });
    }
  });

  // Mark single notification as read
  app.put('/api/notifications/:id/read', async (req, res) => {
    try {
      const { id } = req.params;
      const db = await readDb();

      db.notifications = db.notifications.map((n: any) => 
        n.id === id ? { ...n, read: true } : n
      );

      await writeDb(db);
      res.json(db.notifications);
    } catch (err) {
      res.status(500).json({ error: 'Failed to mark notification as read' });
    }
  });

  // Mark all notifications as read
  app.post('/api/notifications/read-all', async (req, res) => {
    try {
      const db = await readDb();
      db.notifications = db.notifications.map((n: any) => ({ ...n, read: true }));

      await writeDb(db);
      res.json(db.notifications);
    } catch (err) {
      res.status(500).json({ error: 'Failed to mark all notifications' });
    }
  });

  // Create Ticket (new called support slot)
  app.post('/api/tickets', async (req, res) => {
    try {
      const { subject, message } = req.body;
      const db = await readDb();

      const ticketId = `ticket-${Date.now()}`;
      const timeString = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

      const newTicket = {
        id: ticketId,
        subject,
        status: 'open',
        date: new Date().toLocaleDateString('pt-BR'),
        messages: [
          {
            id: `msg-${Date.now()}`,
            sender: 'student',
            text: message,
            time: timeString
          }
        ]
      };

      // Add instant supportive welcome respond from DRI dispatcher
      const autoMsg = {
        id: `msg-reply-${Date.now() + 1}`,
        sender: 'agent',
        text: `Olá! Seu chamado #[${ticketId.slice(-5)}] sobre "${subject}" foi registrado com sucesso. Um analista do Departamento de Relações Internacionais retornará em breve.`,
        time: timeString
      };
      
      newTicket.messages.push(autoMsg);

      db.tickets = [newTicket, ...db.tickets];

      // File notifications
      const newNotif = {
        id: `notif-ticket-${Date.now()}`,
        type: 'success',
        title: 'Abertura de Chamado DRI',
        message: `Ticket #[${ticketId.slice(-5)}] sobre "${subject}" aberto e distribuído na comissão avaliadora.`,
        time: 'Agora mesmo',
        read: false,
        category: 'suporte'
      };

      db.notifications = [newNotif, ...db.notifications];

      await writeDb(db);
      res.json({ tickets: db.tickets, notifications: db.notifications });
    } catch (err) {
      res.status(500).json({ error: 'Failed to register support ticket' });
    }
  });

  // Send message inside Ticket (with instant DRI Coordinator feedback replies)
  app.post('/api/tickets/:id/messages', async (req, res) => {
    try {
      const { id } = req.params;
      const { text } = req.body;
      const db = await readDb();

      const ticketIndex = db.tickets.findIndex((t: any) => t.id === id);
      if (ticketIndex === -1) {
        return res.status(404).json({ error: 'Ticket not found' });
      }

      const timeString = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      const studentMsg = {
        id: `msg-st-${Date.now()}`,
        sender: 'student',
        text,
        time: timeString
      };

      db.tickets[ticketIndex].messages.push(studentMsg);

      // Automated custom answer pool depending on question keys or general backup
      const responses = [
        "Anotado, Lucas. Nossa coordenação de graduações já foi alertada sobre a alteração requerida.",
        "Compreendido. Vou encaminhar esse detalhe para anexação oficial na sua pasta escolar do DRI.",
        "Análise correta. Lembre-se que o limite regulamentar do edital exige o envio de arquivos PDF limpos de até 5.0MB.",
        "Excelente! Fique atento às atualizações do painel principal para ver o status homologado."
      ];
      const answer = responses[Math.floor(Math.random() * responses.length)];

      const agentMsg = {
        id: `msg-ag-${Date.now() + 5}`,
        sender: 'agent',
        text: answer,
        time: timeString
      };

      db.tickets[ticketIndex].messages.push(agentMsg);

      await writeDb(db);
      res.json(db.tickets[ticketIndex]);
    } catch (err) {
      res.status(500).json({ error: 'Failed to insert ticket message' });
    }
  });

  // -------------------------------------------------------------
  // Vite Integration & Static Files Serving
  // -------------------------------------------------------------

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Bound explicitly to 0.0.0.0 and port 3000
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[FULL-STACK ENGINE] Backend server initialized at http://localhost:${PORT}`);
  });
}

startServer();
