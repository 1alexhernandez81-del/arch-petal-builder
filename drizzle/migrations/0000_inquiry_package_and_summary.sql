ALTER TABLE public.contact_submissions
  ADD COLUMN package text,
  ADD COLUMN ai_summary text,
  ADD COLUMN ai_summary_claimed_at timestamptz;

CREATE OR REPLACE FUNCTION public.clear_inquiry_summary_on_insert()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.ai_summary := NULL;
  NEW.ai_summary_claimed_at := NULL;
  RETURN NEW;
END;
$$;

CREATE TRIGGER contact_submissions_clear_summary
BEFORE INSERT ON public.contact_submissions
FOR EACH ROW EXECUTE FUNCTION public.clear_inquiry_summary_on_insert();