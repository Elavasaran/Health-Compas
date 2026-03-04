
-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  email TEXT,
  age INTEGER,
  gender TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'name', ''));
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Disease mappings table (public read)
CREATE TABLE public.disease_mappings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  symptoms TEXT[] NOT NULL,
  possible_disease TEXT NOT NULL,
  severity TEXT NOT NULL DEFAULT 'Medium',
  advice TEXT[] NOT NULL DEFAULT '{}'
);

ALTER TABLE public.disease_mappings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read disease mappings" ON public.disease_mappings FOR SELECT USING (true);

-- Seed disease mappings
INSERT INTO public.disease_mappings (symptoms, possible_disease, severity, advice) VALUES
  (ARRAY['fever','headache','body pain'], 'Viral Fever', 'Medium', ARRAY['Drink plenty of fluids','Rest adequately','Monitor temperature','Consult doctor if symptoms persist beyond 3 days']),
  (ARRAY['cough','fever','fatigue'], 'Flu (Influenza)', 'Medium', ARRAY['Stay hydrated','Get plenty of rest','Take OTC fever reducers','Seek medical attention if breathing difficulty occurs']),
  (ARRAY['headache','nausea'], 'Migraine', 'Low', ARRAY['Rest in a dark quiet room','Stay hydrated','Avoid screen time','Consider OTC pain relief']),
  (ARRAY['sore throat','fever'], 'Throat Infection', 'Medium', ARRAY['Gargle with warm salt water','Drink warm fluids','Rest your voice','See a doctor if it lasts more than a week']),
  (ARRAY['cough','sore throat','fever'], 'Common Cold', 'Low', ARRAY['Rest and stay warm','Drink warm liquids','Use honey for sore throat','Monitor symptoms']),
  (ARRAY['fatigue','headache','body pain'], 'General Fatigue / Stress', 'Low', ARRAY['Ensure adequate sleep','Practice relaxation techniques','Stay physically active','Eat a balanced diet']),
  (ARRAY['nausea','vomiting'], 'Gastroenteritis', 'Medium', ARRAY['Stay hydrated with ORS','Eat bland foods','Avoid dairy and spicy food','Consult doctor if symptoms worsen']),
  (ARRAY['fever','cough','body pain','fatigue'], 'Severe Flu', 'High', ARRAY['Seek medical attention immediately','Stay hydrated','Complete bed rest','Do not self-medicate']);

-- Health history table
CREATE TABLE public.health_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  symptoms TEXT[] NOT NULL,
  predicted_condition TEXT NOT NULL,
  severity TEXT NOT NULL,
  advice TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.health_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own history" ON public.health_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own history" ON public.health_history FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Update timestamp function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
