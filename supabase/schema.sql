-- =============================================================================
-- Esquema inicial de base de datos (PostgreSQL / Supabase)
-- Ejecutar en: Supabase Dashboard -> SQL Editor -> New query
-- =============================================================================

-- 1. Perfiles de usuario (vinculados a auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  university_domain text not null,
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

-- 2. Dominios universitarios permitidos (gestionable desde /admin)
create table if not exists public.allowed_domains (
  id serial primary key,
  pattern text not null unique, -- Ej: 'unsa.edu.pe', '*.edu.pe', '*.edu'
  description text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Semilla inicial de dominios permitidos
insert into public.allowed_domains (pattern, description)
values
  ('unsa.edu.pe', 'Universidad Nacional de San Agustín de Arequipa'),
  ('*.edu.pe', 'Universidades e instituciones educativas de Perú'),
  ('*.edu', 'Universidades internacionales con dominio .edu')
on conflict (pattern) do nothing;

-- 3. Cursos
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  code text,
  semester text,
  description text not null default '',
  published boolean not null default false,
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Unidades por curso
create table if not exists public.units (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  order_index int not null default 0
);

-- 5. Temas por unidad
create table if not exists public.topics (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null references public.units(id) on delete cascade,
  slug text not null,
  title text not null,
  summary text not null default '',
  theory_markdown text not null default '',
  lab_key text, -- Ej: 'biseccion', 'newton-raphson', 'grafico-2d', 'simplex', null
  published boolean not null default false,
  order_index int not null default 0,
  unique (unit_id, slug)
);

-- 6. Ejemplos precargados (presets) por tema
create table if not exists public.topic_presets (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references public.topics(id) on delete cascade,
  label text not null,
  difficulty text not null default 'basico' check (difficulty in ('basico', 'intermedio', 'caso_especial')),
  input_json jsonb not null,
  created_at timestamptz not null default now()
);

-- 7. Progreso del estudiante
create table if not exists public.user_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  topic_id uuid not null references public.topics(id) on delete cascade,
  completed boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (user_id, topic_id)
);

-- =============================================================================
-- Trigger: crear perfil automáticamente cuando un estudiante se registra
-- =============================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_domain text;
begin
  v_domain := lower(split_part(new.email, '@', 2));
  insert into public.profiles (id, email, full_name, university_domain, role)
  values (
    new.id,
    lower(new.email),
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    v_domain,
    'student'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Helper para verificar si el usuario autenticado es administrador
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- =============================================================================
-- Seguridad: Row Level Security (RLS)
-- =============================================================================
alter table public.profiles enable row level security;
alter table public.allowed_domains enable row level security;
alter table public.courses enable row level security;
alter table public.units enable row level security;
alter table public.topics enable row level security;
alter table public.topic_presets enable row level security;
alter table public.user_progress enable row level security;

-- Profiles: cada usuario ve su propio perfil; admin ve todos y puede gestionar roles
create policy "Usuarios leen su perfil" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
create policy "Admin actualiza perfiles" on public.profiles
  for update using (public.is_admin());

-- Allowed domains: lectura pública para validación en registro; escritura solo admin
create policy "Lectura de dominios activos" on public.allowed_domains
  for select using (active = true or public.is_admin());
create policy "Admin gestiona dominios" on public.allowed_domains
  for all using (public.is_admin()) with check (public.is_admin());

-- Courses: estudiantes leen publicados; admin CRUD completo
create policy "Lectura de cursos publicados" on public.courses
  for select using (published = true or public.is_admin());
create policy "Admin gestiona cursos" on public.courses
  for all using (public.is_admin()) with check (public.is_admin());

-- Units
create policy "Lectura de unidades" on public.units
  for select using (
    exists (select 1 from public.courses c where c.id = course_id and (c.published = true or public.is_admin()))
  );
create policy "Admin gestiona unidades" on public.units
  for all using (public.is_admin()) with check (public.is_admin());

-- Topics
create policy "Lectura de temas publicados" on public.topics
  for select using (published = true or public.is_admin());
create policy "Admin gestiona temas" on public.topics
  for all using (public.is_admin()) with check (public.is_admin());

-- Presets
create policy "Lectura de ejemplos" on public.topic_presets
  for select using (true);
create policy "Admin gestiona ejemplos" on public.topic_presets
  for all using (public.is_admin()) with check (public.is_admin());

-- Progreso del estudiante
create policy "Estudiante gestiona su propio progreso" on public.user_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- =============================================================================
-- NOTA: Para promover tu propia cuenta a administrador luego de registrarte:
-- update public.profiles set role = 'admin' where email = 'tu-correo@unsa.edu.pe';
-- =============================================================================
