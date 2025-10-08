"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
  const [data, setData] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const res = await fetch('/api/admin');
        if (!res.ok) throw new Error('Failed to load');
        const json = await res.json();
        if (alive) {
          setData(json);
          setError(null);
          setLoading(false);
        }
      } catch (e: any) {
        if (alive) {
          setError(e.message || 'Error');
          setLoading(false);
        }
      }
    }
    load();
    const id = setInterval(load, 5000);
    return () => { alive = false; clearInterval(id); };
  }, []);

  return (
    <div className="min-h-screen p-4 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold">Admin Dashboard</h1>
        <form action="/api/auth" method="post" onSubmit={async (e) => { e.preventDefault(); await fetch('/api/auth', { method: 'DELETE' }); location.href = '/'; }}>
          <Button type="submit" variant="outline">Logout</Button>
        </form>
      </div>
      {error && <div className="text-[var(--error)]">{error}</div>}
      {loading && <div>Loading…</div>}
      {data && (
        <div className="grid md:grid-cols-4 gap-3 mb-4">
          <StatCard title="Total Clients" value={data.stats.totalClients} />
          <StatCard title="Total Queries" value={data.stats.totalQueries} />
          <StatCard title="Documents Distributed" value={data.stats.documentsDistributed} />
          <StatCard title="Active Sessions" value={data.stats.activeSessions} />
        </div>
      )}
      {data && (
        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <CardHeader><CardTitle>Clients</CardTitle></CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left border-b">
                      <th className="py-2 pr-2">Email</th>
                      <th className="py-2 pr-2">Registered</th>
                      <th className="py-2 pr-2">Queries</th>
                      <th className="py-2 pr-2">Documents</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.clients.map((c: any) => (
                      <tr key={c.id} className="border-b last:border-0">
                        <td className="py-2 pr-2">{c.email}</td>
                        <td className="py-2 pr-2">{new Date(c.registeredAt).toLocaleDateString()}</td>
                        <td className="py-2 pr-2">{c.queries.length}</td>
                        <td className="py-2 pr-2">{c.documentsReceived.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Documents</CardTitle></CardHeader>
            <CardContent>
              <ul className="text-sm">
                {data.documents.map((d: any) => (
                  <li key={d.id} className="py-2 border-b last:border-0">
                    <div className="font-medium">{d.name}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{d.url}</div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm text-[var(--text-secondary)]">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}


