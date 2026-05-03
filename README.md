# Gapminder Bubble Chart

A D3 + React learning project visualising the [Gapminder](https://www.gapminder.org/) dataset made famous by Hans Rosling.

Countries with the most participants in a D3 course are highlighted by continent using colour; all others are shown in grey.

## Stack

- Vite + React (JavaScript)
- D3 — scales and tick calculations only; all rendering via React/SVG

## Run

```bash
npm install
npm run dev
```

## Data

- `data/gapminder.js` — country-level data (life expectancy, GDP per capita, population, continent)
- `data/d3course.js` — course participant counts per country used for highlighting
