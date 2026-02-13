-- Core schema and RLS policies
create extension if not exists "uuid-ossp";

create table if not exists profiles (
  id uuid primary key references auth.users(id),
  full_name text,
  avatar_url text,
  is_pro boolean default false,
  created_at timestamptz default now()
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) not null,
  name text,
  industry text,
  locale text default 'en',
  status text default 'preview',
  created_at timestamptz default now()
);

create table if not exists conversations (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) not null,
  role text,
  message jsonb,
  created_at timestamptz default now()
);

create table if not exists business_facts (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) not null,
  key text not null,
  value jsonb,
  created_at timestamptz default now(),
  unique(project_id, key)
);

create table if not exists site_templates (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  name text,
  category text,
  sections jsonb,
  created_at timestamptz default now()
);

create table if not exists builds (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) not null,
  template_id uuid,
  version int default 1,
  status text default 'building',
  preview_url text,
  metadata jsonb,
  created_at timestamptz default now()
);

create table if not exists pages (
  id uuid primary key default gen_random_uuid(),
  build_id uuid references builds(id) not null,
  path text not null,
  sections jsonb,
  created_at timestamptz default now(),
  unique(build_id, path)
);

create table if not exists assets (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) not null,
  type text,
  url text,
  meta jsonb,
  created_at timestamptz default now()
);

create table if not exists domains (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) not null,
  domain text unique,
  provider text,
  status text default 'pending',
  created_at timestamptz default now()
);

create table if not exists analytics_events (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) not null,
  event_type text,
  event_data jsonb,
  created_at timestamptz default now()
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) not null,
  email text,
  name text,
  source text,
  meta jsonb,
  created_at timestamptz default now()
);

create table if not exists blog_posts (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) not null,
  slug text not null,
  title text,
  content jsonb,
  status text default 'draft',
  created_at timestamptz default now(),
  unique(project_id, slug)
);

-- Enable RLS
alter table profiles enable row level security;
alter table projects enable row level security;
alter table conversations enable row level security;
alter table business_facts enable row level security;
alter table site_templates enable row level security;
alter table builds enable row level security;
alter table pages enable row level security;
alter table assets enable row level security;
alter table domains enable row level security;
alter table analytics_events enable row level security;
alter table leads enable row level security;
alter table blog_posts enable row level security;

-- Owner full access policies
create policy "profiles are self" on profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "project owner" on projects
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "conversations by owner" on conversations
  for all using (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()))
  with check (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()));

create policy "facts by owner" on business_facts
  for all using (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()))
  with check (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()));

create policy "builds by owner" on builds
  for all using (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()))
  with check (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()));

create policy "pages owner read" on pages
  for select using (
    exists (select 1 from builds b join projects p on p.id = b.project_id where b.id = build_id and p.owner_id = auth.uid())
  );

-- Public select for pages when build ready/published
create policy "pages public preview" on pages
  for select using (
    exists (
      select 1 from builds b where b.id = build_id and b.status in ('ready','published')
    )
  );

create policy "assets by owner" on assets
  for all using (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()))
  with check (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()));

create policy "domains by owner" on domains
  for all using (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()))
  with check (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()));

create policy "analytics by owner" on analytics_events
  for all using (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()))
  with check (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()));

create policy "leads by owner" on leads
  for all using (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()))
  with check (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()));

create policy "blog by owner" on blog_posts
  for all using (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()))
  with check (exists (select 1 from projects p where p.id = project_id and p.owner_id = auth.uid()));
