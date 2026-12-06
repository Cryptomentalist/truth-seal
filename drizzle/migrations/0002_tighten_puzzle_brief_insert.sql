DROP POLICY IF EXISTS "Anyone can submit a puzzle brief" ON public.puzzle_briefs;
CREATE POLICY "Anyone can submit a valid puzzle brief" ON public.puzzle_briefs
FOR INSERT TO anon, authenticated
WITH CHECK (
  (user_id IS NULL OR user_id = auth.uid())
  AND char_length(email) BETWEEN 3 AND 255 AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(full_name) BETWEEN 1 AND 200
  AND coalesce(char_length(about), 0) <= 5000
  AND coalesce(char_length(looking_for), 0) <= 5000
  AND coalesce(char_length(skills), 0) <= 5000
  AND coalesce(char_length(links), 0) <= 2000
  AND coalesce(char_length(headline), 0) <= 300
  AND coalesce(array_length(interests, 1), 0) <= 30
  AND lang IN ('pl','en')
);