# redirect-map-validator

`redirect-map-validator` checks a WordPress to Next.js redirect map for the three failure modes that kill rankings post-migration: missing URLs from the old sitemap, missing URLs Google Search Console still knows about, and live crawl 404s on pages that used to return 200. Runs in under 30 seconds on a 500-URL site.

## Why this exists

In a 10k-site Google study, 53% of mobile traffic bounced off pages slower than 3 seconds. That is the cliff every WordPress site with plugin bloat is sitting on. A rebuild fixes the speed problem, but only if the redirect map is right. This tool checks the map before launch.

## What it validates

- Every URL in `old-sitemap.xml` has a matching entry in the redirect map
- Every URL Google Search Console still reports traffic for has a redirect
- Every `to:` target in the map returns HTTP 200 on a live crawl
- No redirect chain exceeds one hop
- No loops

## Inputs

- `redirects.json` — the migration redirect map (array of `{from, to, status}`)
- `old-sitemap.xml` — the pre-migration sitemap
- `gsc-pages.csv` — a Search Console export of the top 1k URLs
- `--target https://new-site.com` — the new live domain to crawl

## Output

- `report.json` — machine-readable findings grouped by failure mode
- `report.md` — human-readable summary with counts and sample URLs
- `middleware.ts` — optional generated Next.js middleware for the validated map

## Install

```bash
npm install -g redirect-map-validator
```

## Usage

```bash
redirect-map-validator \
  --map ./redirects.json \
  --sitemap ./old-sitemap.xml \
  --gsc ./gsc-pages.csv \
  --target https://new-site.com \
  --out ./report.md
```

## Status

v0.1, pre-release. Expect breaking changes until v1.0.

## License

MIT. See [LICENSE](LICENSE).
