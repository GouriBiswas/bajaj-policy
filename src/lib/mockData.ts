import { Client, PolicyDocument, Query, AdminStats } from '@/types';
import { generateId, isActive } from './utils';

export const initialMockData: { clients: Client[]; documents: PolicyDocument[] } = {
  clients: [
    {
      id: 'client-1',
      email: 'client@bajajpolicy.com',
      registeredAt: new Date('2024-01-10'),
      queries: [
        {
          id: 'query-1',
          clientId: 'client-1',
          question: 'What is the grace period for premium payment?',
          answer:
            'The Grace Period for payment of the premium shall be thirty days...',
          timestamp: new Date('2024-01-15T10:30:00'),
          documentProvided: true,
        },
      ],
      documentsReceived: [
        {
          id: 'doc-1',
          name: 'National Parivar Mediclaim Plus Policy',
          url: 'https://hackrx.blob.core.windows.net/assets/policy.pdf',
          sentAt: new Date('2024-01-15T10:30:00'),
        },
      ],
      lastActivity: new Date(),
    },
    {
      id: 'client-2',
      email: 'rajesh.kumar@example.com',
      registeredAt: new Date('2024-02-01'),
      queries: [
        {
          id: 'query-2',
          clientId: 'client-2',
          question: 'Does this policy cover maternity expenses?',
          answer:
            'Yes, maternity expenses are covered after 24 months of continuous coverage...',
          timestamp: new Date('2024-02-05T14:20:00'),
          documentProvided: true,
        },
      ],
      documentsReceived: [
        {
          id: 'doc-1',
          name: 'National Parivar Mediclaim Plus Policy',
          url: 'https://hackrx.blob.core.windows.net/assets/policy.pdf',
          sentAt: new Date('2024-02-05T14:20:00'),
        },
      ],
      lastActivity: new Date('2024-02-05T14:20:00'),
    },
  ],
  documents: [
    {
      id: 'doc-1',
      name: 'National Parivar Mediclaim Plus Policy',
      url: 'https://hackrx.blob.core.windows.net/assets/policy.pdf',
      type: 'application/pdf',
      uploadedAt: new Date('2024-01-01'),
    },
  ],
};

// In-memory store for demo (mutable)
export const store: { clients: Client[]; documents: PolicyDocument[] } = {
  clients: JSON.parse(JSON.stringify(initialMockData.clients, (_k, v) => v)),
  documents: JSON.parse(JSON.stringify(initialMockData.documents, (_k, v) => v)),
};

export function findClientByEmail(email: string): Client | undefined {
  return store.clients.find(c => c.email.toLowerCase() === email.toLowerCase());
}

export function logClientActivity(params: {
  clientId: string;
  query: string;
  answer: string;
  documentProvided: boolean;
  document?: PolicyDocument;
}): Query {
  const client = store.clients.find(c => c.id === params.clientId);
  if (!client) throw new Error('Client not found');
  const q: Query = {
    id: generateId('q'),
    clientId: client.id,
    question: params.query,
    answer: params.answer,
    timestamp: new Date(),
    documentProvided: params.documentProvided,
  };
  client.queries.push(q);
  client.lastActivity = new Date();
  if (params.document) {
    client.documentsReceived.push({ ...params.document, sentAt: new Date() });
  }
  return q;
}

export function recordDocumentSent(document: PolicyDocument, clientEmail: string): void {
  const doc = store.documents.find(d => d.id === document.id || d.url === document.url);
  if (doc) {
    doc.sentTo = doc.sentTo || [];
    if (!doc.sentTo.includes(clientEmail)) doc.sentTo.push(clientEmail);
    doc.sentAt = new Date();
  } else {
    store.documents.push({ ...document, sentTo: [clientEmail], sentAt: new Date() });
  }
}

export function getAdminStats(): AdminStats {
  const totalClients = store.clients.length;
  const totalQueries = store.clients.reduce((sum, c) => sum + c.queries.length, 0);
  const documentsDistributed = store.clients.reduce(
    (sum, c) => sum + c.documentsReceived.length,
    0,
  );
  const activeSessions = store.clients.filter(c => isActive(c.lastActivity)).length;
  return { totalClients, totalQueries, documentsDistributed, activeSessions };
}


