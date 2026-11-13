# Rebuild

Personal training, nutrition and bloodwork tracker. A single-page web app with no backend that can be installed and used offline.

## ⚠️ Read before you push

`index.html` has personal health details written into it: the knee surgery, the March blood results, doctor names and a hospital phone number.
GitHub Pages on a free account only works with a **public** repo. Anyone with the link can see the page and the source.

Options:
- **Private repo + GitHub Pro.** Pages works on private repos with Pro, but the deployed site itself is still public.
- **Remove those details** from `index.html` before pushing.
- **Skip hosting.** Copy `index.html` to your phone and open it in a browser. You won't get the install-as-app or offline features.

Your **logged data** (weights, workouts, waist, new blood panels) is never uploaded. It stays in your phone's browser storage.

## Deploy to GitHub Pages

```bash
cd rebuild-app
git init
git add .
git commit -m "Rebuild tracker"
git branch -M main
git remote add origin https://github.com/<your-username>/rebuild.git
git push -u origin main
```

Then in the repo on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
Wait about a minute. The site will be at `https://<your-username>.github.io/rebuild/`.

## Install on your phone

- **Android (Chrome):** open the link → ⋮ menu → **Add to Home screen / Install app**.
- **iPhone (Safari):** open the link → Share → **Add to Home Screen**.

It then opens full-screen like an app and works offline.

## Updating

1. Edit `index.html`.
2. In `sw.js`, bump `VERSION` (e.g. `rebuild-v1` → `rebuild-v2`).
3. Commit and push. The phone picks up the new version the next time it opens the app online.

## Backups

Your data lives in **one browser on one device**. Clearing browser data or uninstalling the app deletes it.
Use **You → Download backup file** every couple of weeks, and **Restore from file** to move data to a new phone.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | App name, icon and colours for "Add to Home screen" |
| `sw.js` | Offline cache |
| `icons/` | App icons |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |
