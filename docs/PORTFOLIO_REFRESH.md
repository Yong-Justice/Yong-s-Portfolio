# Portfolio refresh notes

## Scope

This refresh preserves the existing bilingual editorial design and adds a fuller catalogue of web, data, Android and product work. Project descriptions are drawn from the corresponding repository documentation, the existing portfolio case studies, the two supplied CVs and Vercel project/deployment records.

## Status labels

- **Live demo** means a working public URL was identified. It does not imply production customer usage.
- **Portfolio MVP / prototype** means the application is a demonstration and may use fictional records, browser-local persistence or simulated roles.
- **Private source** means the repository is not linked publicly.
- **Android build pending** means the repository's own notes say the Android app has not yet been compiled or tested on a device. No APK is offered until one is built and checked.
- **Synthetic data** means the dashboard values are illustrative and are not real user or business performance.

## Android project boundaries

### DocuSafe
The repository's 21 December 2026 build report says the Android application was not compiled or run and no APK was produced. Database schema and row-level security tests were recorded as passed. The backend type-check and full admin build were not completed in that report.

### Areniq Gateway
The repository status report records 72 passing tests for the pure Kotlin core. Android screens, Room persistence and device integration have not been compiled or run. The automation has not been tested against real MTN or Orange menus. No APK is available.

## CV and profile details to confirm

The two supplied CVs list **Institute of Management and Entrepreneurship** for the Software Engineering degree and HND. The publicly indexed LinkedIn profile currently displays **ICT University** under education. The portfolio uses the supplied CV wording pending confirmation.

The CV page uses the browser's print dialog to save the web CV as PDF. It does not link to a static PDF because the previous configured PDF paths were not present in the portfolio repository.

## Build checks

Run:

```bash
npm ci
npm run lint
npm run typecheck
npm run build
```

The GitHub Actions workflow `.github/workflows/portfolio-verification.yml` runs the same checks for the main branch, the refresh branch and pull requests targeting main.

## Deployment

The Vercel project associated with the portfolio domain appears under the **yong-justices-projects** team. The connected Vercel integration in the current session only lists the separate **Areniq** team; access to the portfolio's Vercel project is not granted here. Do not merge or claim a production deployment based only on this source update.
