# Mubyn

Build, run, and grow your business by talking to it.

## Quick start

1. Clone, then:
   ```bash
   npm i && npm run dev
   ```
2. Supabase:
   - Create a project, set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` (copy from `.env.example`).
   - Run SQL in `supabase/migrations/000_init.sql` (+ optional 001/002) in the SQL editor.
   - Create a Storage bucket `assets` (public).
   - Set env vars `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` locally for scripts/functions.
3. Seed templates:
   ```bash
   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npm run seed:templates
   ```
4. Open `/` and use the Live Demo to create your first preview.
5. Go to `/dashboard`, chat to refine, click Generate Preview.
6. Toggle Pro (placeholder) → Publish with a placeholder domain string.

## Generate a preview
- From Landing Live Demo, submit the form → redirects to `/preview/:buildId`.
- From Dashboard, use toolbar actions (to be wired to edge functions) to generate/update previews.

## Unlock Pro and publish
- Pro gating toggles editing/publishing. In Phase 1, flip `profiles.is_pro` in DB or add a simple UI toggle (to be wired).
- Publish calls the `publish-site` edge function to mark latest build as `published` and upsert a domain.

## Add a section or template
- Sections are `{ type, props }` and rendered by `SectionRenderer.tsx`.
- Add a new template via `site_templates` table with a `sections` JSON array.

## Scripts
- `dev`, `build`, `preview`, `test`, `lint`, `typecheck`, `seed:templates`

## Tests
- Unit tests for `extractFacts`, `SectionRenderer`, and paywall gating placeholder.

