create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'user' check (role in ('user', 'admin')),
  plan text not null default 'free' check (plan in ('free', 'pro')),
  stripe_customer_id text,
  stripe_subscription_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ideas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  input jsonb not null,
  output jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.saved_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  idea_id uuid not null references public.ideas(id) on delete cascade,
  title text not null,
  content jsonb not null,
  checklist jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_timestamp()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_timestamp on public.profiles;
create trigger profiles_set_timestamp before update on public.profiles
for each row execute function public.set_timestamp();

drop trigger if exists ideas_set_timestamp on public.ideas;
create trigger ideas_set_timestamp before update on public.ideas
for each row execute function public.set_timestamp();

drop trigger if exists saved_plans_set_timestamp on public.saved_plans;
create trigger saved_plans_set_timestamp before update on public.saved_plans
for each row execute function public.set_timestamp();

alter table public.profiles enable row level security;
alter table public.ideas enable row level security;
alter table public.saved_plans enable row level security;

create policy "Users can read own profile" on public.profiles
for select using (auth.uid() = id);

create policy "Users can update own profile" on public.profiles
for update using (auth.uid() = id);

create policy "Users can insert own profile" on public.profiles
for insert with check (auth.uid() = id);

create policy "Users can manage own ideas" on public.ideas
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own plans" on public.saved_plans
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Dropshipping ProfitPilot CRM schema. Monetary values are stored in paise/cents-compatible numeric major units for INR-friendly reporting.
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.business_settings (
  business_id uuid primary key references public.businesses(id) on delete cascade,
  currency text not null default 'INR',
  timezone text not null default 'Asia/Kolkata',
  monthly_profit_target numeric(14,2) not null default 500000,
  reinvestment_pct numeric(5,2) not null default 50,
  growth_reserve_pct numeric(5,2) not null default 20,
  emergency_reserve_pct numeric(5,2) not null default 10,
  owner_profit_pct numeric(5,2) not null default 20,
  winner_min_roas numeric(8,2) not null default 2.5,
  winner_max_cac numeric(14,2) not null default 450,
  winner_min_orders integer not null default 30,
  winner_max_refund_rate numeric(5,4) not null default 0.05,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint allocation_total_100 check (reinvestment_pct + growth_reserve_pct + emergency_reserve_pct + owner_profit_pct = 100)
);

create table if not exists public.financial_periods (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  period_start date not null,
  period_end date not null,
  status text not null default 'open' check (status in ('open','closed')),
  closed_at timestamptz,
  reopened_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (business_id, period_start)
);

create table if not exists public.suppliers (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, name text not null, email text, phone text, notes text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.products (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, supplier_id uuid references public.suppliers(id), name text not null, sku text not null, supplier_cost numeric(14,2) not null default 0, selling_price numeric(14,2) not null default 0, shipping_cost numeric(14,2) not null default 0, payment_fee numeric(14,2) not null default 0, advertising_allocation numeric(14,2) not null default 0, refund_rate numeric(5,4) not null default 0, status text not null default 'Research' check (status in ('Research','Testing','Winner','Scaling','Losing','Discontinued')), created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique (business_id, sku));
create table if not exists public.customers (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, name text not null, email text, phone text, status text not null default 'New' check (status in ('New','Returning','VIP','Inactive')), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.orders (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, customer_id uuid references public.customers(id), external_source text, external_id text, order_number text not null, order_date timestamptz not null, sales_channel text not null default 'Website', subtotal numeric(14,2) not null default 0, discount numeric(14,2) not null default 0, shipping_revenue numeric(14,2) not null default 0, total numeric(14,2) not null default 0, payment_status text not null default 'Pending', refund_status text not null default 'None', order_status text not null default 'Pending' check (order_status in ('Pending','Processing','Shipped','Delivered','Cancelled','Refunded')), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.order_items (id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete cascade, product_id uuid references public.products(id), quantity integer not null default 1, selling_price numeric(14,2) not null, product_cost numeric(14,2) not null default 0, shipping_cost numeric(14,2) not null default 0, payment_fee numeric(14,2) not null default 0, ad_allocation numeric(14,2) not null default 0, refund_amount numeric(14,2) not null default 0, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.expense_categories (id uuid primary key default gen_random_uuid(), business_id uuid references public.businesses(id) on delete cascade, parent text not null, name text not null, created_at timestamptz not null default now());
create table if not exists public.advertising_campaigns (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, product_id uuid references public.products(id), name text not null, platform text not null check (platform in ('Meta','Google','TikTok','YouTube','Influencer','Other')), start_date date, end_date date, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.expenses (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, category_id uuid references public.expense_categories(id), product_id uuid references public.products(id), campaign_id uuid references public.advertising_campaigns(id), expense_date date not null, amount numeric(14,2) not null, vendor text, notes text, receipt_url text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.ad_spend (id uuid primary key default gen_random_uuid(), campaign_id uuid not null references public.advertising_campaigns(id) on delete cascade, spend_date date not null, spend numeric(14,2) not null default 0, impressions integer not null default 0, clicks integer not null default 0, orders integer not null default 0, revenue numeric(14,2) not null default 0, new_customers integer not null default 0, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.investments (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, investment_date date not null, amount numeric(14,2) not null, source text, notes text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.capital_transactions (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, transaction_date date not null, type text not null check (type in ('investment','revenue','expense','reinvestment','reserve','owner_withdrawal','adjustment')), amount numeric(14,2) not null, notes text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.profit_allocations (id uuid primary key default gen_random_uuid(), period_id uuid not null references public.financial_periods(id) on delete cascade, reinvestment_amount numeric(14,2) not null default 0, growth_reserve_amount numeric(14,2) not null default 0, emergency_reserve_amount numeric(14,2) not null default 0, owner_profit_amount numeric(14,2) not null default 0, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.reinvestments (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, planned_amount numeric(14,2) not null default 0, actual_amount numeric(14,2) not null default 0, destination text not null, status text not null default 'planned', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.reserves (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, reserve_type text not null, amount numeric(14,2) not null, notes text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.owner_withdrawals (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, withdrawal_date date not null, amount numeric(14,2) not null, notes text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.goals (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, metric text not null, target_amount numeric(14,2) not null, target_date date, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.forecasts (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, forecast_month date not null, expected_revenue numeric(14,2) not null, expected_net_profit numeric(14,2) not null, assumptions jsonb not null default '{}'::jsonb, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.notifications (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, severity text not null check (severity in ('info','success','warning','critical')), title text not null, message text not null, read_at timestamptz, created_at timestamptz not null default now());
create table if not exists public.integrations (id uuid primary key default gen_random_uuid(), business_id uuid not null references public.businesses(id) on delete cascade, provider text not null, status text not null default 'disconnected', credentials jsonb, settings jsonb not null default '{}'::jsonb, created_at timestamptz not null default now(), updated_at timestamptz not null default now());

alter table public.businesses enable row level security; alter table public.business_settings enable row level security; alter table public.financial_periods enable row level security; alter table public.suppliers enable row level security; alter table public.products enable row level security; alter table public.customers enable row level security; alter table public.orders enable row level security; alter table public.order_items enable row level security; alter table public.expense_categories enable row level security; alter table public.expenses enable row level security; alter table public.advertising_campaigns enable row level security; alter table public.ad_spend enable row level security; alter table public.investments enable row level security; alter table public.capital_transactions enable row level security; alter table public.profit_allocations enable row level security; alter table public.reinvestments enable row level security; alter table public.reserves enable row level security; alter table public.owner_withdrawals enable row level security; alter table public.goals enable row level security; alter table public.forecasts enable row level security; alter table public.notifications enable row level security; alter table public.integrations enable row level security;

create or replace function public.user_owns_business(target_business_id uuid) returns boolean language sql stable security definer as $$ select exists (select 1 from public.businesses b where b.id = target_business_id and b.owner_id = auth.uid()) $$;

create policy "Users manage own businesses" on public.businesses for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "Users manage own business settings" on public.business_settings for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own financial periods" on public.financial_periods for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own suppliers" on public.suppliers for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own products" on public.products for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own customers" on public.customers for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own orders" on public.orders for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own categories" on public.expense_categories for all using (business_id is null or public.user_owns_business(business_id)) with check (business_id is null or public.user_owns_business(business_id));
create policy "Users manage own expenses" on public.expenses for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own campaigns" on public.advertising_campaigns for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own investments" on public.investments for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own capital" on public.capital_transactions for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own reinvestments" on public.reinvestments for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own reserves" on public.reserves for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own withdrawals" on public.owner_withdrawals for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own goals" on public.goals for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own forecasts" on public.forecasts for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own notifications" on public.notifications for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
create policy "Users manage own integrations" on public.integrations for all using (public.user_owns_business(business_id)) with check (public.user_owns_business(business_id));
