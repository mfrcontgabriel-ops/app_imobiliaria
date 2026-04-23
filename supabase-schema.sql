-- Run this in the Supabase SQL Editor

-- Properties table
create table if not exists properties (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  price numeric not null,
  type text not null check (type in ('venda', 'aluguel')),
  category text not null check (category in ('casa', 'apartamento', 'terreno', 'comercial', 'chácara')),
  city text not null,
  neighborhood text not null default '',
  area numeric,
  bedrooms integer,
  bathrooms integer,
  parking integer,
  featured boolean not null default false,
  images text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-update updated_at
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger properties_updated_at
  before update on properties
  for each row execute function update_updated_at();

-- Public read access (RLS)
alter table properties enable row level security;

create policy "Anyone can read properties"
  on properties for select
  using (true);

create policy "Authenticated users can insert"
  on properties for insert
  with check (auth.role() = 'authenticated');

create policy "Authenticated users can update"
  on properties for update
  using (auth.role() = 'authenticated');

create policy "Authenticated users can delete"
  on properties for delete
  using (auth.role() = 'authenticated');

-- Storage bucket for property images
insert into storage.buckets (id, name, public)
values ('property-images', 'property-images', true)
on conflict do nothing;

create policy "Public read images"
  on storage.objects for select
  using (bucket_id = 'property-images');

create policy "Authenticated upload images"
  on storage.objects for insert
  with check (bucket_id = 'property-images' and auth.role() = 'authenticated');

create policy "Authenticated delete images"
  on storage.objects for delete
  using (bucket_id = 'property-images' and auth.role() = 'authenticated');
