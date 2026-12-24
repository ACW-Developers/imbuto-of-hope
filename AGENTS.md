# Project Architecture

- Use `PageHero` for interior page introductions so imagery, spacing, typography, and accessibility stay consistent while page bodies remain distinct.
- Store website images in `public/assets` and use direct `/assets/` string paths, not imported images or JSON pointers, so local static serving needs no runtime image transformation.
- Keep donations in one validated Stripe Checkout edge function for guest one-time and monthly gifts; do not expose secrets or add a webhook unless payment reconciliation is requested.
