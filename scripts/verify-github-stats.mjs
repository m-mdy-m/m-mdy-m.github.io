import { readFileSync } from 'node:fs';

const read = (path) => {
  try {
    return readFileSync(path, 'utf8');
  } catch {
    throw new Error(`Expected generated page was not found: ${path}`);
  }
};

const index = read('dist/projects/index.html');
const gland = read('dist/projects/glandjs/index.html');

const checks = [
  ['project index includes a numeric Stars value', /<strong>\d+<\/strong><small>stars<\/small>/.test(index)],
  ['project index includes a numeric Forks value', /<strong>\d+<\/strong><small>forks<\/small>/.test(index)],
  ['Gland page includes a numeric Stars value', /<strong>\d+<\/strong><small>Stars<\/small>/.test(gland)],
  ['Gland page includes a numeric Forks value', /<strong>\d+<\/strong><small>Forks<\/small>/.test(gland)],
  ['Gland page includes its primary language', /TypeScript<\/strong><small>Primary language<\/small>/.test(gland)],
  ['Gland page has no client-side loading placeholders', !/Loading…|<strong>—<\/strong>/.test(gland)],
];

let failed = false;
for (const [label, passed] of checks) {
  console.log(`${passed ? 'PASS' : 'FAIL'} ${label}`);
  if (!passed) failed = true;
}

if (failed) process.exit(1);
