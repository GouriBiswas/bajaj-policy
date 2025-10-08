import { Role } from '@/types';
import { generateId } from './utils';

export const ADMIN_CREDENTIALS = {
  email: 'admin@bajajpolicy.com',
  password: 'Admin@2024',
  role: 'admin' as Role,
};

export const CLIENT_CREDENTIALS = {
  email: 'client@bajajpolicy.com',
  password: 'Client@2024',
  role: 'client' as Role,
};

type Session = {
  token: string;
  user: { id: string; email: string; role: Role };
  expiresAt: number; // epoch ms
};

// Very simple in-memory session store (demo only)
const sessionStore: Map<string, Session> = new Map();

export function validateCredentials(email: string, password: string): {
  id: string;
  email: string;
  role: Role;
} | null {
  const adminMatch =
    email.toLowerCase() === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password;
  const clientMatch =
    email.toLowerCase() === CLIENT_CREDENTIALS.email && password === CLIENT_CREDENTIALS.password;

  if (adminMatch) {
    return { id: 'admin-1', email: ADMIN_CREDENTIALS.email, role: 'admin' };
  }
  if (clientMatch) {
    return { id: 'client-1', email: CLIENT_CREDENTIALS.email, role: 'client' };
  }
  return null;
}

export function createSession(user: { id: string; email: string; role: Role }, ttlMinutes = 60): string {
  const token = generateId('sess');
  const expiresAt = Date.now() + ttlMinutes * 60 * 1000;
  sessionStore.set(token, { token, user, expiresAt });
  return token;
}

export function getSession(token: string | undefined | null): Session['user'] | null {
  if (!token) return null;
  const sess = sessionStore.get(token);
  if (!sess) return null;
  if (Date.now() > sess.expiresAt) {
    sessionStore.delete(token);
    return null;
  }
  return sess.user;
}

export function destroySession(token: string | undefined | null): void {
  if (!token) return;
  sessionStore.delete(token);
}


