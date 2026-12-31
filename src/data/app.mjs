// Facts about the app, in one place. Source of truth: the ai-catalog-match repository
// (app/lib/limits.server.ts, packages/core/src/types.ts) and the App Store listing.
export const SITE = 'https://pontespecchio.com';
export const EMAIL = 'support@pontespecchio.com';
export const APP = {
  name: 'Pontespecchio AI Catalog Match',
  store: 'https://apps.shopify.com/ai-catalog-match',
  guide: '/guides/ai-catalog-match',
  privacy: '/privacy/ai-catalog-match',
  maxProducts: 20,
  maxVariants: 250,
  plans: [
    { name: 'Free', price: '$0', per: '', checks: '10 manual checks per month', weekly: 'No weekly check' },
    { name: 'Basic', price: '$9.99', per: 'per month', checks: '10 manual checks per day', weekly: 'Automatic weekly check on up to 20 products, with an email when something new differs', pitch: 'Fix something, then check again the same day' }
  ]
};
