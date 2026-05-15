-- ============================================================
-- elite-psp initial schema
-- Run this in the Supabase SQL editor for project vplipqzmgtkvsykbtsrn
-- ============================================================

-- ── profiles ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.profiles (
  user_id    uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role       text NOT NULL CHECK (role IN ('super_admin', 'model')),
  model_slug text,                   -- null for super_admin
  created_at timestamptz DEFAULT now()
);

-- ── models ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.models (
  slug         text PRIMARY KEY,
  name         text NOT NULL,
  age          int  NOT NULL CHECK (age >= 18),
  city         text NOT NULL DEFAULT '',
  tagline      text NOT NULL DEFAULT '',
  availability text NOT NULL DEFAULT '',
  languages    text[] NOT NULL DEFAULT '{}',
  theme        text NOT NULL DEFAULT 'champagne'
                 CHECK (theme IN ('champagne','petal','frost','ember','sage')),
  template     text NOT NULL DEFAULT 'editorial'
                 CHECK (template IN ('editorial','minimal','cinematic','boudoir','couture','noir')),
  accent_hex   text,
  hero         jsonb NOT NULL DEFAULT '{"path":"","alt":""}',
  gallery      jsonb NOT NULL DEFAULT '[]',
  services     jsonb NOT NULL DEFAULT '[]',
  not_offered  text[] NOT NULL DEFAULT '{}',
  contact      jsonb NOT NULL DEFAULT '{}',
  faq          jsonb NOT NULL DEFAULT '[]',
  testimonials jsonb,
  seo          jsonb NOT NULL DEFAULT '{"title":"","description":""}',
  bio_json     jsonb,
  created_at   timestamptz DEFAULT now(),
  updated_at   timestamptz DEFAULT now()
);

-- ── updated_at trigger ───────────────────────────────────────
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS set_updated_at ON public.models;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.models
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ── RLS ──────────────────────────────────────────────────────
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.models   ENABLE ROW LEVEL SECURITY;

-- profiles policies
-- Uses app_metadata (set at user creation by service role) to avoid recursion.
CREATE POLICY "own_profile_select" ON public.profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "superadmin_profiles_select" ON public.profiles
  FOR SELECT USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'super_admin'
  );

CREATE POLICY "superadmin_profiles_all" ON public.profiles
  FOR ALL USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'super_admin'
  );

-- models policies
CREATE POLICY "model_reads_own" ON public.models
  FOR SELECT USING (
    slug = (auth.jwt() -> 'app_metadata' ->> 'model_slug')
  );

CREATE POLICY "superadmin_models_select" ON public.models
  FOR SELECT USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'super_admin'
  );

CREATE POLICY "model_updates_own" ON public.models
  FOR UPDATE USING (
    slug = (auth.jwt() -> 'app_metadata' ->> 'model_slug')
  );

CREATE POLICY "superadmin_models_all" ON public.models
  FOR ALL USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'super_admin'
  );

-- Grant access to authenticated role (server-side admin actions use service role,
-- but keep grants as a fallback for direct Supabase client calls)
GRANT SELECT, INSERT, UPDATE, DELETE ON public.models   TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;

-- ── Seed: mae ─────────────────────────────────────────────────
-- Insert the current content/mae/config.ts data as the first model row.
-- Replace placeholder Unsplash URLs with storage paths after uploading real photos.
INSERT INTO public.models (
  slug, name, age, city, tagline, availability, languages,
  theme, template, accent_hex,
  hero, gallery, services, not_offered, contact, faq, testimonials, seo, bio_json
) VALUES (
  'mae',
  'Mae',
  26,
  'Taguig City, Philippines',
  'Quiet evenings, considered company.',
  'Weekends & weekday evenings',
  ARRAY['English', 'Portuguese', 'French'],
  'frost',
  'boudoir',
  NULL,
  '{"path":"https://images.unsplash.com/photo-1583391265517-35bbdad01209?fit=crop&crop=face,top","alt":"Mae"}'::jsonb,
  '[
    {"path":"https://images.unsplash.com/photo-1696489283182-0446be970e40?fit=crop&crop=face,top","alt":"","order":0},
    {"path":"https://images.unsplash.com/photo-1697045412584-ec9b2b522bf2?fit=crop&crop=face,top","alt":"","order":1},
    {"path":"https://images.unsplash.com/photo-1696659958441-fd72cc30db89?fit=crop&crop=face,top","alt":"","order":2},
    {"path":"https://images.unsplash.com/photo-1642263039799-7515d7143225?fit=crop&crop=face,top","alt":"","order":3},
    {"path":"https://images.unsplash.com/photo-1721003080966-423d4017d09d?fit=crop&crop=face,top","alt":"","order":4},
    {"path":"https://images.unsplash.com/photo-1660152988640-99bcdecf2bc5?fit=crop&crop=face,top","alt":"","order":5},
    {"path":"https://images.unsplash.com/photo-1598232728426-ff9da1997b3a?fit=crop&crop=face,top","alt":"","order":6},
    {"path":"https://images.unsplash.com/photo-1732616223379-d2d64b606def?fit=crop&crop=face,top","alt":"","order":7},
    {"path":"https://images.unsplash.com/photo-1706099347777-002ab5e8190c?fit=crop&crop=face,top","alt":"","order":8},
    {"path":"https://images.unsplash.com/photo-1612782809364-17727da6669c?fit=crop&crop=face,top","alt":"","order":9}
  ]'::jsonb,
  '[
    {"title":"Dinner & social evenings","description":"A companion for dinner, drinks, and the kind of conversation that makes an evening worth remembering.","from":400,"currency":"EUR","unit":"2 hours"},
    {"title":"Event & gala plus-one","description":"Art openings, private dinners, corporate events, galas — arriving together and making the most of the evening.","from":800,"currency":"EUR","unit":"evening"},
    {"title":"Travel companionship","description":"A companion for city breaks, weekend trips, or longer travel. Logistics, conversation, and good company throughout.","from":2500,"currency":"EUR","unit":"day"}
  ]'::jsonb,
  ARRAY['Sexual services of any kind','Unscreened or same-day bookings','Bookings without ID verification','Negotiations or discussions beyond what is listed here'],
  '{"whatsapp":"+351900000000","telegram":"maecompanion"}'::jsonb,
  '[
    {"q":"How do bookings work?","a":"Send a message via WhatsApp or Telegram with your preferred date, time, and what you have in mind. I respond to genuine inquiries within 24 hours. I don''t accept same-day or last-minute bookings — 48 to 72 hours'' notice is the minimum."},
    {"q":"Is screening required?","a":"Yes, always. All bookings require ID verification before confirmation. This is a firm standard I apply to everyone equally — it protects us both and reflects the level of discretion I take seriously. The process is straightforward and handled with complete confidentiality."},
    {"q":"What should I expect?","a":"Good conversation, genuine presence, and someone who''s prepared for wherever we''re going. I show up as a companion — curious, warm, and fully present. I''m there to enjoy the evening with you, not to perform it."},
    {"q":"Do you require a deposit?","a":"Yes. A 30% deposit is required to confirm any booking. This secures your date and covers preparation time. Deposits are non-refundable for cancellations within 48 hours of the booking."},
    {"q":"What is your cancellation policy?","a":"Cancellations made more than 48 hours in advance will have the deposit returned as credit toward a future booking. Cancellations within 48 hours forfeit the deposit. No-shows are charged the full rate."},
    {"q":"What don''t you offer?","a":"I don''t offer sexual services, and I never will. My services are social companionship — thoughtful, present, and clearly defined. Please don''t make enquiries about anything outside what''s listed. It will end the conversation."},
    {"q":"Are you discreet?","a":"Entirely. I don''t discuss clients, bookings, or anything related to my work with anyone. Your details are never shared. I ask for the same discretion in return."},
    {"q":"Where are you based and do you travel?","a":"Lisbon is my home. I travel regularly within Europe, and travel companionship is available with sufficient advance notice and appropriate arrangements. Get in touch to discuss."}
  ]'::jsonb,
  '[
    {"firstName":"J.","city":"Paris","quote":"The most effortless evening I''ve spent in years. Mae has a way of making you feel like the room is smaller than it is — in the very best sense."},
    {"firstName":"D.","city":"London","quote":"I was sceptical about meeting someone this way. She was composed, warm, and genuinely interesting. I''ve already made a second booking."},
    {"firstName":"R.","city":"Porto","quote":"Exactly as described — no surprises, no ambiguity. A wonderful companion for a gallery dinner I was dreading attending alone."}
  ]'::jsonb,
  '{"title":"Mae — Companion in Lisbon","description":"Social companionship for dinners, events, and travel in Lisbon and across Europe. 18+, ID-verified, by appointment.","ogImage":"https://images.unsplash.com/photo-1644313720910-9a2520bbd28f?w=1200&h=630&fit=crop"}'::jsonb,
  '{"type":"doc","content":[
    {"type":"paragraph","content":[{"type":"text","text":"I''m Mae — a reader, a slow-coffee person, and someone who genuinely finds most evenings more interesting than people give them credit for."}]},
    {"type":"paragraph","content":[{"type":"text","text":"I grew up between Lisbon and Paris, which probably explains the slight indecision in my music taste and a reliable preference for terraced seating. I speak English, Portuguese, and French, with varying degrees of eloquence depending on the hour and the wine."}]},
    {"type":"horizontalRule"},
    {"type":"paragraph","content":[{"type":"text","text":"What I offer isn''t complicated to describe: genuine company. I''m told I''m the kind of person who makes a five-course dinner feel like a conversation rather than a meal — curious by instinct, attentive by habit, and genuinely interested in the person across from me."}]},
    {"type":"paragraph","content":[{"type":"text","text":"I''m selective about who I see, not because I''m difficult, but because the right fit matters. I don''t show up like a service. I show up like someone you were glad you asked."}]},
    {"type":"horizontalRule"},
    {"type":"paragraph","content":[{"type":"text","text":"If you''re looking for a companion for a dinner, an opening, a weekend in Porto, or a flight where you''d rather have a real conversation than pretend to sleep — I''d love to hear from you."}]},
    {"type":"paragraph","content":[{"type":"text","text":"Everything I offer is companionship: social, present, and clearly defined. My services are listed, and I''m straightforward about what I do and don''t offer. I ask the same from you."}]}
  ]}'::jsonb
) ON CONFLICT (slug) DO NOTHING;
