-- ============================================================
-- BARBELL ARCHITECT — COMPLETE SUPABASE SQL
-- Run this in Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- ===== 1. STRENGTH WORKOUTS =====
create table if not exists strength_workouts (
  id text primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  archetype_id text not null,
  archetype_name text not null,
  phase text not null,
  split text not null,
  timestamp bigint not null,
  exercises jsonb not null,
  total_volume real not null,
  total_sets integer not null,
  duration_min real not null,
  notes text,
  rating integer,
  created_at timestamptz default now()
);
alter table strength_workouts enable row level security;
create policy "Users manage own strength workouts" on strength_workouts
  for all using (auth.uid() = user_id);
create index if not exists idx_strength_workouts_user on strength_workouts(user_id);
create index if not exists idx_strength_workouts_timestamp on strength_workouts(user_id, timestamp desc);

-- ===== 2. STRENGTH TRAINING BLOCKS =====
create table if not exists strength_training_blocks (
  id text primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  start_date bigint not null,
  phases jsonb not null,
  goal_event text,
  goal_date bigint,
  is_active boolean default false,
  created_at timestamptz default now()
);
alter table strength_training_blocks enable row level security;
create policy "Users manage own strength training blocks" on strength_training_blocks
  for all using (auth.uid() = user_id);
create index if not exists idx_strength_blocks_user on strength_training_blocks(user_id);

-- ===== 3. PERSONAL RECORDS =====
create table if not exists personal_records (
  id text primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  exercise_id text not null,
  exercise_name text not null,
  weight real not null,
  reps integer not null,
  estimated_1rm real not null,
  date bigint not null,
  equipment text,
  created_at timestamptz default now()
);
alter table personal_records enable row level security;
create policy "Users manage own personal records" on personal_records
  for all using (auth.uid() = user_id);
create index if not exists idx_personal_records_user on personal_records(user_id);
create index if not exists idx_personal_records_exercise on personal_records(user_id, exercise_id);
create index if not exists idx_personal_records_date on personal_records(user_id, date desc);
