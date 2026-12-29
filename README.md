# EventHub — campus event catalog

A standalone Angular 21 application for a student association. Browse six fictional February 2027 activities across five categories, filter the list, save favorites and open a dedicated page for each event. Three events are free. Times are campus local and prices use USD. Data and artwork ship with the project. No API, login or database is needed.

## Run locally

Tested with Node.js 20.19.4, npm 10.8.2, Angular 21.2.28, Angular CLI 21.2.34 and TypeScript 5.9.3. Use the local CLI via npm scripts. In the folder containing package.json run

```sh
npm ci
npm start
```

Open http://localhost:4200/ and stop the server with Ctrl+C. On Windows, use npm.cmd if PowerShell blocks npm.ps1. The first install needs internet access. Use `npm run build` for a production build in dist/eventhub-rayen/browser. A static host must serve index.html for application routes such as /events/2.

## Component guide

All component files are under src/app.

- **App** keeps Header visible and places the routed page in router-outlet.
- **Header** shows the brand and navigation. RouterLinkActive highlights Events or About.
- **EventList** reads its typed array from event-list/events.ts and derives the visible cards from list, category and favorites signals. It handles favoriteChange and updates the shared IDs.
- **EventCard** takes event and favorite inputs, formats prices and dates, links to details and emits the event ID when the heart is clicked.
- **EventDetails** receives the id route parameter as an input. It displays the matching record or an event-specific error.
- **About** explains how to use the catalog. Its code loads on first navigation through loadComponent.
- **NotFound** handles unmatched paths and offers a link back to the list.

The root-provided Favorites service stores unique selected IDs and computes the count. Selections survive in-app navigation and reset on reload. Category and favorites-only filters reset when the list component is recreated.

## Demonstration checklist

1. Open / and confirm the redirect to /events, six cards, active Events link and zero favorites.
2. Select Favorites before saving anything. Check “No events available” and use Show all events.
3. Choose Workshop. Save Creative Coding Lab, then select Favorites. One card should remain.
4. Open View details and check /events/1. Return via Events and remove the saved heart. The count returns to zero.
5. Try /events/999 and /events/abc for missing events, then /missing for the wildcard page.
6. In a fresh tab open /events, open Developer Tools, select Network and filter by JS. Click About. Find the new JavaScript chunk and the active About link. Revisit About without reloading and compare requests.
7. At 375 px width choose Sport. Check the single-column layout and the heart button.

## Repeat the browser checks

After npm ci, run these commands once to build and install the test browser, then run npm test. Rebuild after source edits.

```sh
npm run build
npx playwright-core install chromium --only-shell
npm test
```

smoke.cjs uses Playwright to serve compiled assets directly to Chromium by intercepting requests. It checks the flows above, records the lazy script request and refreshes the screenshots below. No running server is required for this test.

## Screenshots

### Full catalog
![Six event cards on desktop](screenshots/catalog.png)

### Event details
![Creative Coding Lab details](screenshots/details.png)

### Mobile filter
<img src="screenshots/mobile.png" alt="Sport filter and one favorite" width="320">
