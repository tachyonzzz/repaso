# Repaso

A Spanish study tool for Capítulos 1 to 6: levelled lessons, spaced-repetition review, timed challenges, a cumulative final with timed cram sessions (10 minutes to 5 hours), a Max review of every word and grammar point that repeats misses until they are mastered, and maps of South and Central America, and per-person profiles.

It is a static site with no build step and no server. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8765
```

## How it is organised

| Folder | What is in it |
| --- | --- |
| `js/content/` | One data file per chapter (`ch1.js` … `ch6.js`) and the map (`map.js`). Add a chapter by adding a file and a `<script>` tag. |
| `js/exercises/` | Exercise generators (`gen-*.js`), grading (`check.js`) and widgets (`widgets.js`). Add an exercise type by registering a variant and a widget. |
| `js/core/` | Storage and profiles, spaced repetition, Spanish helpers (conjugation, numbers, clock), sessions, XP and achievements. |
| `js/ui/` | Screens, the lesson player, challenges, the Final tab and sign-in. |
| `tools/` | `validate.js` builds every exercise without a browser and checks the content. `autoplay.js` plays sessions in the browser for testing. |

```bash
node tools/validate.js
```

## Accounts and saving

- **Always on:** "this device only" profiles (a name and an optional PIN). Progress lives in that browser's localStorage and is never sent anywhere.
- **Optional cloud accounts:** email and password sign-in, with progress copied to a free Supabase project a few seconds after each change and merged back in on sign-in, so a person can continue on another device. Off until `js/config.js` is filled in: follow `supabase/SETUP.md`.
- **Class control panel:** `admin.html` shows every account's progress to people on the admins list (`supabase/admin.sql`).
- Signing out of an account waits for the last save, then removes the local copy from that device.
- `tools/mock-supabase.js` is a small local stand-in for testing the account flow without a real project.

## Data and privacy

With cloud accounts off, nothing leaves the browser. With them on, each person's email and progress document are stored in the Supabase project; row-level rules (`supabase/setup.sql`) let a person read and write only their own row.
