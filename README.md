# Rebuild

A personal training, meal and weigh-in tracker. It's a single-page web app with no server and no login, and it works offline once it's installed on your phone. It uses the same look as Spend Log.

## What's inside

| Tab | What it does |
|---|---|
| **Today** | Today's session, a tick for each of the 5 meals, water (6 × 500 ml), the morning weigh-in, and "Mark today done". The bars on the top card show how this week is going. |
| **Train** | Pick any weekday. Each exercise has a moving photo demo and a **Watch short** button that opens YouTube Shorts for that exact move. Tick sets on gym days and rounds on circuit days. Knee rules are at the bottom. |
| **Fuel** | The fixed meal plan in grams, with the calorie and protein total for each meal. Switches for breakfast option A or B and for whether you've bought whey yet. Also has the marinade, prep rules, supplements and the party rule. |
| **Progress** | Weigh-ins, weekly averages, how this week compares with last week against the 0.5–1 kg target, and a 4-week calendar showing how closely you followed the plan. |
| **You** | Light or dark mode, start and goal weight, and backup and restore. |

### Weekly plan

| Day | Session |
|---|---|
| Mon | 30 min treadmill, then Chest + Triceps |
| Tue / Thu / Sat | Bodyweight circuit with warm-up and cool-down |
| Wed | 30 min treadmill, then Back + Biceps |
| Fri | 30 min treadmill, then Legs + Shoulders (knee-safe) |
| Sun | Rest |

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `sw.js` | Offline cache |
| `manifest.webmanifest` | App name, icon and colours for "Add to Home screen" |
| `icons/` | App icons |
| `img/ex/` | Exercise photos, two frames each |

The exercise photos come from [Free Exercise DB](https://github.com/yuhonas/free-exercise-db), which is public domain (Unlicense).

## Put it online (GitHub Pages)

Go to **Settings → Pages → Build and deployment**, set Source to **Deploy from a branch**, choose **main** and **/ (root)**, then save. After a minute or two the app is at `https://<your-username>.github.io/personal-gym-tracker/`.

This repo is **public**, so don't add personal medical details, test results or names to `index.html`. Anything you log (weights and ticks) stays on your phone and is never uploaded.

## Add it to your phone

- **Android (Chrome):** open the link, tap the ⋮ menu, then tap **Add to Home screen**.
- **iPhone (Safari):** open the link, tap **Share**, then tap **Add to Home Screen**.

## Updating the app

1. Edit the files.
2. In `sw.js`, raise `VERSION`, for example from `rebuild-v2` to `rebuild-v3`.
3. Push the change. Then open the app on your phone, close it fully and open it again.

## Backups

Your log lives in one browser on one phone, and clearing browser data deletes it. Tap **You → Download backup** every week or so. To move to a new phone, use **Restore from file** there. Weigh-ins saved by the old version of the app are carried over automatically.
