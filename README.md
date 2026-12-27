# Abdelrahman Alaa Fawzy — Portfolio

"Bold creative" design (Concept C, chosen by Abdelrahman 2026-12-27): cream/ink/
cobalt/orange/lime, Archivo display + Inter body (self-hosted variable woff2 in
`assets/fonts/`, ~83KB total), hard shadows, pill role badges, tilted skills
marquee. Rebuilt 2026-12-27; NOT yet deployed — live site still serves v1
(backup in `v1-backup/`) until Abdelrahman approves the new screenshots.
Content source of truth:
`~/workspace/goals/full-time-software-sdet-role/files/portfolio-content.md`.

## Stack
Plain HTML / CSS / JavaScript. No build step, no dependencies, no external
requests. Deploys as-is to Vercel (project `abdelrahman-alaa`,
abdelrahman-alaa-fawzy.vercel.app): upload index.html, styles.css, script.js,
assets/ (Qaraar webp, 2 CV PDFs, fonts/).

## Features
- Focus variants: `?focus=sdet` / `?focus=fullstack` (headline + project order),
  plus on-page Balanced / Full-Stack / SDET switcher.
- Expandable "What I built" case-study details per project.
- Reduced-motion respected (marquee + transitions off).

## Run locally
```bash
cd ~/workspace/projects/abdelrahman-portfolio
python3 -m http.server 8765
# open http://localhost:8765/  (fonts need http, not file://)
```
