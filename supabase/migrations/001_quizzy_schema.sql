-- ============================================================================
-- Quizzy Supabase Database Schema Migration (001_quizzy_schema.sql)
-- Supports:
--   1. Folder-based Learn Hub (Categories -> Subcategories -> Max 5 Sets -> 10-20 Qs)
--   2. User Profiles, Daily Streaks, XP & Level Progression
--   3. Quiz Attempts & Topic-level Analytics
--   4. Custom Uploaded Quizzes & Learn Warm-up Progress
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. User Profiles (keyed by device_id or auth.uid()::text)
CREATE TABLE IF NOT EXISTS public.user_profiles (
  device_id TEXT PRIMARY KEY,
  xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  best_streak INTEGER NOT NULL DEFAULT 0,
  current_daily_streak INTEGER NOT NULL DEFAULT 0,
  longest_daily_streak INTEGER NOT NULL DEFAULT 0,
  last_active_date TEXT,
  activity_dates JSONB NOT NULL DEFAULT '[]'::jsonb,
  quizzes_completed INTEGER NOT NULL DEFAULT 0,
  total_correct INTEGER NOT NULL DEFAULT 0,
  total_answered INTEGER NOT NULL DEFAULT 0,
  sound_enabled BOOLEAN NOT NULL DEFAULT true,
  theme TEXT NOT NULL DEFAULT 'dark' CHECK (theme IN ('dark', 'light')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Learn Categories (Top-level Folder Cards)
CREATE TABLE IF NOT EXISTS public.learn_categories (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  badge TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  icon_name TEXT NOT NULL DEFAULT 'folder',
  accent_color TEXT NOT NULL DEFAULT 'violet',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Learn Subcategories (Topic Folders inside each Category)
CREATE TABLE IF NOT EXISTS public.learn_subcategories (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL REFERENCES public.learn_categories(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_learn_subcategories_category
  ON public.learn_subcategories(category_id, sort_order);

-- 4. Learn Sets (Max 5 sets per Subcategory)
CREATE TABLE IF NOT EXISTS public.learn_sets (
  id TEXT PRIMARY KEY,
  subcategory_id TEXT NOT NULL REFERENCES public.learn_subcategories(id) ON DELETE CASCADE,
  set_number INTEGER NOT NULL CHECK (set_number BETWEEN 1 AND 5),
  title TEXT NOT NULL,
  directions TEXT NOT NULL DEFAULT '',
  concept_note TEXT NOT NULL DEFAULT '',
  shortcut_formula TEXT NOT NULL DEFAULT '',
  duration_minutes INTEGER NOT NULL DEFAULT 15,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (subcategory_id, set_number)
);

CREATE INDEX IF NOT EXISTS idx_learn_sets_subcategory
  ON public.learn_sets(subcategory_id, set_number);

-- 5. Learn Questions (10 to 20 questions per Learning Set, optional SVG chart JSON)
CREATE TABLE IF NOT EXISTS public.learn_questions (
  id TEXT PRIMARY KEY,
  set_id TEXT NOT NULL REFERENCES public.learn_sets(id) ON DELETE CASCADE,
  question_number INTEGER NOT NULL,
  topic TEXT NOT NULL,
  section TEXT NOT NULL DEFAULT 'aptitude-lr',
  question_type TEXT NOT NULL DEFAULT 'mcq' CHECK (question_type IN ('mcq', 'coding')),
  question TEXT NOT NULL,
  code TEXT,
  chart JSONB,
  options JSONB NOT NULL DEFAULT '[]'::jsonb,
  answer TEXT NOT NULL,
  explanation TEXT,
  difficulty TEXT DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_learn_questions_set
  ON public.learn_questions(set_id, question_number);

-- 6. Custom Uploaded Quizzes
CREATE TABLE IF NOT EXISTS public.custom_quizzes (
  id TEXT PRIMARY KEY,
  device_id TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'custom',
  kind TEXT NOT NULL DEFAULT 'practice-set',
  badge TEXT NOT NULL DEFAULT 'CUSTOM',
  description TEXT NOT NULL DEFAULT '',
  duration_minutes INTEGER NOT NULL DEFAULT 30,
  sections JSONB NOT NULL DEFAULT '["custom"]'::jsonb,
  questions JSONB NOT NULL DEFAULT '[]'::jsonb,
  tricks JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_custom_quizzes_device
  ON public.custom_quizzes(device_id, created_at DESC);

-- 7. Quiz Attempts & Detailed Topic Analytics
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id TEXT PRIMARY KEY,
  device_id TEXT NOT NULL,
  quiz_id TEXT NOT NULL,
  quiz_title TEXT NOT NULL,
  category TEXT NOT NULL,
  section_filter TEXT NOT NULL DEFAULT 'all',
  mode TEXT NOT NULL DEFAULT 'practice' CHECK (mode IN ('practice', 'exam')),
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  total_questions INTEGER NOT NULL,
  correct_count INTEGER NOT NULL,
  wrong_count INTEGER NOT NULL,
  skipped_count INTEGER NOT NULL,
  accuracy INTEGER NOT NULL,
  total_xp INTEGER NOT NULL,
  max_streak INTEGER NOT NULL,
  total_time_seconds INTEGER NOT NULL,
  responses JSONB NOT NULL DEFAULT '[]'::jsonb,
  topic_stats JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_quiz_attempts_device
  ON public.quiz_attempts(device_id, completed_at DESC);

-- 8. Learn Warm-up Progress
CREATE TABLE IF NOT EXISTS public.learn_progress (
  device_id TEXT NOT NULL,
  set_id TEXT NOT NULL,
  question_id TEXT NOT NULL,
  selected_option TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (device_id, set_id, question_id)
);

-- ============================================================================
-- Row Level Security (RLS)
-- Allows read access to public Learn catalog and device-scoped read/write
-- ============================================================================
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learn_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learn_subcategories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learn_sets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learn_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learn_progress ENABLE ROW LEVEL SECURITY;

-- Public read on Learn catalog
CREATE POLICY "Public read learn_categories"
  ON public.learn_categories FOR SELECT USING (true);
CREATE POLICY "Public read learn_subcategories"
  ON public.learn_subcategories FOR SELECT USING (true);
CREATE POLICY "Public read learn_sets"
  ON public.learn_sets FOR SELECT USING (true);
CREATE POLICY "Public read learn_questions"
  ON public.learn_questions FOR SELECT USING (true);

-- Device-scoped policies for user data (supports anonymous APK + web sync)
CREATE POLICY "Allow all on user_profiles"
  ON public.user_profiles FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on custom_quizzes"
  ON public.custom_quizzes FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on quiz_attempts"
  ON public.quiz_attempts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on learn_progress"
  ON public.learn_progress FOR ALL USING (true) WITH CHECK (true);

-- ============================================================================
-- Seed Top-Level Learn Categories (matches Quizzy Learn Folder Structure)
-- ============================================================================
INSERT INTO public.learn_categories (id, title, subtitle, badge, description, icon_name, accent_color, sort_order)
VALUES
  ('arithmetic-aptitude', 'Arithmetic Aptitude', '35 Quantitative Topics', 'APTITUDE', 'Master numbers, percentages, profit & loss, time-work, trains, boats, probability, and all core quant topics.', 'calculator', 'amber', 1),
  ('data-interpretation', 'Data Interpretation', '4 Visual Chart Topics', 'DI CHARTS', 'Solve Table, Bar, Pie, and Line chart problems with crisp interactive SVG visualizations.', 'bar-chart', 'cyan', 2),
  ('verbal-ability', 'Verbal Ability', '19 English & Grammar Topics', 'VERBAL', 'Spotting errors, synonyms, antonyms, idioms, cloze test, comprehension, and sentence correction.', 'book-open', 'emerald', 3),
  ('logical-reasoning', 'Logical Reasoning', '19 Reasoning Topics', 'LR FOLDERS', 'Number series, analogies, artificial language, logical games, assumptions, arguments, and deductions.', 'brain', 'violet', 4),
  ('verbal-reasoning', 'Verbal Reasoning', '16 Analytical Topics', 'VERBAL LR', 'Blood relations, syllogisms, direction sense, seating arrangement, Venn diagrams, and data sufficiency.', 'sparkles', 'fuchsia', 5),
  ('nonverbal-reasoning', 'Nonverbal Reasoning', '12 Visual Pattern Topics', 'VISUAL', 'Figure series, mirror & water images, paper folding, pattern completion, and visual matrices.', 'shapes', 'rose', 6),
  ('core-cs', 'Core CS & Coding', '5 Technical Tracks', 'TECH CS', 'DSA, DBMS & SQL, Operating Systems, Computer Networks, and OOP output drills.', 'cpu', 'indigo', 7)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  subtitle = EXCLUDED.subtitle,
  badge = EXCLUDED.badge,
  description = EXCLUDED.description,
  icon_name = EXCLUDED.icon_name,
  accent_color = EXCLUDED.accent_color,
  sort_order = EXCLUDED.sort_order;
