# CODMunity BO7 Reticle Tracker MVP

This project is a front-end MVP/prototype for a CODMunity BO7 Reticle Tracker. It is inspired by CODMunity tracker pages and uses public CODMunity-hosted visual assets for prototyping purposes only. It does not use copied site code, a backend, authentication, routing, or database storage.

The app reads BO7 reticle challenge data from `data/raw/MASTER_BO7.xlsx`, imports the `BO7 Reticles` sheet into `src/data/reticles.json`, and saves user progress locally in the browser.

## Install

```bash
npm install
```

## Import Reticle Data

```bash
npm run import:reticles
```

The import script reads `data/raw/MASTER_BO7.xlsx`, uses the `BO7 Reticles` sheet, excludes `Iron Sight` and `PrismaTech Affirm 2x`, preserves spreadsheet optic names, and writes `src/data/reticles.json`. The original Excel files are never modified.

## Run Locally

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Future CSV Loader

The visible MVP uses the generated local JSON file. The service layer still includes a future-ready CSV loader for developers who want to wire a public spreadsheet source later. A CSV source should use the same columns:

- `ID`
- `Reticle Name`
- `OpticName`
- `Challenge`
- `ReticleGrind`
- `Image`
- `Order`

## Adapting This Prototype

A CODMunity developer can adapt this MVP by replacing the local JSON data layer with the official data source, wiring progress to authenticated user storage, swapping the prototype styling into the production design system, and integrating the single-page tracker into the real site routing. The stable reticle key is based on `grind`, `opticName`, `name`, and `challenge`, so older local progress can survive data refreshes when those fields remain unchanged.
