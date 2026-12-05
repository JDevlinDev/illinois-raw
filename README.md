# Illinois RAW

**Illinois Resource Analytics Watchdog** · [illinoisraw.com](https://illinoisraw.com)

Illinois RAW is a watchdog. It starts from the raw record: case files, court filings, and the data Illinois institutions leave behind. It analyzes where the state's resources go and how its systems treat the people who depend on them, and it publishes what the record shows.

The first research project is built on housing cases. The reporting goes wherever the records lead.

This repository is the site: a newspaper front page, story pages made for long reading, and a home for the research.

## The look

Paper, ink, and one red. Serif headlines, hairline rules, square corners, no shadows. Light by day and dark by night, following the reader's own setting.

The whole design is on one page at `/styleguide`.

## Run it

```sh
npm install
npm run dev
```

Before publishing a change:

```sh
npm run check
npm run lint
npm run build
```

## Built with

[SvelteKit](https://svelte.dev/docs/kit), [Svelte 5](https://svelte.dev), and [Graffiti](https://graffiti-ui.com).
