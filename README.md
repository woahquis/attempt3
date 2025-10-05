See ENV vars and deploy on Vercel.

## Double opt-in newsletter
- ENV: set **RESEND_API_KEY** (or **SENDGRID_API_KEY**) and optional **NEWSLETTER_FROM** (e.g., 'FinWise AI <noreply@finwiseai.io>')
- Also set **PUBLIC_BASE_URL** to your production URL (e.g., https://finwiseai.io)
- Flow: POST /api/newsletter → stores subscriber as `pending` + emails confirm link → /confirm → /api/confirm-subscription → sets `confirmed`

## Extra SEO
- Added OpenGraph/Twitter tags + JSON-LD on homepage
