# Repaso

A Spanish study tool for Capítulos 1 to 6: levelled lessons, spaced-repetition review, timed challenges, a cumulative final with a South America map, and per-person profiles.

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

## Data and privacy

Profiles and progress are stored in the visitor's own browser (localStorage). Nothing is sent to a server, so progress does not follow a person to another device unless they save and restore a backup from Settings.
