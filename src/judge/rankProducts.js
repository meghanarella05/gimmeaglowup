import { normalizeUserProfile } from '../profile/userProfile.js';

function dedupeByUrl(products) {
  const seen = new Set();
  const deduped = [];

  for (const product of products) {
    const key = product.url || `${product.source}:${product.title}`;
    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    deduped.push(product);
  }

  return deduped;
}

function scoreProduct(profile, product) {
  let score = 0;
  const signals = [];
  const title = `${product.title || ''} ${product.description || ''} ${(product.tags || []).join(' ')}`.toLowerCase();

  for (const style of profile.stylePreferences.styles) {
    if (style && title.includes(style.toLowerCase())) {
      score += 15;
      signals.push(`style:${style}`);
    }
  }

  for (const color of profile.colorPreferences.preferredColors) {
    if (color && title.includes(color.toLowerCase())) {
      score += 12;
      signals.push(`color:${color}`);
    }
  }

  for (const fit of profile.stylePreferences.fitPreferences) {
    if (fit && title.includes(fit.toLowerCase())) {
      score += 10;
      signals.push(`fit:${fit}`);
    }
  }

  for (const material of profile.materialPreferences) {
    if (material && title.includes(material.toLowerCase())) {
      score += 8;
      signals.push(`material:${material}`);
    }
  }

  if (profile.colorPreferences.neutralPalette && /(beige|cream|ivory|white|taupe|sand|nude)/.test(title)) {
    score += 10;
    signals.push('neutral-palette');
  }

  if (profile.budget?.max > 0 && typeof product.price === 'number' && product.price <= profile.budget.max) {
    score += 10;
    signals.push('within-budget');
  }

  if (profile.budget?.max > 0 && typeof product.price === 'number' && product.price > profile.budget.max * 1.25) {
    score -= 20;
    signals.push('over-budget');
  }

  if (Array.isArray(profile.stylePreferences.avoidStyles)) {
    for (const avoidStyle of profile.stylePreferences.avoidStyles) {
      if (avoidStyle && title.includes(avoidStyle.toLowerCase())) {
        score -= 20;
        signals.push(`avoid-style:${avoidStyle}`);
      }
    }
  }

  return {
    title: product.title,
    url: product.url,
    image: product.image ?? null,
    score: Math.max(0, Math.min(100, score)),
    why_it_matches: signals.length ? `Matched signals: ${signals.join(', ')}` : 'Limited direct match signals available.',
    matched_signals: signals,
    source: product.source,
  };
}

export function fallbackRankProducts(profile, products, { limit = 10 } = {}) {
  const normalized = normalizeUserProfile(profile);
  return dedupeByUrl(products)
    .map((product) => scoreProduct(normalized, product))
    .sort((left, right) => right.score - left.score)
    .filter((product) => product.score >= 40)
    .slice(0, limit)
    .map(({ source, ...rest }) => rest);
}

export async function rankProductsWithJudge(profile, products, judgeFn) {
  const normalized = normalizeUserProfile(profile);
  const deduped = dedupeByUrl(products);

  if (typeof judgeFn !== 'function') {
    const selected = fallbackRankProducts(normalized, deduped);
    return {
      selected,
      rejected_count: Math.max(0, deduped.length - selected.length),
      notes: 'Fallback ranking used because no judge function was provided.',
    };
  }

  const result = await judgeFn({ profile: normalized, products: deduped });
  return result;
}