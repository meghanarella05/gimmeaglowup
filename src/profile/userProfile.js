export function createDefaultUserProfile(overrides = {}) {
  return {
    stylePreferences: {
      styles: ['minimal'],
      avoidStyles: [],
      fitPreferences: ['balanced'],
      occasion: ['daily wear'],
    },
    colorPreferences: {
      preferredColors: ['beige', 'cream', 'white'],
      neutralPalette: true,
      avoidColors: [],
    },
    bodyProfile: {
      bodyType: 'unknown',
      fitGoals: [],
      areasToHighlight: [],
      areasToBalance: [],
    },
    budget: {
      min: 0,
      max: 0,
      currency: 'INR',
    },
    brandPreferences: {
      preferredBrands: [],
      avoidBrands: [],
    },
    materialPreferences: [],
    shoppingIntent: {
      category: 'tops',
      season: 'all-season',
      urgency: 'medium',
    },
    extraNotes: '',
    ...overrides,
  };
}

export function normalizeUserProfile(profile) {
  const base = createDefaultUserProfile();
  return {
    ...base,
    ...profile,
    stylePreferences: {
      ...base.stylePreferences,
      ...(profile?.stylePreferences || {}),
    },
    colorPreferences: {
      ...base.colorPreferences,
      ...(profile?.colorPreferences || {}),
    },
    bodyProfile: {
      ...base.bodyProfile,
      ...(profile?.bodyProfile || {}),
    },
    budget: {
      ...base.budget,
      ...(profile?.budget || {}),
    },
    brandPreferences: {
      ...base.brandPreferences,
      ...(profile?.brandPreferences || {}),
    },
    shoppingIntent: {
      ...base.shoppingIntent,
      ...(profile?.shoppingIntent || {}),
    },
  };
}