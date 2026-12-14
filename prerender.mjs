// Runs after `vite build`: writes the rendered page into dist/index.html so
// visitors and crawlers get the full content without running JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { render } from './.prerender/prerender.js';

const marker = '<div id="root"></div>';
const page = await readFile('dist/index.html', 'utf8');
if (!page.includes(marker)) throw new Error('dist/index.html has no empty #root to fill');

await writeFile('dist/index.html', page.replace(marker, () => `<div id="root">${render()}</div>`));
await rm('.prerender', { recursive: true });
