// Renders resume-source/resume-en.html to public/resume/Salma_Borchani_Resume_EN.pdf
// Requires Playwright with Chromium (npx playwright install chromium if missing).
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(join(root, 'resume-source', 'resume-en.html')).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: join(root, 'public', 'resume', 'Salma_Borchani_Resume_EN.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true });
await browser.close();
console.log('Wrote public/resume/Salma_Borchani_Resume_EN.pdf');
