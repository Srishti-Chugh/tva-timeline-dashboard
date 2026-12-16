# TVA Timeline Monitor

An unofficial, fan-made interactive explainer of the multiverse "spine" from *Avengers: Endgame* to the run-up to *Avengers: Doomsday*. Step through 20 events, see which ones branch, cross, destroy or reshape timelines, then cancel an event and watch a simple model work out what happens to everything after it.

Not affiliated with Marvel or Disney. Contains spoilers for films and shows released before *Doomsday*.

## Run it

The page loads `data/timeline.json`, so it must be served over http. Double-clicking `index.html` will not work.

```bash
cd tva-timeline-monitor
python3 -m http.server 8000
```

Then open http://localhost:8000. Alternatives: `npx serve`, or the "Live Server" extension in VS Code. No build step and no dependencies.

## What is in the folder

| Path | What it is |
|---|---|
| `index.html` | Page structure |
| `styles.css` | All styling, including the CRT monitor look |
| `app.js` | Rendering, navigation, filters and the model |
| `data/timeline.json` | The 20 events (the only story data) |
| `assets/` | Images (logo, mascot, portraits). Git-ignored, see below |

## Controls

- **Next / Prev, arrow keys, or the numbered strip** move between events. Filter pills (category, reality) dim other events and limit navigation to the matches.
- **Explore what-ifs** switches modes. Pick an event and press **Cancel this event** to run the model.
- Sliders in "Play with the numbers" illustrate the TVA backlog and incursion maths. They do not feed the cancel result.

## The data

Each event in `data/timeline.json` has `id`, `sequence`, `title`, `source_project`, `category` (`BRANCH`, `CROSSING`, `DESTRUCTION`, `SYSTEM_SHIFT`), `status`, `affected_realities`, `caused_by`, `leads_to` and `summary`. Edit the JSON and reload. The summaries and links are interpretation, not official canon.

## The model (plain words)

When you cancel an event, `sim()` in `app.js` runs 3,000 simulated timelines. An event happens if one of its causes is active and that link "fires" (85% by default), or by a small 3% chance on its own. Cancelling forces one event off, and the same random draws are reused for the baseline so the comparison is fair. All numbers are assumptions, set in the `MODEL` block at the top of the script.

## Images

`assets/` holds the TVA logo, the Miss Minutes artwork and the character portraits. They are studio artwork, so `.gitignore` keeps them out of the repo. Without them the page still works: portraits fall back to simple figures and the logo is hidden.

## Put it online (GitHub Pages)

1. Create a GitHub repo and push this folder.
2. Repo Settings, Pages, deploy from the `main` branch, root folder.
3. Open the link GitHub gives you. It will show the fallback avatars, since the images are not in the repo.

## Licence

Add your own licence file for the code. Marvel and Disney own the characters, logos and artwork referenced here.
