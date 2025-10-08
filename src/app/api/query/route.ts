import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { generateMockAnswer, getPolicyDocument } from '@/lib/aiService';
import { logClientActivity, recordDocumentSent } from '@/lib/mockData';

const SESSION_COOKIE = 'session-token';

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get(SESSION_COOKIE)?.value;
    const user = getSession(token);
    if (!user || user.role !== 'client') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const { question } = await req.json();
    if (!question || typeof question !== 'string') {
      return NextResponse.json({ error: 'Invalid question' }, { status: 400 });
    }

    const answer = generateMockAnswer(question);
    const document = getPolicyDocument();

    // store activity
    logClientActivity({
      clientId: user.id,
      query: question,
      answer,
      documentProvided: true,
      document,
    });

    recordDocumentSent(document, user.email);

    return NextResponse.json(
      {
        answer,
        document,
        timestamp: new Date().toISOString(),
      },
      { status: 200 },
    );
  } catch (e) {
    return NextResponse.json({ error: 'Unexpected error' }, { status: 500 });
  }
}


