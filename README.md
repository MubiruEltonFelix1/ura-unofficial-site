# Uganda tax guide · unofficial V3

A static, browser-based prototype. Run `python3 -m http.server 8080` and open http://localhost:8080. No build or API keys are needed. Use HTTPS or localhost for offline installation.

- `data.js` holds service destinations and Lucide icon data.
- `app.js` renders hash routes, search, the preparation guide, calendar and example records.
- `v3.js` holds estimates, local preferences, the topic finder and learning pages.
- `sw.js` caches the local interface for offline use. External sites require connectivity.

Profile choices, saved links, recent services and display settings use browser storage. No taxpayer credentials are requested. The dashboard is fictional. Ask URA matches topics locally. Only the primary navigation and search button have alternative language labels.

Estimates use PwC Uganda summaries linked in the calculator. Recheck the rates and thresholds before relying on them. Import duty requires an applicable rate. It does not calculate total vehicle clearance costs.

## Browser checks

Install playwright-core in a parent directory and Chromium at /usr/bin/chromium. With the local server running, use `node tests/journeys.cjs` and `node tests/offline.cjs`. These check responsive journeys and offline operation. They do not certify accessibility, translations or tax compliance.
