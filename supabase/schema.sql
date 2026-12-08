-- NEXO DELTA TECH | Esquema inicial do website público e CMS
-- Executar no SQL Editor do Supabase e validar em ambiente de teste.
create extension if not exists pgcrypto;

create table if not exists public.site_content (
  id text primary key,
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(), name text not null check(char_length(name) between 2 and 120),
  email text not null check(char_length(email)<=160), phone text, organization text,
  message text not null check(char_length(message) between 2 and 3000), source text not null default 'website',
  consent boolean not null default false check(consent=true),
  status text not null default 'received' check(status in ('received','in_review','answered','closed')), created_at timestamptz not null default now()
);
create table if not exists public.proposal_requests (
  id uuid primary key default gen_random_uuid(), name text not null check(char_length(name) between 2 and 120),
  email text not null check(char_length(email)<=160), phone text, organization text, interest text,
  message text not null check(char_length(message) between 2 and 3000), source text not null default 'website',
  consent boolean not null default false check(consent=true),
  status text not null default 'received' check(status in ('received','in_review','quoted','accepted','rejected','closed')), created_at timestamptz not null default now()
);
create table if not exists public.internship_interest (
  id uuid primary key default gen_random_uuid(), name text not null check(char_length(name) between 2 and 120),
  email text not null check(char_length(email)<=160), phone text, organization text,
  message text not null check(char_length(message) between 2 and 3000), source text not null default 'website',
  consent boolean not null default false check(consent=true),
  status text not null default 'received' check(status in ('received','in_review','contacted','closed')), created_at timestamptz not null default now()
);

alter table public.site_content enable row level security;
alter table public.contact_messages enable row level security;
alter table public.proposal_requests enable row level security;
alter table public.internship_interest enable row level security;

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content" on public.site_content for select to anon, authenticated using (true);
drop policy if exists "Admins manage site content" on public.site_content;
create policy "Admins manage site content" on public.site_content for all to authenticated
using ((auth.jwt()->'app_metadata'->>'role')='admin') with check ((auth.jwt()->'app_metadata'->>'role')='admin');

drop policy if exists "Public can submit contact messages" on public.contact_messages;
create policy "Public can submit contact messages" on public.contact_messages for insert to anon, authenticated
with check (consent=true and char_length(name) between 2 and 120 and char_length(message) between 2 and 3000);
drop policy if exists "Admins manage contact messages" on public.contact_messages;
create policy "Admins manage contact messages" on public.contact_messages for all to authenticated
using ((auth.jwt()->'app_metadata'->>'role')='admin') with check ((auth.jwt()->'app_metadata'->>'role')='admin');

drop policy if exists "Public can submit proposal requests" on public.proposal_requests;
create policy "Public can submit proposal requests" on public.proposal_requests for insert to anon, authenticated
with check (consent=true and char_length(name) between 2 and 120 and char_length(message) between 2 and 3000);
drop policy if exists "Admins manage proposal requests" on public.proposal_requests;
create policy "Admins manage proposal requests" on public.proposal_requests for all to authenticated
using ((auth.jwt()->'app_metadata'->>'role')='admin') with check ((auth.jwt()->'app_metadata'->>'role')='admin');

drop policy if exists "Public can submit internship interest" on public.internship_interest;
create policy "Public can submit internship interest" on public.internship_interest for insert to anon, authenticated
with check (consent=true and char_length(name) between 2 and 120 and char_length(message) between 2 and 3000);
drop policy if exists "Admins manage internship interest" on public.internship_interest;
create policy "Admins manage internship interest" on public.internship_interest for all to authenticated
using ((auth.jwt()->'app_metadata'->>'role')='admin') with check ((auth.jwt()->'app_metadata'->>'role')='admin');

insert into public.site_content(id,content) values ('homepage', '{
 "legalName":"NEXO DELTA TECH — TECNOLOGIA E SERVISOS, LDA", "nif":"5003617530",
 "phones":["+244 940 982 108","+244 952 103 491"], "email":"info@nexodeltatech.com",
 "location":"Luanda, Angola", "socials":{"facebook":"","instagram":"","linkedin":"","tiktok":"","youtube":""},
 "heroTitle":"Conectamos tecnologia, pessoas e oportunidades.",
 "heroDescription":"Soluções digitais, serviços tecnológicos e inovação para empresas e instituições."
}'::jsonb) on conflict(id) do nothing;

-- Crie o utilizador administrativo em Authentication > Users e atribua app_metadata.role=admin
-- por mecanismo seguro de servidor/administrador. Nunca exponha service_role no frontend.
