export const PRODUCT_SOURCES = ['amazon', 'myntra', 'other'];

export function createScrapedProduct(input) {
  return {
    source: input.source,
    title: input.title,
    url: input.url,
    image: input.image ?? null,
    price: input.price ?? null,
    currency: input.currency ?? null,
    rating: input.rating ?? null,
    reviewCount: input.reviewCount ?? null,
    description: input.description ?? null,
    extractedText: input.extractedText ?? null,
    tags: input.tags ?? [],
  };
}