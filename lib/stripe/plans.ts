export const STRIPE_PLANS = {
  pro: { priceId: process.env.STRIPE_PRO_PRICE_ID!, name: "Pro", buildsLimit: 100, storageLimit: 5000 * 1024 * 1024 },
  team: { priceId: process.env.STRIPE_TEAM_PRICE_ID!, name: "Team", buildsLimit: 500, storageLimit: 20000 * 1024 * 1024 },
};
