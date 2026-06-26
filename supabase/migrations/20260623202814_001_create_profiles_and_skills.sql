-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  bio TEXT,
  stock_price DECIMAL(10,2) DEFAULT 100.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create skills table
CREATE TABLE IF NOT EXISTS skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  skill_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "profiles_select" ON profiles FOR SELECT
  TO authenticated USING (true);

CREATE POLICY "profiles_insert" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles_update" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles_delete" ON profiles FOR DELETE
  TO authenticated USING (auth.uid() = id);

-- Public profiles for leaderboard
CREATE POLICY "profiles_public_select" ON profiles FOR SELECT
  TO anon USING (true);

-- Skills policies
CREATE POLICY "skills_select" ON skills FOR SELECT
  TO authenticated USING (true);

CREATE POLICY "skills_insert" ON skills FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "skills_update" ON skills FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "skills_delete" ON skills FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- Public skills for viewing profiles
CREATE POLICY "skills_public_select" ON skills FOR SELECT
  TO anon USING (true);

-- Create index for leaderboard queries
CREATE INDEX IF NOT EXISTS idx_profiles_stock_price_desc ON profiles(stock_price DESC);
CREATE INDEX IF NOT EXISTS idx_skills_user_id ON skills(user_id);