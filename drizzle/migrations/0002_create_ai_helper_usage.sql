CREATE TABLE IF NOT EXISTS public.ai_helper_usage (
  user_id uuid NOT NULL,
  day date NOT NULL,
  count int NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);
GRANT ALL ON TABLE public.ai_helper_usage TO service_role;
REVOKE ALL ON TABLE public.ai_helper_usage FROM anon, authenticated;
ALTER TABLE public.ai_helper_usage ENABLE ROW LEVEL SECURITY;