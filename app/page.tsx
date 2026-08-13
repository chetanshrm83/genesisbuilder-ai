import Link from "next/link";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <section className="mx-auto flex min-h-[80vh] max-w-6xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 rounded-full bg-emerald-500/20 px-4 py-2 text-sm text-emerald-200">Dropshipping Financial Operating System</p>
        <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">Know revenue, expenses, profit, capital, and your ₹5L/month goal.</h1>
        <p className="mt-6 max-w-3xl text-lg text-slate-300">ProfitPilot CRM combines orders, products, ad campaigns, expenses, reinvestment, reserves, and owner withdrawals into a modern SaaS dashboard built for dropshipping operators.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/dashboard" className="rounded-lg bg-brand-500 px-6 py-3 font-semibold text-white hover:bg-brand-600">Open demo dashboard</Link>
          <Link href="/auth" className="rounded-lg border border-slate-600 px-6 py-3 font-semibold text-slate-100 hover:bg-slate-800">Sign in</Link>
        </div>
      </section>
    </main>
  );
}
