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
const usingFallback = index.includes('data-repository-source="fallback"');
const glandUsingFallback = personal.includes('data-repository-source="fallback"');

const checks = [
  ['project index contains all four organization groups',
    ['cdin-editor', 'glandjs', 'medishen', 'papyrxis'].every((name) => index.includes(name))],
  ['project index contains a useful repository list',
    uniqueSlugs.length >= (usingFallback ? 12 : 15)],
  ['every listed repository has a generated detail page',
    uniqueSlugs.every((slug) => existsSync('dist/projects/' + slug + '/index.html'))],
  ['private and fork-only examples are excluded',
    !/XORON5|ZINX|bootOS/i.test(index)],
  ['Gland page shows Stars accurately or marks unavailable stats',
    glandUsingFallback
      ? /<strong>Unavailable<\/strong><small>Stars<\/small>/.test(personal)
      : /<strong>\d+<\/strong><small>Stars<\/small>/.test(personal)],
  ['Gland page shows Forks accurately or marks unavailable stats',
    glandUsingFallback
      ? /<strong>Unavailable<\/strong><small>Forks<\/small>/.test(personal)
      : /<strong>\d+<\/strong><small>Forks<\/small>/.test(personal)],
  ['Gland page shows its primary language or marks it unavailable',
    glandUsingFallback
      ? /<strong>Unavailable<\/strong><small>Primary language<\/small>/.test(personal)
      : /TypeScript<\/strong><small>Primary language<\/small>/.test(personal)],
  ['organization repository detail pages are generated', Boolean(cdin)],
  ['repository index has no loading placeholders',
    !/Loading…/.test(index) && (usingFallback || !/<strong>—<\/strong>/.test(index))],
];

let failed = false;
for (const [label, passed] of checks) {
  console.log((passed ? 'PASS ' : 'FAIL ') + label);
  if (!passed) failed = true;
}

if (failed) process.exit(1);
