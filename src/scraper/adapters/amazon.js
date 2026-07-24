import { createScrapedProduct } from '../types.js';

async function getPuppeteer() {
  try {
    return await import('puppeteer');
  } catch {
    throw new Error('puppeteer is not installed. Add it before calling scrapeAmazon().');
  }
}

export async function scrapeAmazon(query, { maxResults = 20, browser } = {}) {
  const puppeteer = await getPuppeteer();
  const ownsBrowser = !browser;
  const activeBrowser = browser || (await puppeteer.default.launch({ headless: true }));

  try {
    const page = await activeBrowser.newPage();
    await page.goto(`https://www.amazon.in/s?k=${encodeURIComponent(query)}`, { waitUntil: 'networkidle2' });

    const results = await page.evaluate((limit) => {
      const anchors = Array.from(document.querySelectorAll('a'));
      const items = [];

      for (const anchor of anchors) {
        const title = anchor.textContent?.replace(/\s+/g, ' ').trim() || '';
        const href = anchor.getAttribute('href') || '';
        const image = anchor.querySelector('img')?.getAttribute('src') || null;

        if (!title || !href || !href.includes('/dp/')) {
          continue;
        }

        items.push({
          source: 'amazon',
          title,
          url: href.startsWith('http') ? href : `https://www.amazon.in${href}`,
          image,
        });

        if (items.length >= limit) {
          break;
        }
      }

      return items;
    }, maxResults);

    return results.map((item) => createScrapedProduct(item));
  } finally {
    if (ownsBrowser) {
      await activeBrowser.close();
    }
  }
}