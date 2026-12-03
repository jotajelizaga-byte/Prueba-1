-- Ya aplicada en el proyecto Supabase "Prueba 1" el 2026-12-03.
create table public.productos (
  id bigint generated always as identity primary key,
  categoria text not null,
  nombre text not null,
  descripcion text not null default '',
  precio numeric(6,2) not null check (precio >= 0),
  orden int not null default 0
);

create table public.mensajes (
  id bigint generated always as identity primary key,
  nombre text not null check (char_length(trim(nombre)) between 1 and 100),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200),
  mensaje text not null check (char_length(trim(mensaje)) between 1 and 2000),
  fecha timestamptz not null default now()
);

alter table public.productos enable row level security;
alter table public.mensajes enable row level security;

-- La carta es pública; los mensajes solo se pueden insertar (nadie anónimo puede leerlos).
create policy "Carta visible para todos" on public.productos
  for select to anon, authenticated using (true);

create policy "Cualquiera puede enviar un mensaje" on public.mensajes
  for insert to anon, authenticated with check (true);

grant select on public.productos to anon, authenticated;
grant insert on public.mensajes to anon, authenticated;

insert into public.productos (categoria, nombre, descripcion, precio, orden) values
  ('Cafés', 'Café solo', 'Espresso corto e intenso, de tueste natural.', 1.30, 1),
  ('Cafés', 'Café con leche', 'Nuestro espresso con leche cremosa bien caliente.', 1.60, 2),
  ('Cafés', 'Cappuccino', 'Espresso, leche vaporizada y espuma con cacao.', 2.20, 3),
  ('Infusiones', 'Té verde', 'Sencha suave y aromático, servido en tetera.', 1.80, 4),
  ('Repostería', 'Croissant', 'De mantequilla, horneado cada mañana.', 1.50, 5),
  ('Repostería', 'Tarta de zanahoria', 'Casera, con nueces y crema de queso.', 3.20, 6);
