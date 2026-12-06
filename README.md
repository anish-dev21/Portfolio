# Anish Biswas — Portfolio

A bilingual personal portfolio built with static HTML, CSS, and JavaScript.

## Live sites

- [Portfolio on anishbiswas.de](https://anishbiswas.de/)
- [Standalone GitHub Pages copy](https://anish-dev21.github.io/portfolio-pages/)

## Repositories

- [Main portfolio](https://github.com/anish-dev21/Portfolio) — this repository and the source for the custom-domain site.
- [Standalone Pages copy](https://github.com/anish-dev21/portfolio-pages) — a separately deployed copy for the GitHub Pages URL.

## Run locally

From the repository root, start a local static server:

```sh
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Deployment

Pushing to `main` deploys this site through [`.github/workflows/pages.yml`](.github/workflows/pages.yml). This repository includes the custom-domain configuration for `anishbiswas.de`.

The standalone copy has its own Pages workflow and does not use the custom-domain configuration. Keep shared site changes in sync between the two repositories.
