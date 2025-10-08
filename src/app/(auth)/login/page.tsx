"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const ADMIN = { email: "admin@bajajpolicy.com", password: "Admin@2024" };
const CLIENT = { email: "client@bajajpolicy.com", password: "Client@2024" };

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, rememberMe }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      router.push(data.redirect || "/");
    } catch (err: any) {
      setError(err.message || "Unexpected error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full relative overflow-hidden" style={{ background: "radial-gradient(1000px 400px at 10% 10%, #dbeafe, transparent), radial-gradient(800px 400px at 90% 20%, #fee2e2, transparent), radial-gradient(700px 400px at 50% 90%, #dcfce7, transparent)" }}>
      <div className="absolute inset-0 backdrop-blur-[2px]" />
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-3xl grid grid-cols-1 gap-4">
          <Card className="bg-white/80 backdrop-blur border-white/40">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-[var(--text-primary)]">Bajaj Policy Papers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-3 mb-4">
                <div className="rounded-lg border border-[var(--border)] p-3 bg-white/70">
                  <div className="text-sm font-semibold mb-1">Admin Credentials</div>
                  <div className="text-xs text-[var(--text-secondary)]">Username: {ADMIN.email}</div>
                  <div className="text-xs text-[var(--text-secondary)]">Password: {ADMIN.password}</div>
                </div>
                <div className="rounded-lg border border-[var(--border)] p-3 bg-white/70">
                  <div className="text-sm font-semibold mb-1">Client Credentials</div>
                  <div className="text-xs text-[var(--text-secondary)]">Username: {CLIENT.email}</div>
                  <div className="text-xs text-[var(--text-secondary)]">Password: {CLIENT.password}</div>
                </div>
              </div>

              {error && (
                <Alert variant="error" className="mb-3 animate-[fadeIn_200ms_ease]">
                  <AlertTitle>Login failed</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <form onSubmit={onSubmit} className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <Input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Password</label>
                  <Input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                    <input
                      type="checkbox"
                      className="accent-[var(--primary)]"
                      checked={rememberMe}
                      onChange={e => setRememberMe(e.target.checked)}
                    />
                    Remember me
                  </label>
                  <Button type="submit" isLoading={loading} className="min-w-28">Sign in</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}


