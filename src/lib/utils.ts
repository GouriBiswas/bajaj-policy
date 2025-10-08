export function generateId(prefix: string = 'id'): string {
  const random = typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? (crypto as any).randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);
  return `${prefix}-${random}`;
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function isActive(lastActivity: Date, windowMs: number = 5 * 60 * 1000): boolean {
  const last = new Date(lastActivity).getTime();
  return Date.now() - last <= windowMs;
}

export function formatDate(date: Date | string | number): string {
  const d = new Date(date);
  return d.toLocaleString(undefined, {
    year: 'numeric', month: 'short', day: '2-digit',
    hour: '2-digit', minute: '2-digit'
  });
}


