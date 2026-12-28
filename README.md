# Patrick Deng — Professional portfolio
Static, responsive portfolio for GitHub Pages. No framework, package manager, build process, database, or third-party JavaScript is required.

## Preview locally
Open `index.html` in a browser or, from this directory, run:
```bash
python3 -m http.server 8000
```
Visit http://localhost:8000.

## Publish as a GitHub Pages user site
1. Create a **public** repository named `pattydeng8760.github.io` in your GitHub account. Do not include a generated README; this folder already has one.
2. Copy the contents of this folder (including the hidden `.nojekyll` file) to the root of the repository, or use the Git commands below from this directory:
```bash
git init -b main
git add .
git commit -m "Add professional portfolio"
git remote add origin https://github.com/pattydeng8760/pattydeng8760.github.io.git
git push -u origin main
```
3. In the repository, open **Settings → Pages**. Select **Deploy from a branch**, `main`, and `/ (root)`. Save.
4. When deployment completes, visit https://pattydeng8760.github.io/.

GitHub documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Contents
- `index.html`: professional overview
- `research.html`: research programme, computational methods, and media gallery locations
- `publications.html`: journal, under-review, and conference publications
- `projects.html`: public GitHub project directory, with responsive category filters
- `experience.html`: work history, education, research, honours, and leadership
- `tutoring.html`: tutoring profile, courses, and contact
- `styles.css`: shared visual design, responsive layout, accessible states
- `script.js`: mobile navigation, project filters and research media rendering
- `media.js`: research media configuration
- `assets/`: portrait, resume, real cavity solver demonstration, research figures and videos

## Add CFD images or videos
Put images and videos approved for publication in `assets/media/`. Then add entries to the corresponding array in `media.js`. Use the matching data-media key in research.html for JavaScript galleries.

For example:
```js
vgt: [
  {type: 'image', src: 'assets/media/qr-invariants.webp', alt: 'Q-R invariant plot for the primary vortex', caption: 'Velocity-gradient tensor invariants in a wingtip vortex (LES).'}
],
dilatation: [
  {type: 'video', src: 'assets/media/dilatation.mp4', poster: 'assets/media/dilatation-poster.jpg', caption: 'Frequency-filtered dilatation field near the airfoil edge.'}
],
```

For videos, add a `captions` property pointing to a WebVTT file where spoken audio is present. Videos are not autoplayed. Missing media are displayed as clearly labeled draft placeholders while SHOW_MEDIA_PLACEHOLDERS is true; change it to false before publication if desired. Use compressed web-quality assets (not full-resolution simulation data); large videos may be better externally hosted and linked.

## Review before publishing
- Confirm the public resume, public GitHub portrait, professional email, and tutoring email are suitable for public display.
- Confirm tutoring rates and course availability: the current listing includes $45/hr (100/200-level) and $50/hr (300/400-level), but the site asks students to verify current rates.
- Confirm the DOI for “Aerodynamic and aeroacoustic response of iced airfoils at moderate angle of attack”; the resume lists conflicting AIAA conference paper numbers (3146 versus DOI ending in 3416), so the DOI is omitted until reconciled.
- Review research details and any images or videos for publication/IP restrictions, especially proprietary industry work.
- Current resume date: December 2026. Update employment, publication statuses, and copyright as needed.

## Project demonstration provenance
`assets/cavity-streamlines.png` is a real numerical result generated with the public Lid_Driven_Cavity repository (commit prefix `efcd02e`), using the included `assets/cavity-demo.toml`: Re = 100, 48×48 mesh, SIMPLE coupling, central convection scheme, converged residual tolerance 1e-5. This is a demonstration of the open-source solver, not a doctoral LES result.

## Content sources
- Patrick Deng's supplied resume
- Public GitHub repositories: https://github.com/pattydeng8760
- UASU Tutor Registry: https://www2.su.ualberta.ca/services/infolink/tutor/registry/tutor/967/

## Revision notes
- The homepage is industry-first: your professional title and transferable engineering skills are emphasized, with publications on their own page.
- The public LinkedIn profile was consulted for coursework and background; the complete Skills section requires sign-in. The skills list also uses your resume, prior experience, and repository documentation. Verify the software and tools list against your current LinkedIn profile.
- The profile uses `assets/portrait-enhanced.png` (1254 × 1254 AI-assisted restoration of your 460 × 460 public headshot). The unmodified portrait is retained as `assets/portrait-original.jpg`. Review the restoration for likeness before publication; switch the portrait src to the original if preferred.
- The wingtip animation is a web-optimized copy of your supplied `IsoQ_Dilatation_Combo.mp4`. It is silent and retains the original visual content.
- The source-localization charts are Figures 3 and 6 from your 2026 AIAA/CEAS paper, Source Localization of Airfoil Tip Noise From Surface Pressure (DOI: 10.2514/6.2026-3212). Captions and links identify the paper.
- The three CD airfoil cases and the wingtip DMD visualization use MP4 copies of the AVI files in the same directories.

## Quick editing guide

Extract the ZIP archive and open the **patrick-deng-portfolio** folder in a plain-text code editor such as Visual Studio Code. Open the source directory, not the standalone preview HTML file. Edit the original files, save, and refresh `index.html` in your browser (or run `python3 -m http.server 8000` in the folder and visit http://localhost:8000).

### Change text
Use the appropriate page file: `index.html` (homepage and skills), `research.html` (research descriptions), `publications.html` (publication list), `projects.html` (projects), `experience.html` (experience), or `tutoring.html` (tutoring). Search for the words you want to change (Cmd+F on macOS). Edit the text between HTML tags, not the tags or attributes, unless intentionally editing a link.

Example:
```html
<h2>Technical skills</h2>
```
Change the words inside the tags to:
```html
<h2>Skills and expertise</h2>
```

Edit the source-localization figure captions in `media.js` and the six video captions in `research.html`.

### Add a research video
Copy a video figure in `research.html` into the appropriate media panel. Update the MP4 path, accessible label, optional poster and caption. Keep preload="none" to defer large transfers until playback.

### Adjust the portrait
The portrait keeps its native 1254 × 1254 px image but uses a maximum display width of 390px on desktop (290px on mobile), with `height:auto` to keep its proportions. Search `.portrait-frame` in `styles.css` to adjust display widths. The raw image file resolution should remain unchanged.

### Save or publish changes
Work in the extracted folder. Zip the folder again if you want to send it back to ChatGPT. Once your repository is set up, copy the edited source files to your GitHub Pages repository and commit/push them. The standalone preview is a snapshot and will not automatically reflect those edits; use the source pages for ongoing editing.
