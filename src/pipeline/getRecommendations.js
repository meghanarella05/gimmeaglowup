import { buildSearchQueries } from '../scraper/buildSearchQueries.js';
import { scrapeAmazon } from '../scraper/adapters/amazon.js';
import { scrapeMyntra } from '../scraper/adapters/myntra.js';
import { rankProductsWithJudge } from '../judge/rankProducts.js';

export async function collectProducts(profile, { sources = ['amazon', 'myntra'], maxResultsPerSource = 20, browser } = {}) {
  const queries = buildSearchQueries(profile);
  const collected = [];

  for (const query of queries) {
    if (sources.includes('amazon')) {
      collected.push(...(await scrapeAmazon(query, { maxResults: maxResultsPerSource, browser })));
    }

    if (sources.includes('myntra')) {
      collected.push(...(await scrapeMyntra(query, { maxResults: maxResultsPerSource, browser })));
    }
  }

  return collected;
}

export async function getRecommendations(profile, { sources, maxResultsPerSource, browser, judgeFn } = {}) {
  const products = await collectProducts(profile, { sources, maxResultsPerSource, browser });

  return rankProductsWithJudge(profile, products, judgeFn);
}