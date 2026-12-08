-- Discover Qatar: reviews schema for Supabase
-- Run this whole file once in the Supabase dashboard: SQL Editor > New query > Run.
-- It is safe to run again: tables, policies and the bucket are created only if missing,
-- and the sample rows use fixed ids.

-- ---------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------
create table if not exists public.reviews (
  id          uuid primary key default gen_random_uuid(),
  author      text not null default 'Guest' check (char_length(author) between 1 and 40),
  landmark    text not null check (char_length(landmark) between 1 and 80),
  rating      smallint not null check (rating between 1 and 5),
  body        text not null check (char_length(body) between 20 and 1200),
  images      text[] not null default '{}' check (cardinality(images) <= 4),
  created_at  timestamptz not null default now()
);

create table if not exists public.comments (
  id          uuid primary key default gen_random_uuid(),
  review_id   uuid not null references public.reviews (id) on delete cascade,
  author      text not null default 'Guest' check (char_length(author) between 1 and 40),
  body        text not null check (char_length(body) between 1 and 500),
  created_at  timestamptz not null default now()
);

create index if not exists reviews_created_at_idx on public.reviews (created_at desc);
create index if not exists reviews_landmark_idx on public.reviews (landmark);
create index if not exists comments_review_id_idx on public.comments (review_id, created_at);

-- ---------------------------------------------------------------
-- Row level security: anyone can read and post, nobody can edit or delete
-- from the website. Moderate from the Supabase dashboard (Table Editor).
-- ---------------------------------------------------------------
alter table public.reviews enable row level security;
alter table public.comments enable row level security;

drop policy if exists "Reviews are public" on public.reviews;
create policy "Reviews are public" on public.reviews
  for select to anon, authenticated using (true);

drop policy if exists "Anyone can post a review" on public.reviews;
create policy "Anyone can post a review" on public.reviews
  for insert to anon, authenticated with check (true);

drop policy if exists "Comments are public" on public.comments;
create policy "Comments are public" on public.comments
  for select to anon, authenticated using (true);

drop policy if exists "Anyone can post a comment" on public.comments;
create policy "Anyone can post a comment" on public.comments
  for insert to anon, authenticated with check (true);

-- Visitors may only fill in these columns; id and created_at are always set by the database.
revoke insert, update, delete on public.reviews from anon, authenticated;
revoke insert, update, delete on public.comments from anon, authenticated;
grant select on public.reviews, public.comments to anon, authenticated;
grant insert (author, landmark, rating, body, images) on public.reviews to anon, authenticated;
grant insert (review_id, author, body) on public.comments to anon, authenticated;

-- ---------------------------------------------------------------
-- Storage bucket for review photos (public read, 5 MB images only)
-- ---------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('review-images', 'review-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists "Anyone can upload review photos" on storage.objects;
create policy "Anyone can upload review photos" on storage.objects
  for insert to anon, authenticated
  with check (bucket_id = 'review-images');

drop policy if exists "Review photos are public" on storage.objects;
create policy "Review photos are public" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'review-images');

-- ---------------------------------------------------------------
-- Sample data (same as src/data/reviews.json). Delete this section if you
-- want to start with an empty reviews page.
-- ---------------------------------------------------------------
insert into public.reviews (id, author, landmark, rating, body, images, created_at) values
  ('f0c95d1c-a379-5152-9c18-575defc5f655', 'Maya L.', 'Museum of Islamic Art', 5, 'Go late in the afternoon and walk out to the park side once you''re done inside. The view of the West Bay towers across the water at sunset is the best free view in Doha. The ceramics gallery on the second floor was my favourite part of the collection.', array['https://upload.wikimedia.org/wikipedia/commons/d/d5/Fisherman_on_the_Doha_Corniche_next_to_the_Islamic_Museum.jpg', 'https://upload.wikimedia.org/wikipedia/en/1/14/Doha_skyline_from_the_Museum_of_Islamic_Art%2C_Doha%2C_Qatar.jpg']::text[], '2026-11-22 12:00:00+03'),
  ('1d55bc18-48b9-51d0-b685-87f4c1872fa9', 'Daniel K.', 'Souq Waqif', 5, 'Spent a whole evening here and still didn''t see everything. The spice lanes are the highlight, and the falcon souq next door is something you won''t see anywhere else. Bargain politely and have some cash on you for the smaller stalls.', array['https://kuluqatar.com/storage/images/blog/things-to-do-in-souq-waqif.jpg']::text[], '2026-11-18 12:00:00+03'),
  ('d49de319-3f72-502e-866f-a8215fe63791', 'Fatima A.', 'Katara Cultural Village', 4, 'Lovely place for a slow walk. The amphitheatre and the pigeon towers make great photos. It gets busy on Friday evenings, so weekday afternoons are calmer. Lots of restaurants by the beach, though prices are on the high side.', array['https://visitqatar.com/adobe/dynamicmedia/deliver/dm-aid--9011dc3d-1cfa-4e75-b71d-5179b76430a5/katara-cultural-village-140.jpg?quality=75&preferwebp=true']::text[], '2026-11-09 12:00:00+03'),
  ('1de81b5a-064b-508a-b280-e775906b541e', 'Arjun S.', 'National Museum of Qatar', 5, 'The building alone is worth the trip, it really does look like a desert rose from every angle. Inside, the galleries tell Qatar''s story from the earliest settlements to today with huge projections. Give yourself at least three hours.', array['https://media.cnn.com/api/v1/images/stellar/prod/190328105124-national-museum-qatar-10.jpg?q=w_2255,h_1501,x_0,y_0,c_fill']::text[], '2026-10-30 12:00:00+03'),
  ('faaeba97-cb55-5c60-9828-7fa9e5f9c2b1', 'Hessa M.', 'Al Zubarah Fort', 4, 'About an hour and a half north of Doha, and the drive is part of the experience. The fort is small but the exhibits explain the old pearling town well. Bring water and a hat, there''s very little shade around the archaeological site.', array['https://upload.wikimedia.org/wikipedia/commons/7/79/Zubara_Fort.jpg']::text[], '2026-10-21 12:00:00+03'),
  ('646e5d62-b9bf-5b25-b68a-f1ffa1b8a500', 'Tom R.', 'The Pearl-Qatar', 3, 'Nice for a stroll around the marina and Qanat Quartier is very colourful. Beyond that it''s mostly shops and cafés, so it depends what you''re after. Parking was easy on a weekday morning.', array['https://visitqatar.com/adobe/dynamicmedia/deliver/dm-aid--7744fe20-d8e3-4a80-9747-94f114a98834/pearl-min-1.jpg?width=1920&preferwebp=true']::text[], '2026-10-12 12:00:00+03'),
  ('9e2c126b-d7de-5130-9c10-5d4929f12fcf', 'Elena V.', 'Qatar National Library', 5, 'One giant open room full of books, it feels more like a museum than a library. The heritage library sunk into the floor has old maps and manuscripts on display. Quiet, cool and free.', '{}'::text[], '2026-09-28 12:00:00+03'),
  ('e3a6aa8b-9dd0-50ca-b396-e801d7d7f0f7', 'Khalid H.', 'Old Doha Port', 4, 'The Mina District''s painted houses are fun to wander through, and you can watch the cruise ships come in. Good spot for brunch near the water. Still a few areas under construction when we visited.', array['https://i0.wp.com/974qa.net/wp-content/uploads/2024/08/minda-district-qatar-old-doha-port-doha.jpg?resize=1024%2C512']::text[], '2026-09-15 12:00:00+03'),
  ('a94886fc-3d49-5383-85ed-673fbf2fb44f', 'Grace O.', 'Msheireb Downtown', 4, 'A really pleasant surprise. The tram loop is free and the four heritage house museums are well done, especially the one about the pearl-diving era. Easy to combine with Souq Waqif, it''s a short walk away.', '{}'::text[], '2026-09-02 12:00:00+03')
on conflict (id) do nothing;

insert into public.comments (id, review_id, author, body, created_at) values
  ('e4cf3ed7-a40c-50b1-8004-9d5b5795212a', 'f0c95d1c-a379-5152-9c18-575defc5f655', 'Omar', 'The café downstairs is worth a stop too.', '2026-11-23 12:00:00+03'),
  ('6dddc15b-9810-5194-acc7-97e9c5ae60ca', 'f0c95d1c-a379-5152-9c18-575defc5f655', 'Priya', 'Is it free to get in?', '2026-11-25 12:01:00+03'),
  ('8923f7f1-46a0-5077-988f-44c237169387', 'f0c95d1c-a379-5152-9c18-575defc5f655', 'Maya L.', 'Free for residents, around 50 QR for visitors when I went.', '2026-11-25 12:02:00+03'),
  ('91b5d5ba-be38-51a4-a76d-509efd6d351f', '1d55bc18-48b9-51d0-b685-87f4c1872fa9', 'Lina', 'Try the karak at the tea stalls near the main entrance.', '2026-11-19 12:00:00+03'),
  ('a6c56c24-dff4-5ccf-a5bb-05af818cbc7e', '1de81b5a-064b-508a-b280-e775906b541e', 'Sara', 'Agree on three hours. We rushed it in two and regretted it.', '2026-11-02 12:00:00+03'),
  ('fa4b07d9-8e6b-5ec8-a4b7-279be39da8d1', '646e5d62-b9bf-5b25-b68a-f1ffa1b8a500', 'Noor', 'Qanat Quartier at golden hour is the move.', '2026-10-14 12:00:00+03')
on conflict (id) do nothing;
