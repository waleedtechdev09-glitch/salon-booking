-- Sample data. Run once after schema.sql. Edit freely in the Supabase Table Editor.

insert into public.staff (name, role, bio, sort_order) values
  ('Amara Bloom',  'Creative Director', 'Fifteen years shaping signature looks for editorial and bridal clients.', 1),
  ('Julian Reyes', 'Senior Colourist', 'Specialist in balayage, dimensional blonding and colour correction.', 2),
  ('Sofia Lind',   'Skin Specialist',   'Licensed aesthetician focused on radiant, long-term skin health.', 3),
  ('Dev Patel',    'Nail & Spa Artist', 'Precision manicure and restorative spa rituals.', 4);

insert into public.services (name, category, description, duration_min, price_cents, sort_order) values
  ('Signature Cut & Style', 'Hair',    'Consultation, precision cut, blow-dry and finish.',           60,  8500, 1),
  ('Balayage Colour',       'Hair',    'Hand-painted, sun-kissed dimension with gloss and toning.',   150, 22000, 2),
  ('Keratin Smoothing',     'Hair',    'Frizz-free, glossy results that last up to three months.',    120, 26000, 3),
  ('Hydrating Facial',      'Skin',    'Deep cleanse, exfoliation, mask and hydration boost.',        60,  9500, 4),
  ('Gold Radiance Facial',  'Skin',    'Our most luxurious facial with 24k gold-infused serums.',     90,  16500, 5),
  ('Classic Manicure',      'Nails',   'Shaping, cuticle care, massage and polish.',                  45,  4500, 6),
  ('Luxe Pedicure',         'Nails',   'Foot soak, scrub, massage and polish.',                       60,  6500, 7),
  ('Hot Stone Massage',     'Wellness','Full-body massage with warmed basalt stones.',                75,  14000, 8),
  ('Bridal Makeup',         'Bridal',  'Long-wear bridal makeup with a trial session included.',      90,  19000, 9);
