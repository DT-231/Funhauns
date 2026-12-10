begin;
create table if not exists public.guides (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  raw text not null,
  version text generated always as (md5(raw)) stored
);
alter table public.guides enable row level security;
revoke all on public.guides from public, anon, authenticated;
grant select, insert, update, delete on public.guides to service_role;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('funhaus-images', 'funhaus-images', true, 299999, array['image/jpeg'])
on conflict (id) do nothing;
commit;
