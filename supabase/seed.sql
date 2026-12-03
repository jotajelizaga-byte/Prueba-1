-- Reinicia los datos de ejemplo en Supabase.
-- Ejecútalo en Supabase → SQL Editor. Borra TODOS los mensajes recibidos
-- y deja la carta con los 6 productos de ejemplo.
begin;

truncate table public.mensajes restart identity;
truncate table public.productos restart identity;

insert into public.productos (categoria, nombre, descripcion, precio, orden) values
  ('Cafés', 'Café solo', 'Espresso corto e intenso, de tueste natural.', 1.30, 1),
  ('Cafés', 'Café con leche', 'Nuestro espresso con leche cremosa bien caliente.', 1.60, 2),
  ('Cafés', 'Cappuccino', 'Espresso, leche vaporizada y espuma con cacao.', 2.20, 3),
  ('Infusiones', 'Té verde', 'Sencha suave y aromático, servido en tetera.', 1.80, 4),
  ('Repostería', 'Croissant', 'De mantequilla, horneado cada mañana.', 1.50, 5),
  ('Repostería', 'Tarta de zanahoria', 'Casera, con nueces y crema de queso.', 3.20, 6);

commit;
