import { loadStripe } from "@stripe/stripe-js";

// Stripe publishable key provided by the user
const STRIPE_PUBLISHABLE_KEY =
  "pk_test_51OTjURBQWp069pqTmqhKZHNNd3kMf9TTynJtLJQIJDOSYcGM7xz3DabzCzE7bTxvuYMY0IX96OHBjsysHEKIrwCK006Mu7mKw8";

// Initialize Stripe
export const stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);

export { STRIPE_PUBLISHABLE_KEY };
