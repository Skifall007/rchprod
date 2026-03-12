<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1K1iNkGrLWwAe2GzISsIDbluVsfko1pun

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Add Supabase keys in `.env.local`:
   `VITE_SUPABASE_URL=...`
   `VITE_SUPABASE_ANON_KEY=...`
4. In Supabase SQL Editor, run `supabase/setup.sql`
5. Run the app:
   `npm run dev`

## Supabase Data Model

The app now reads data from Supabase tables:

- `projects`
- `services`
- `testimonials`

Main integration files:

- `lib/supabase.ts` (client)
- `data/supabaseData.ts` (queries + mapping)

Fallback behavior:

- If Supabase is not configured or unavailable, the app falls back to `data/mockData.ts`.

## Quick Setup Checklist

1. Create a Supabase project.
2. Copy project URL and anon key.
3. Put keys into `.env.local`.
4. Execute `supabase/setup.sql`.
5. Restart `npm run dev`.

## Notes

- Read access is public via RLS policies for website visitors.
- Write access in SQL script is limited to authenticated users.
- You can edit content directly in Supabase Table Editor after seeding.
