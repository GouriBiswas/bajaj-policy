"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockPolicyQuestions, generateMockAnswer, getPolicyDocument } from "@/lib/aiService";
import { Message } from "@/types";

export default function ClientDashboard() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  async function submit(q: string) {
    if (!q.trim()) return;
    setMessages(prev => [
      ...prev,
      { id: crypto.randomUUID(), role: "user", content: q, timestamp: new Date() },
    ]);
    setQuestion("");
    setIsTyping(true);
    const res = await fetch("/api/query", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q }) });
    const data = await res.json();
    setIsTyping(false);
    setMessages(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.answer,
        timestamp: new Date(data.timestamp),
        document: data.document,
      },
    ]);
  }

  return (
    <div className="min-h-screen p-4 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold">Client Assistant</h1>
        <form action="/api/auth" method="post" onSubmit={async (e) => { e.preventDefault(); await fetch('/api/auth', { method: 'DELETE' }); location.href = '/'; }}>
          <Button type="submit" variant="outline">Logout</Button>
        </form>
      </div>
      <div className="grid md:grid-cols-[2fr_1fr] gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Conversation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
              {messages.map(m => (
                <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`rounded-2xl px-3 py-2 max-w-[80%] shadow ${m.role === 'user' ? 'bg-[var(--primary)] text-white' : 'bg-white border border-[var(--border)]'}`}>
                    <div className="whitespace-pre-wrap text-sm">{m.content}</div>
                    {m.document && (
                      <div className="mt-2 text-xs">
                        <a className="underline" href={m.document.url} target="_blank">{m.document.name}</a>
                      </div>
                    )}
                    <div className="mt-1 text-[10px] opacity-60">{new Date(m.timestamp).toLocaleTimeString()}</div>
                  </div>
                </div>
              ))}
              {isTyping && <div className="text-sm text-[var(--text-secondary)]">AI is typing…</div>}
              <div ref={endRef} />
            </div>
            <div className="mt-3 flex gap-2">
              <Input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask a question about your policy" />
              <Button onClick={() => submit(question)}>Ask</Button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {mockPolicyQuestions.map(q => (
                <button key={q} onClick={() => submit(q)} className="text-xs rounded-full border border-[var(--border)] px-3 py-1 hover:bg-slate-50">{q}</button>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-[var(--text-secondary)]">Documents shared in conversation appear with each message.</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


