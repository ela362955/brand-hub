-- Create the table for storing quiz results
create table public.quiz_results (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  role_id text not null,        -- e.g. 'king_of_action'
  elements jsonb not null,      -- e.g. {"red_eagle": 20, ...}
  sub_metrics jsonb not null,   -- e.g. {"self_awakening": 20, ...}
  metadata jsonb default '{}'::jsonb -- Optional: for storing extra info like user agent, referral, etc.
);

-- Set up Row Level Security (RLS)
-- Enable RLS
alter table public.quiz_results enable row level security;

-- Allow anyone to insert results (public submission)
create policy "Allow public inserts"
on public.quiz_results
for insert
to anon
with check (true);

-- Allow users to read their own results (if you implement auth later) or specific results by ID
-- For now, maybe allow reading by ID if you want to verify via API, but usually standard SELECT is strict.
-- Let's just allow public select for now for simplicity of the "Share" feature if it pulls from DB.
create policy "Allow public read"
on public.quiz_results
for select
to anon
using (true);
