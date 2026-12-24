# AGENTS.md

- AI calls run only in edge functions through `npm:@lovable.dev/ai-gateway` (types in `supabase/functions/_shared/ai-gateway`); a public function takes only a row ID and reads the data itself. Why: prompts and the key stay on the server and callers cannot steer the model or the spend.
