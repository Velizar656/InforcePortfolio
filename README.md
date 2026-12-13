# INFORCE Interactive Portfolio

A static portfolio website created for Velizar Sinapov's application to the INFORCE Programming Internship. It includes a personal portfolio and learning plan, plus two functional pages: Food.app and Weather.app.

## Improvements for the assignment

- Refined the interface with responsive layouts, shared navigation, active-page indicators, and a light/dark theme available on every page.
- Added **Food.app**, a recipe search page that displays up to five meals with images, categories, and expandable cooking instructions.
- Added **Weather.app**, a city search page showing current conditions and daily minimum/maximum temperatures.
- Kept the interactive learning plan with three initial goals, add/edit/delete actions, completion status, filters, validation, and progress indicators.

## Technology and project structure

- HTML5, CSS3, and vanilla JavaScript; no external libraries or runtime dependencies.
- Goals and the selected theme are saved in browser `localStorage`.
- HTML, styles, API access, page behavior, and shared navigation are separated into their respective files and folders.
- User-provided goal text is rendered with `textContent`; editing and deletion use accessible in-page dialogs.

```text
inforce-portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── apps.css
│   ├── food-app.css
│   ├── goal-dialog.css
│   └── weather-app.css
├── components/
│   ├── foodManagerAi/
│   │   ├── api/themealdb.js
│   │   └── foodManager/app.js
│   ├── mainPage/app.js
│   ├── navigation/
│   │   ├── navigation.js
│   │   └── navigation.css
│   └── weatherManagerAi/
│       ├── api/open-meteo.js
│       └── weatherManager/app.js
├── pages/
│   ├── food-app.html
│   └── weather-app.html
├── README.md
├── TESTS.md
├── REPORT.md
└── SOURCES.md
```

## API integrations

- **TheMealDB** — Food.app calls the public `search.php?s=` endpoint without an API key. Search terms should be entered in English. Results include up to five recipes with an image, name, category, and instructions.
- **Open-Meteo** — Weather.app uses the Geocoding API to find a city and the Forecast API to retrieve current and daily weather data. No API key is required; temperatures are shown in Celsius.

Both API pages include a **Refresh** action that clears the search and results and returns the page to its initial state.

## Technical decisions

- The site uses static HTML, CSS, and JavaScript so it can be hosted without a server-side application or build step.
- Shared navigation and theme behavior live in `components/navigation/`; page-specific API requests and rendering are kept in separate modules.
- `localStorage` keeps the learning plan and theme between visits in the same browser. Learning goals are not synchronized between devices.
- The API providers were selected because the required public endpoints can be used without API keys.

## Run locally

From the project directory, start any static HTTP server. For example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. Food.app and Weather.app require an internet connection to retrieve live API data.

## Public deployment

- Live website: [inforce-portfolio.vercel.app](https://inforce-portfolio.vercel.app/)
- Source code: [github.com/Velizar656/InforcePortfolio](https://github.com/Velizar656/InforcePortfolio)

## Tests performed

- Ran `node --check` on all JavaScript files in `components/`.
- Manually checked the initial learning goals, adding and validating goals, duplicate detection, editing, confirmed and cancelled deletion, status changes, filters, progress calculations, and persistence after reload.
- Checked that HTML-like goal text is displayed as text instead of being inserted as markup.
- Tested Food.app with a valid search (`chicken`), a search with no results, recipe instructions, and **Refresh**.
- Tested Weather.app with a valid city (`Sofia`), an invalid city, the displayed weather values, and **Refresh**.
- Checked navigation and theme persistence across pages.
- Reviewed responsive layouts at the viewport widths listed in [TESTS.md](TESTS.md).

## AI assistance

Codex was used to support implementation. I reviewed the source code and manually tested the project, and I am prepared to explain its main functions and technical decisions.
