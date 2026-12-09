# EmoDialect-Trans (frontend prototype)

React + Vite + TypeScript prototype for Noakhali/Chittagong dialect analysis. **All results are demo data; no AI model is connected.**

## Run (open this folder in VS Code, then its terminal)
```bash
npm install
npm run dev      # then open the printed localhost URL
npm run build    # production build (type-checks first)
```
Requires Node 18+. Fonts load from Google Fonts (fallbacks are built in).

## Replace the mock with the trained model
Edit **`src/services/analysisService.ts`**, function **`analyzeSentence(sentence)`**. Keep the `AnalysisResult` return type
(`src/types/index.ts`) and set `demoMode: false`. UI -> `analyzeSentence` -> Backend -> Model. Remove `EXAMPLES`' canned answers when done.

## Deploying on Vercel
`vercel.json` rewrites all routes to `index.html` so refreshing `/reports`, `/history` etc. works. Build command `npm run build`, output `dist`.

## Professional edition
Dashboard, History and Reports rebuilt on a shared data layer (`src/services/store.ts`, `src/AppContext.tsx`). Stored entries are validated; corrupted ones are ignored. Sample records are flagged and excluded from statistics unless you tick “Include sample records”. A top-level error boundary shows a message instead of a blank page. PDF = browser print dialog (Save as PDF); no PDF library is bundled.

## Multipage version
Routes: `/` home, `/analysis`, `/dashboard`, `/history`, `/dialects`, `/reports`, `/about`, 404. Uses `react-router-dom` (BrowserRouter). In production, host with an SPA fallback to `index.html` so refreshing a route works (`npm run preview` and `npm run dev` already do this). Reports: print-to-PDF from the browser (Bengali renders correctly) and CSV export. Dashboard/reports are computed only from saved history.

## Added in the enhanced version
Dark mode, hero with CTAs, dialect selector (user-selected vs automatic), emotion visualization (only the detected emotion has a demo score), comparison view, explanation panel, sample Word Explorer (`src/data/vocabulary.ts`, unverified), searchable/filterable history, HTML report download (`src/services/report.ts`; print to PDF from the browser), 4-question feedback, project info dashboard.
Not included: dialect map (shown as Coming soon), active-nav highlighting.

## Structure
`src/components` UI pieces · `src/services` mock service · `src/hooks` localStorage hook · `src/i18n.ts` Bangla/English text · `src/types` shared types.

Dialect example sentences are illustrative; have a native speaker review them.
