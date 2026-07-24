import { normalizeUserProfile } from '../profile/userProfile.js';

function compact(parts) {
  return parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}

function unique(values) {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}

export function buildSearchQueries(profile) {
  const normalized = normalizeUserProfile(profile);
  const { shoppingIntent, stylePreferences, colorPreferences, budget, materialPreferences } = normalized;

  const category = shoppingIntent.category || 'fashion';
  const primaryStyle = stylePreferences.styles.slice(0, 3);
  const preferredColors = colorPreferences.preferredColors.slice(0, 3);
  const fits = stylePreferences.fitPreferences.slice(0, 2);
  const materials = materialPreferences.slice(0, 2);

  const queries = [
    compact([category, ...primaryStyle, ...preferredColors, ...fits, ...materials]),
    compact([category, 'neutral', ...preferredColors, ...fits]),
    compact([category, shoppingIntent.season, ...primaryStyle]),
  ];

  if (colorPreferences.neutralPalette) {
    queries.push(compact([category, 'beige cream ivory neutral', ...fits]));
  }

  if (budget?.max > 0) {
    queries.push(compact([category, `under ${budget.max}`, budget.currency, ...primaryStyle]));
  }

  return unique(queries);
}