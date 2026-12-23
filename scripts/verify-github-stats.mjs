import { existsSync, readFileSync } from 'node:fs';

const read = (path) => {
  try {
    return readFileSync(path, 'utf8');
  } catch {
    throw new Error('Expected generated page was not found: ' + path);
  }
};

const index = read('dist/projects/index.html');
const links = [...index.matchAll(/href="\/projects\/([^"]+)"/g)].map((match) => match[1]);
const uniqueSlugs = [...new Set(links)];
const personal = read('dist/projects/glandjs/index.html');
const cdin = read('dist/projects/cdin/index.html');

const checks = [
  ['project index contains all four organization groups',
    ['cdin-editor', 'glandjs', 'medishen', 'papyrxis'].every((name) => index.includes(name))],
  ['project index includes a substantial live repository list', uniqueSlugs.length >= 15],
  ['every listed repository has a generated detail page',
    uniqueSlugs.every((slug) => existsSync('dist/projects/' + slug + '/index.html'))],
  ['private and fork-only examples are excluded',
    !/XORON5|ZINX|bootOS/i.test(index)],
  ['Gland page includes a numeric Stars value', /<strong>\d+<\/strong><small>Stars<\/small>/.test(personal)],
  ['Gland page includes a numeric Forks value', /<strong>\d+<\/strong><small>Forks<\/small>/.test(personal)],
  ['Gland page includes its primary language', /TypeScript<\/strong><small>Primary language<\/small>/.test(personal)],
  ['organization repository detail pages are generated', Boolean(cdin)],
  ['project index has no client-side loading placeholders', !/Loading…|<strong>—<\/strong>/.test(index)],
];

let failed = false;
for (const [label, passed] of checks) {
  console.log((passed ? 'PASS ' : 'FAIL ') + label);
  if (!passed) failed = true;
}

if (failed) process.exit(1);
