# Illinois RAW

The website of the Illinois Resource Analytics Watchdog, [illinoisraw.com](https://illinoisraw.com): reporting and research, laid out as a newspaper.

Built with SvelteKit 3 and Svelte 5, and styled with [Graffiti](https://graffiti-ui.com). The tooling matches `matters-app`.

## Developing

```sh
npm install
npm run dev     # start the site
npm run check   # type-check the site
npm run lint    # check formatting and lint
npm run build   # build every page as a file
```

## Where things live

- `src/lib/site.ts` holds the site's name, address, sections, and navigation.
- `src/lib/content/` holds stories. `types.ts` is the shape of a story, `stories.ts` is the one place pages get stories from, and `placeholder.ts` is filler to delete once there are real stories.
- `src/lib/components/` holds the components, each with its own styles.
- `src/routes/` holds the pages: the front page, `/stories/[slug]`, `/sections/[section]`, `/research`, `/about`, and `/styleguide`.

## Styles

- `src/lib/styles/themes/theme-newsprint.css` holds token values: colors, fonts, corners.
- `src/app.css` names the tokens and holds the text styles every page shares: `kicker`, `headline`, `dek`, `meta`, and `section-label`.
- `src/routes/+layout.svelte` holds the site frame, the `frame-page` wrapper, and the `story-row` grid.
- Everything else is in the `<style>` block of the component or page that uses it.

`/styleguide` shows every token, text style, and component on one page. It is not linked from the site and is kept out of search results.
