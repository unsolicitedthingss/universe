# Meghna's Universe
**Edit:** everything personal is in `config.js` (set `birthDate`, turn off the landing page with `birthday.enabled:false`). Put new images in `assets/`.

**Run:** `python3 -m http.server` in this folder, then open http://localhost:8000

**Deploy free:** create a GitHub repo, upload the *contents* of this folder, then Settings > Pages > Deploy from a branch > main / root.

**Test the letter again:** add `?reset` to the URL. localStorage only remembers per browser and device, so it can show again elsewhere (or after clearing data). Truly once-only needs a backend; replace `store` in `app.js`.

**Privacy:** a GitHub Pages site is reachable by anyone with the link, including her photo.
