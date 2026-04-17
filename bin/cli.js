#!/usr/bin/env node
import { run } from '../src/index.js';

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h') || args.length === 0) {
  console.log(`redirect-map-validator v0.1.0

Validate a WordPress to Next.js redirect map.

Usage:
  redirect-map-validator --map <path> --sitemap <path> --gsc <path> --target <url> [--out <path>]

Options:
  --map       Path to redirects.json (array of {from, to, status})
  --sitemap   Path to the pre-migration sitemap.xml
  --gsc       Path to Search Console pages CSV export
  --target    New live domain to crawl (e.g. https://new-site.com)
  --out       Report output path (default: ./report.md)
  --help, -h  Show this message

Status: pre-release. Breaking changes expected until v1.0.
`);
  process.exit(0);
}

const parsed = parseArgs(args);
run(parsed).catch(err => {
  console.error(err.message);
  process.exit(1);
});

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    if (key.startsWith('--')) {
      out[key.slice(2)] = argv[i + 1];
      i++;
    }
  }
  return out;
}
