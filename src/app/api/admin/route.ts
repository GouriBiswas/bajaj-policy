import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getAdminStats, store } from '@/lib/mockData';

const SESSION_COOKIE = 'session-token';

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const user = getSession(token);
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const stats = getAdminStats();
  const clients = store.clients;
  const documents = store.documents;

  return NextResponse.json(
    {
      stats,
      clients,
      documents,
    },
    { status: 200 },
  );
}


