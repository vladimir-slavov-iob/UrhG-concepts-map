# UrhG Concepts

A static, interactive version of the supplied UML diagram of software and data concepts in the German Act on Copyright and Related Rights (Urheberrechtsgesetz, UrhG), with German statutory excerpts and links to the English translation.

## Run locally

No installation or build step is required.

```sh
npm start
```

Then open <http://localhost:8000>. Any static HTTP server works, for example:

```sh
python3 -m http.server 8000
```

Deploy `index.html`, `styles.css`, `data.js`, and `app.js` to any static host (including GitHub Pages). Keep both original SVG files in the deployed directory if you want the attribution link to the source diagram to work.

## Explore

- **Hover** over a concept to preview the original German statutory text and follow the English translation link.
- **Click or tap** a concept to keep the German text open in the reading panel.
- **Tab / Shift+Tab** moves between concepts; **Enter or Space** selects one; **Escape** closes a hover preview.
- Use the **zoom controls** or horizontal scrolling on small screens.
- Share direct links such as `index.html#database-work`, `index.html#computer-program`, or `index.html#database`.

## Concepts and provisions

| Concept | German | Main provisions shown |
| --- | --- | --- |
| Element | Element | § 4(1); explicitly marked as not independently defined |
| Work | Werk | § 2(2) |
| Data | Daten | § 4(1); explicitly marked as not separately defined |
| Literary work | Sprachwerk | § 2(1) no. 1 |
| Computer program | Computerprogramm | § 69a(1), (3), and (4) |
| Collection | Sammelwerk | § 4(1) |
| Database work | Datenbankwerk | § 4(2) |
| Database | Datenbank | § 87a(1), with links to §§ 87b and 87d |

The UI distinguishes the source diagram’s conceptual hierarchy from the legal distinction between copyright in a database work and the database producer’s separate sui generis right. Not every database is a copyright-protected database work.

## Sources

Statutory quotations were checked against the German Federal Ministry of Justice’s online publication:

- [Current German UrhG](https://www.gesetze-im-internet.de/urhg/)
- [English UrhG translation](https://www.gesetze-im-internet.de/englisch_urhg/), translated by **Ute Reusch**, including amendments through **23 October 2024**

This project is a reference aid, not legal advice.

## Source diagram and attribution

The diagram is adapted and redrawn from **Robbie Morrison**, “Urheberrechtsgesetz (UrhG): Software and data related definitions,” release 10+ (2021), supplied here as:

- `urhg-defns-plainsvg.svg` (used as the primary reference because it avoids Inkscape-only editor metadata)
- `urhg-defns-inkscape-1-4-2.svg`

Original licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Changes include a new responsive visual design, German statutory excerpts, updated legal context, accessible controls, and interactive reading panels. The UML “is a” and “contains” relationships are retained from the source model.

## Files

- `index.html` — semantic page and inline SVG diagram
- `styles.css` — responsive design, tooltip, inspector, and accessibility states
- `data.js` — concept metadata, German statutory quotations, and German statute and English translation URLs
- `app.js` — hover/focus previews, selection, deep links, and zoom
- `tests/` — dependency-free Node.js data and static integrity tests

## Validate

Requires Node.js 18 or newer:

```sh
npm test
npm run check
```

The site uses no remote fonts, frameworks, analytics, or other frontend dependencies.
