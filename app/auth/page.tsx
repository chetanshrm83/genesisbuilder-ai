"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";
import { Navbar } from "@/components/Navbar";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [businessName, setBusinessName] = useState("Demo Dropship Studio");
  const [monthlyTarget, setMonthlyTarget] = useState("500000");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const supabase = createClient();

    const result =
      mode === "signup"
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });

    if (result.error) {
      setError(result.error.message);
      return;
    }

    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData.session?.access_token;
    if (token) {
      await fetch("/api/profile/init", { method: "POST", headers: { Authorization: `Bearer ${token}` } });
    }

    router.push("/dashboard");
  }

  async function signInWithGoogle() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/dashboard` } });
  }

  async function resetPassword() {
    if (!email) {
      setError("Enter your email first, then request a password reset.");
      return;
    }
    const supabase = createClient();
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/auth` });
    setError(resetError ? resetError.message : "Password reset email sent if the account exists.");
  }

  return (
    <main>
      <Navbar />
      <section className="mx-auto mt-12 max-w-md px-6">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-8">
          <h1 className="text-2xl font-bold">{mode === "signup" ? "Create your ProfitPilot account" : "Welcome back"}</h1>
          <p className="mt-2 text-slate-300">Set up your dropshipping business profile, INR currency, time zone, and ₹5,00,000 monthly net profit target.</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-md border border-slate-700 bg-white px-3 py-2" />
            {mode === "signup" ? (
              <>
                <input required value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="Business name" className="w-full rounded-md border border-slate-700 bg-white px-3 py-2" />
                <select className="w-full rounded-md border border-slate-700 bg-white px-3 py-2" defaultValue="INR"><option value="INR">INR ₹</option></select>
                <select className="w-full rounded-md border border-slate-700 bg-white px-3 py-2" defaultValue="Asia/Kolkata"><option value="Asia/Kolkata">Asia/Kolkata</option><option value="Etc/UTC">UTC</option></select>
                <input required type="number" value={monthlyTarget} onChange={(e) => setMonthlyTarget(e.target.value)} placeholder="Monthly net profit target" className="w-full rounded-md border border-slate-700 bg-white px-3 py-2" />
              </>
            ) : null}
            <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded-md border border-slate-700 bg-white px-3 py-2" />
            {error ? <p className="text-sm text-red-400">{error}</p> : null}
            <button className="w-full rounded-md bg-brand-500 py-2 font-semibold text-white hover:bg-brand-600">{mode === "signup" ? "Sign up" : "Login"}</button>
          </form>
          <button onClick={signInWithGoogle} className="mt-3 w-full rounded-md border border-slate-700 py-2 text-sm font-semibold hover:bg-slate-800">Continue with Google</button>
          <button onClick={resetPassword} className="mt-3 text-sm text-slate-300 hover:text-white">Forgot password?</button>
          <button onClick={() => setMode(mode === "signup" ? "login" : "signup")} className="mt-4 text-sm text-indigo-300 hover:text-indigo-200">
            {mode === "signup" ? "Already have an account? Login" : "Need an account? Sign up"}
          </button>
        </div>
      </section>
    </main>
  );
}
