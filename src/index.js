export async function run(opts) {
  const required = ['map', 'sitemap', 'gsc', 'target'];
  const missing = required.filter(k => !opts[k]);
  if (missing.length) {
    throw new Error(`Missing required flags: ${missing.map(k => `--${k}`).join(', ')}`);
  }

  console.log('redirect-map-validator v0.1.0');
  console.log('This is a pre-release scaffold. Implementation lands in v0.2.');
  console.log('');
  console.log('Inputs received:');
  console.log(`  map:     ${opts.map}`);
  console.log(`  sitemap: ${opts.sitemap}`);
  console.log(`  gsc:     ${opts.gsc}`);
  console.log(`  target:  ${opts.target}`);
  console.log(`  out:     ${opts.out || './report.md'}`);
}
