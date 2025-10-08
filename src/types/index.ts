export type Role = 'admin' | 'client';

export interface PolicyDocument {
  id: string;
  name: string;
  url: string;
  type?: string;
  // For admin tracking
  uploadedAt?: Date;
  // For distribution tracking
  sentTo?: string[];
  sentAt?: Date;
}

export interface Query {
  id: string;
  clientId: string;
  question: string;
  answer: string;
  timestamp: Date;
  documentProvided: boolean;
}

export interface Client {
  id: string;
  email: string;
  registeredAt: Date;
  queries: Query[];
  documentsReceived: PolicyDocument[];
  lastActivity: Date;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  document?: PolicyDocument;
}

export interface AdminStats {
  totalClients: number;
  totalQueries: number;
  documentsDistributed: number;
  activeSessions: number;
}


