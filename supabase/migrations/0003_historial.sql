create table if not exists public.historial (id uuid primary key default gen_random_uuid(), nota text, created_at timestamptz default now());
alter table public.historial enable row level security;
create policy "historial anon insert" on public.historial for insert to anon with check (true);
