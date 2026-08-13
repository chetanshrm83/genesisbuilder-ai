import { Navbar } from "@/components/Navbar";
import {
  allocationDefaults,
  calculateFinancials,
  campaignProfit,
  demoCampaigns,
  demoExpenseBreakdown,
  demoMonthly,
  demoProducts,
  formatINR,
  formatPercent,
  productProfit,
  profitTarget
} from "@/lib/financial";

const navItems = [
  "Dashboard", "Orders", "Products", "Customers", "Advertising", "Revenue", "Expenses", "Profit & Loss", "Reinvestment", "Business Capital", "Reserves", "Reports", "Forecast", "Goals", "Settings"
];

function change(current: number, previous: number) {
  if (!previous) return "0.0%";
  return `${((current - previous) / previous * 100).toFixed(1)}%`;
}

function Bar({ value, max, tone = "bg-emerald-500" }: { value: number; max: number; tone?: string }) {
  return <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800"><div className={`h-2 rounded-full ${tone}`} style={{ width: `${Math.min(100, (value / max) * 100)}%` }} /></div>;
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"><h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{title}</h2>{children}</section>;
}

export default function DashboardPage() {
  const current = demoMonthly[demoMonthly.length - 1];
  const previous = demoMonthly[demoMonthly.length - 2];
  const currentCalc = calculateFinancials(current);
  const previousCalc = calculateFinancials(previous);
  const achieved = currentCalc.netProfit / profitTarget;
  const remaining = Math.max(0, profitTarget - currentCalc.netProfit);
  const projected = currentCalc.netProfit * 1.12;
  const requiredRevenue = currentCalc.netMargin > 0 ? profitTarget / currentCalc.netMargin : profitTarget;
  const reinvestment = currentCalc.netProfit * 0.5;
  const reserves = currentCalc.netProfit * 0.3;
  const ownerProfit = currentCalc.netProfit * 0.2;
  const growthRate = (current.revenue - previous.revenue) / previous.revenue;
  const expectedRevenue = current.revenue * (1 + growthRate);
  const expectedNetProfit = expectedRevenue * currentCalc.netMargin;
  const monthsToGoal = expectedNetProfit >= profitTarget ? 1 : Math.ceil(Math.log(profitTarget / currentCalc.netProfit) / Math.log(1 + Math.max(growthRate, 0.01)));

  const kpis = [
    ["Current Month Revenue", formatINR(current.revenue), change(current.revenue, previous.revenue), "Total sales generated; revenue is not profit."],
    ["Total Expenses", formatINR(currentCalc.totalExpenses), change(currentCalc.totalExpenses, previousCalc.totalExpenses), "Product, fulfillment, ad, payment, operating and other costs."],
    ["Gross Profit", formatINR(currentCalc.grossProfit), change(currentCalc.grossProfit, previousCalc.grossProfit), "Revenue minus product cost and shipping/fulfillment."],
    ["Net Profit", formatINR(currentCalc.netProfit), change(currentCalc.netProfit, previousCalc.netProfit), "Contribution profit minus operating expenses and other business costs."],
    ["Net Margin", formatPercent(currentCalc.netMargin), change(currentCalc.netMargin, previousCalc.netMargin), "Net profit divided by revenue."],
    ["Advertising Spend", formatINR(current.advertising), change(current.advertising, previous.advertising), "All paid acquisition spend."],
    ["Orders", current.orders.toLocaleString("en-IN"), change(current.orders, previous.orders), "Completed, pending and refunded order volume."],
    ["Average Order Value", formatINR(currentCalc.aov), change(currentCalc.aov, previousCalc.aov), "Revenue divided by orders."],
    ["ROAS", `${currentCalc.roas.toFixed(2)}x`, change(currentCalc.roas, previousCalc.roas), "Revenue divided by ad spend."],
    ["CAC", formatINR(currentCalc.cac), change(currentCalc.cac, previousCalc.cac), "Ad spend divided by new customers."],
    ["Refund Rate", formatPercent(currentCalc.refundRate), change(currentCalc.refundRate, previousCalc.refundRate), "Refunds divided by orders."],
    ["Available Capital", formatINR(current.capital), change(current.capital, previous.capital), "Cash available for growth; cash balance is not profit."]
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <div className="mx-auto flex max-w-[1500px] gap-6 px-4 py-6 lg:px-6">
        <aside className="hidden w-64 shrink-0 rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:block">
          <p className="mb-4 rounded-2xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">Dropship Profit OS<br /><span className="font-normal">Demo data enabled</span></p>
          <nav className="space-y-1">{navItems.map((item) => <a className={`block rounded-xl px-3 py-2 text-sm ${item === "Dashboard" ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`} key={item}>{item}</a>)}</nav>
        </aside>

        <section className="min-w-0 flex-1 space-y-6">
          <div className="rounded-3xl bg-gradient-to-r from-slate-950 via-indigo-950 to-emerald-900 p-6 text-white shadow-xl">
            <p className="text-sm text-emerald-200">Business Overview • August 2026 • INR ₹</p>
            <h1 className="mt-2 text-3xl font-bold md:text-5xl">Financial command center for ₹5L/month net profit.</h1>
            <p className="mt-3 max-w-3xl text-slate-300">Real operating metrics separate revenue, gross profit, contribution profit, net profit, and capital so you know what to scale, reserve, reinvest, or withdraw.</p>
          </div>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{kpis.map(([label, value, delta, tip]) => <div key={label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="flex items-start justify-between gap-3"><p className="text-sm text-slate-500">{label}</p><span title={tip} className="rounded-full bg-slate-100 px-2 text-xs dark:bg-slate-800">?</span></div><p className="mt-3 text-2xl font-bold">{value}</p><p className={`mt-1 text-sm ${String(delta).startsWith("-") ? "text-red-500" : "text-emerald-500"}`}>{String(delta).startsWith("-") ? "↓" : "↑"} {delta} vs previous month</p></div>)}</section>

          <section className="grid gap-6 xl:grid-cols-[1.1fr_.9fr]">
            <Card title="₹5,00,000 Profit Goal Tracker"><div className="mt-4 flex flex-wrap items-end justify-between gap-4"><div><p className="text-4xl font-black">{formatINR(currentCalc.netProfit)} / {formatINR(profitTarget)}</p><p className="mt-1 text-emerald-600 dark:text-emerald-300">{formatPercent(achieved)} achieved • {formatINR(remaining)} remaining</p></div><div className="text-right text-sm text-slate-500"><p>Projected month-end: <b>{formatINR(projected)}</b></p><p>Required daily profit: <b>{formatINR(profitTarget / 30)}</b></p><p>Required revenue at current margin: <b>{formatINR(requiredRevenue)}</b></p></div></div><div className="mt-5"><Bar value={currentCalc.netProfit} max={profitTarget} /></div></Card>
            <Card title="Profit Allocation"><div className="mt-4 space-y-3">{allocationDefaults.map((row) => <div key={row.name}><div className="mb-1 flex justify-between text-sm"><span>{row.name}</span><b>{row.percentage}% • {formatINR(currentCalc.netProfit * row.percentage / 100)}</b></div><Bar value={row.percentage} max={100} tone="bg-indigo-500" /></div>)}</div><p className="mt-3 text-xs text-slate-500">Percentages are validated to total 100% in business settings.</p></Card>
          </section>

          <section className="grid gap-6 xl:grid-cols-3"><Card title="Revenue vs Net Profit Trend"><div className="mt-4 flex h-64 items-end gap-2">{demoMonthly.map((m) => { const c = calculateFinancials(m); return <div key={m.month} className="flex flex-1 flex-col items-center gap-1"><div className="flex h-52 items-end gap-1"><div className="w-3 rounded-t bg-indigo-400" style={{height: `${m.revenue / 3000000 * 100}%`}}/><div className="w-3 rounded-t bg-emerald-500" style={{height: `${Math.max(6, c.netProfit / 700000 * 100)}%`}}/></div><span className="text-[10px] text-slate-500">{m.month.split(" ")[0]}</span></div>})}</div></Card><Card title="Expense Breakdown"><div className="mt-4 space-y-3">{demoExpenseBreakdown.map((e) => <div key={e.category}><div className="mb-1 flex justify-between text-sm"><span>{e.category}</span><b>{formatINR(e.amount)}</b></div><Bar value={e.amount} max={948000} tone="bg-amber-500" /></div>)}</div></Card><Card title="Money Flow"><ol className="mt-4 space-y-3 text-sm">{["Investment", "Business Capital", "Expenses", "Revenue", "Gross Profit", "Net Profit", "Allocation"].map((s, i) => <li key={s} className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-800"><b>{i + 1}. {s}</b></li>)}</ol></Card></section>

          <section className="grid gap-6 xl:grid-cols-2"><Card title="Top Product Profitability"> <div className="mt-4 overflow-auto"><table className="w-full text-left text-sm"><thead className="text-slate-500"><tr><th className="py-2">Product</th><th>Orders</th><th>Revenue</th><th>Net Profit</th><th>Status</th></tr></thead><tbody>{demoProducts.map((p) => { const pp = productProfit(p); return <tr className="border-t border-slate-100 dark:border-slate-800" key={p.sku}><td className="py-3 font-medium">{p.name}<br/><span className="text-xs text-slate-500">{p.sku} • {p.supplier}</span></td><td>{p.orders}</td><td>{formatINR(p.revenue)}</td><td className={pp.netProfit > 0 ? "text-emerald-600" : "text-red-500"}>{formatINR(pp.netProfit)}</td><td><span className="rounded-full bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800">{p.status}</span></td></tr>})}</tbody></table></div></Card><Card title="Campaign Profitability"> <div className="mt-4 overflow-auto"><table className="w-full text-left text-sm"><thead className="text-slate-500"><tr><th className="py-2">Campaign</th><th>Spend</th><th>ROAS</th><th>CAC</th><th>Profit</th></tr></thead><tbody>{demoCampaigns.map((c) => { const cp = campaignProfit(c); return <tr className="border-t border-slate-100 dark:border-slate-800" key={c.name}><td className="py-3 font-medium">{c.name}<br/><span className="text-xs text-slate-500">{c.platform} • {c.product}</span></td><td>{formatINR(c.spend)}</td><td>{cp.roas.toFixed(2)}x</td><td>{formatINR(cp.cac)}</td><td className={cp.profit > 0 ? "text-emerald-600" : "text-red-500"}>{formatINR(cp.profit)}</td></tr>})}</tbody></table></div></Card></section>

          <section className="grid gap-6 xl:grid-cols-3"><Card title="Forecast"><p className="mt-4 text-3xl font-bold">{formatINR(expectedNetProfit)}</p><p className="text-sm text-slate-500">Estimated next-month net profit from {formatPercent(growthRate)} revenue growth and current margin.</p><p className="mt-3 rounded-2xl bg-indigo-50 p-3 text-sm text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200">Projected to reach ₹5 lakh monthly profit in approximately {monthsToGoal} month(s).</p></Card><Card title="Reinvestment Planner"><p className="mt-4 text-3xl font-bold">{formatINR(reinvestment)}</p><p className="text-sm text-slate-500">Available reinvestment capital. If reinvested, {formatPercent((current.capital - reinvestment) / current.capital)} of business capital remains.</p></Card><Card title="ProfitPilot Alerts"><div className="mt-4 space-y-3 text-sm"><p>🟢 Goal Alert: You reached {formatPercent(achieved)} of the ₹5 lakh target.</p><p>🟢 Winner Alert: AeroBlend generated the strongest product profit this month.</p><p>🟡 Ad Alert: Keep Meta scaling only while ROAS stays above target.</p></div></Card></section>

          <Card title="Home Dashboard Summary"><p className="mt-4 text-lg"><b>Revenue:</b> {formatINR(current.revenue)} • <b>Expenses:</b> {formatINR(currentCalc.totalExpenses)} • <b>Net Profit:</b> {formatINR(currentCalc.netProfit)} • <b>Net Margin:</b> {formatPercent(currentCalc.netMargin)} • <b>Reinvestment:</b> {formatINR(reinvestment)} • <b>Reserve:</b> {formatINR(reserves)} • <b>Owner Profit:</b> {formatINR(ownerProfit)} • <b>₹5L Goal:</b> {formatPercent(achieved)} achieved.</p><p className="mt-3 rounded-2xl bg-emerald-50 p-4 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"><b>Recommendation:</b> Business is performing above target. Consider increasing advertising on your top 2 profitable products while maintaining your reserve.</p></Card>
        </section>
      </div>
    </main>
  );
}
