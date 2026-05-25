# Suspension Log

A mobile-first web app for logging and tuning MTB suspension settings.
Built with React + Vite. Zero external UI dependencies.

## Quick start

```bash
npm install
npm run dev        # localhost:5173
npm run build      # outputs to dist/
```

## Deploy to Netlify

```bash
npm run build
# drag the dist/ folder onto app.netlify.com/drop
```

## Project structure

```
src/
  data/suspensionData.js   # All fork + shock specs — edit here to add models
  hooks/useLocalStorage.js
  components/
    Icons.jsx
    SagBar.jsx
    FieldRow.jsx
    PillGroup.jsx
    Toast.jsx
    Onboarding.jsx
    FrontPane.jsx
    RearPane.jsx
    TiresPane.jsx
    LogPane.jsx
  styles/global.css
  App.jsx
  main.jsx
```

## Adding a model

Add an entry to `FORK_DB` or `SHOCK_DB` in `suspensionData.js`,
then add the `<option>` to the dropdown in `FrontPane.jsx` or `RearPane.jsx`.

## Roadmap

- [ ] Export setup as shareable image / PDF
- [ ] Side-by-side setup comparison
- [ ] Strava integration for ride location
- [ ] Native app via Capacitor or Expo
- [ ] Cloud sync via Supabase
