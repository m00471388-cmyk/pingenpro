# PinGen Pro — Complete Fresh Setup Guide

> **Domain:** `pingen.pro`
> This guide walks you through deploying PinGen Pro from scratch on a fresh domain.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Project Setup (Lovable Cloud)](#step-1-project-setup)
3. [Custom Domain](#step-2-custom-domain)
4. [Secrets Configuration](#step-3-secrets-configuration)
5. [Database Setup](#step-4-database-setup)
6. [Stripe Setup (Fresh)](#step-5-stripe-setup)
7. [Email Setup (Resend)](#step-6-email-setup)
8. [Pinterest API (Optional)](#step-7-pinterest-api-setup)
9. [Admin First-Time Setup](#step-8-admin-setup)
10. [Post-Setup Checklist](#step-9-post-setup-checklist)
11. [Complete Data Checklist](#complete-data-checklist)
12. [Troubleshooting](#troubleshooting)

---

## Prerequisites

- A **Lovable** account (Pro or Business plan for custom domain)
- A **Stripe** account (for payments)
- A **Resend** account (for transactional + marketing emails)
- Access to DNS settings for `pingen.pro`
- **(Optional)** Pinterest Developer account

---

## Step 1: Project Setup

1. Open your project in Lovable
2. Lovable Cloud is already enabled — no external backend account needed
3. All backend functions deploy automatically when you publish

---

## Step 2: Custom Domain

### Add Domain in Lovable

1. Go to **Project Settings → Domains**
2. Click **Connect Domain** and enter `pingen.pro`
3. Also add `www.pingen.pro` as a separate entry

### DNS Records (at your registrar)

| Type | Name      | Value              |
|------|-----------|--------------------|
| A    | `@`       | `185.158.133.1`    |
| A    | `www`     | `185.158.133.1`    |
| TXT  | `_lovable`| *(copy from Lovable's verification dialog)* |

4. Wait for DNS propagation (up to 72 hours, usually minutes)
5. Once verified, set `pingen.pro` as **Primary** domain
6. SSL is provisioned automatically

---

## Step 3: Secrets Configuration

Go to **Project Settings → Secrets** (or Cloud → Secrets) and add:

| Secret Name               | Value                                      | Where to Get It |
|---------------------------|--------------------------------------------|-----------------|
| `FRONTEND_URL`            | `https://pingen.pro`                       | Your domain |
| `STRIPE_SECRET_KEY`       | `sk_live_...`                              | [Stripe Dashboard → API Keys](https://dashboard.stripe.com/apikeys) |
| `STRIPE_WEBHOOK_SECRET`   | `whsec_...`                                | Stripe Webhook endpoint settings (see Step 5) |
| `RESEND_API_KEY`          | `re_...`                                   | [Resend Dashboard → API Keys](https://resend.com/api-keys) |
| `PINTEREST_CLIENT_ID`     | *(optional)*                               | Pinterest Developer App |
| `PINTEREST_CLIENT_SECRET` | *(optional)*                               | Pinterest Developer App |

> **Important:** `FRONTEND_URL` must be `https://pingen.pro` (no trailing slash). This is used by all backend functions for redirects and email links.

---

## Step 4: Database Setup

### Option A — Fresh Database (Recommended)

1. Go to **Cloud → Database → Run SQL**
2. The schema is created automatically by Lovable Cloud migrations
3. Run `supabase/seed.sql` to populate:
   - Plans (Free, Pro at $19/mo, Business at $49/mo)
   - Plan features and limits
   - Site settings (branding, colors, SEO, homepage content)
   - SEO settings for all public pages
   - Footer links
   - App configuration
   - **Blog posts** (5 sample articles)
   - **Feature flags** (6 default flags)
   - Lead magnet configuration

### Option B — Existing Database

If migrating from a previous deployment, the database schema is already set. Just update the `site_url` in site_settings:

```sql
UPDATE site_settings 
SET value = jsonb_set(value, '{site_url}', '"https://pingen.pro"')
WHERE key = 'seo_global';
```

---

## Step 5: Stripe Setup (Fresh Account)

### 1. Create Products

In [Stripe Dashboard → Products](https://dashboard.stripe.com/products):

| Product    | Monthly Price | Annual Price |
|------------|--------------|--------------|
| **Pro**    | $19/month    | $15/month ($180/year) |
| **Business** | $49/month | $39/month ($468/year) |

### 2. Copy IDs

After creating products and prices, note:
- **Product IDs** (e.g., `prod_xxx`)
- **Monthly Price IDs** (e.g., `price_xxx`)
- **Annual Price IDs** (e.g., `price_yyy`)

### 3. Update Code

Edit `src/lib/stripe.ts` with your new Price and Product IDs.

### 4. Update Database

Update the `plans` table with your Stripe IDs:

```sql
UPDATE plans SET 
  stripe_product_id = 'prod_YOUR_PRO_PRODUCT',
  stripe_price_id = 'price_YOUR_PRO_MONTHLY',
  annual_stripe_price_id = 'price_YOUR_PRO_ANNUAL'
WHERE slug = 'pro';

UPDATE plans SET 
  stripe_product_id = 'prod_YOUR_BIZ_PRODUCT',
  stripe_price_id = 'price_YOUR_BIZ_MONTHLY',
  annual_stripe_price_id = 'price_YOUR_BIZ_ANNUAL'
WHERE slug = 'business';
```

### 5. Create Webhook

In [Stripe Dashboard → Webhooks](https://dashboard.stripe.com/webhooks):

1. Click **Add endpoint**
2. Endpoint URL: Use your `VITE_SUPABASE_URL` value from `.env` and append `/functions/v1/stripe-webhook`
   - Example: `https://elkgyipcytryvnajiiaf.supabase.co/functions/v1/stripe-webhook`
3. Select events:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
4. Copy the **Signing Secret** (`whsec_...`) and add it as `STRIPE_WEBHOOK_SECRET` in your secrets

---

## Step 6: Email Setup (Resend)

### 1. Add Domain in Resend

1. Go to [Resend → Domains](https://resend.com/domains)
2. Click **Add Domain** and enter `pingen.pro`

### 2. Add DNS Records

Resend will provide DNS records. Add these at your registrar:

| Type  | Name                        | Value                          |
|-------|-----------------------------|--------------------------------|
| TXT   | `resend._domainkey`         | *(provided by Resend)*         |
| TXT   | `@` or `pingen.pro`        | `v=spf1 include:amazonses.com ~all` |
| CNAME | `resend._domainkey`         | *(provided by Resend)*         |
| TXT   | `_dmarc`                    | `v=DMARC1; p=none`            |

3. Wait for verification in Resend dashboard
4. Once verified, emails will send from `noreply@pingen.pro`

### 3. Auth Emails (Lovable Cloud)

Auth emails (signup confirmation, password reset) are handled by the `auth-email-hook` backend function. This uses Lovable's built-in email system with your custom templates.

To set up the auth email domain:
1. Go to **Cloud → Email** in Lovable
2. Follow the domain setup flow for `pingen.pro`
3. The `auth-email-hook` function deploys automatically

---

## Step 7: Pinterest API Setup (Optional)

Only needed if you want real Pinterest posting (not sandbox mode).

1. Go to [Pinterest Developer Portal](https://developers.pinterest.com/)
2. Create an App
3. Set redirect URI to: `<your-backend-url>/functions/v1/pinterest-oauth-callback`
4. Add secrets:
   - `PINTEREST_CLIENT_ID`
   - `PINTEREST_CLIENT_SECRET`

The app starts in **sandbox mode** by default, which is fine for testing.

---

## Step 8: Admin Setup

1. **Publish** the app from Lovable
2. Visit `https://pingen.pro/auth` and create your account
3. Navigate to `https://pingen.pro/admin/setup`
4. Click **Claim Admin** — this only works if no admin exists yet
5. You now have full access to the admin dashboard at `/admin`

### Admin Dashboard Features

- `/admin` — Overview dashboard
- `/admin/users` — User management
- `/admin/plans` — Plan & pricing management
- `/admin/subscriptions` — Subscription overview
- `/admin/blog` — Blog post editor
- `/admin/appearance` — Theme & branding
- `/admin/seo` — SEO settings per page
- `/admin/settings` — Site settings, announcements, promotions, free tool limits, scheduler limits
- `/admin/api-keys` — API key management
- `/admin/api-monitoring` — API gateway analytics & error tracking
- `/admin/pinterest` — Pinterest integration settings

### Admin Unlimited Access

Admin users automatically get **unlimited access** to all features:

- **All plan features unlocked** — `isPro` and `isBusiness` return `true` regardless of the database plan
- **Unlimited credits** — Credits are never deducted; `canUseCredits` always returns `true`
- **API access** — Full API access without a Business subscription
- **No paywalls** — All upgrade modals and feature gates are bypassed

This is enforced in two places:
1. **Frontend hooks** (`useSubscription` and `useCredits`) detect admin role and override limits
2. **Database** (`deduct_credits` function) respects `monthly_allowance = -1` for unlimited usage

After claiming admin, optionally run these SQL commands to update database records for consistency:

```sql
UPDATE subscriptions SET plan_id = 'business', updated_at = now()
WHERE user_id = (SELECT user_id FROM user_roles WHERE role = 'admin' LIMIT 1);

UPDATE user_credits SET monthly_allowance = -1, credits_remaining = 0, updated_at = now()
WHERE user_id = (SELECT user_id FROM user_roles WHERE role = 'admin' LIMIT 1);
```

---

## Step 9: Post-Setup Checklist

- [ ] Domain `pingen.pro` is verified and active in Lovable
- [ ] `www.pingen.pro` redirects to `pingen.pro`
- [ ] `FRONTEND_URL` secret is set to `https://pingen.pro`
- [ ] `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` are configured
- [ ] Stripe webhook is receiving events (check Stripe dashboard)
- [ ] `RESEND_API_KEY` is configured
- [ ] `pingen.pro` domain is verified in Resend
- [ ] Test signup → confirm email arrives from `noreply@pingen.pro`
- [ ] Test login → dashboard loads correctly
- [ ] Test forgot password → reset email arrives, `/reset-password` works
- [ ] Test Stripe checkout → subscription activates
- [ ] Admin role is claimed at `/admin/setup`
- [ ] Seed data is loaded (plans, features, site settings, blog, flags)
- [ ] Pinterest connection works (if configured)
- [ ] Blog has content at `/blog`
- [ ] All legal pages render (`/terms`, `/privacy`, `/refund-policy`, `/cookie-policy`)
- [ ] Sitemap loads correctly
- [ ] OG image displays on social share
- [ ] API gateway responds at `/v1/usage` with valid API key
- [ ] Cloudflare Worker proxies `api.pingen.pro` correctly (if configured)
- [ ] `/admin/api-monitoring` shows request logs

---

## Complete Data Checklist

Every table that needs seed data for a working deployment:

| Table | Rows Needed | Source |
|-------|-------------|--------|
| `plans` | 3 (Free, Pro, Business) | `seed.sql` |
| `plan_features` | 27 (9 per plan) | `seed.sql` |
| `site_settings` | 11 config entries | `seed.sql` |
| `app_config` | 17 entries | `seed.sql` |
| `seo_settings` | 21 page paths | `seed.sql` |
| `footer_links` | 22 links | `seed.sql` |
| `blog_posts` | 5 sample posts | `seed.sql` |
| `feature_flags` | 6 defaults | `seed.sql` |
| `lead_magnets` | 1 default | `seed.sql` |
| `admin_approved_emails` | 1 (your email) | Manual via `/admin/setup` |
| `user_roles` | 1 admin row | Auto via `/admin/setup` |
| `profiles` | Auto-created | Via signup trigger |
| `subscriptions` | Auto-created | Via signup trigger |
| `user_credits` | Auto-created | Via signup trigger |

Tables that are **empty by default** and populated by user activity:
`generated_pins`, `scheduled_pins`, `pinterest_accounts`, `pinterest_boards`, `rss_feeds`, `referrals`, `api_keys`, `contact_messages`, `email_subscribers`, `usage_history`, `drip_email_log`, `scheduler_logs`, `user_templates`, `user_limit_overrides`, `plan_change_history`, `hidden_templates`

---

## Troubleshooting

### Missing Signup Trigger (Critical)

**Symptom:** New user signs up but credits show 0, no admin access, profile missing.

**Cause:** The `on_auth_user_created` trigger on `auth.users` is missing. This commonly happens when a project is cloned/remixed — the `handle_new_user()` function is copied but the trigger attachment is not.

**How to detect:**
```sql
SELECT tgname FROM pg_trigger WHERE tgname = 'on_auth_user_created';
```
If this returns 0 rows, the trigger is missing.

**Fix — Create the trigger:**
```sql
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
```

**Fix — Backfill an existing user account:**

Replace `YOUR_USER_ID` with the user's UUID (find it in Cloud → Database → `auth.users` table) and `YOUR_EMAIL` with their email:

```sql
-- 1. Create profile
INSERT INTO profiles (user_id, email, referral_code)
VALUES ('YOUR_USER_ID', 'YOUR_EMAIL', substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))
ON CONFLICT (user_id) DO NOTHING;

-- 2. Create subscription (free plan)
INSERT INTO subscriptions (user_id, plan_id, status)
VALUES ('YOUR_USER_ID', 'free', 'active')
ON CONFLICT DO NOTHING;

-- 3. Create credits
INSERT INTO user_credits (user_id, credits_remaining, monthly_allowance, period_start, period_end)
VALUES ('YOUR_USER_ID', 25, 25, now(), now() + interval '30 days')
ON CONFLICT DO NOTHING;

-- 4. Grant admin role (only if email is in admin_approved_emails)
INSERT INTO user_roles (user_id, role)
VALUES ('YOUR_USER_ID', 'admin')
ON CONFLICT DO NOTHING;
```

After running this, the user should **log out and log back in** to refresh their session.

### Blog Page Shows No Content

**Cause:** The `blog_posts` table is empty. Run the blog posts section of `seed.sql`, or create posts via the admin dashboard at `/admin/blog`.

### Domain not verifying
- Check DNS records with [DNSChecker.org](https://dnschecker.org)
- Ensure no conflicting A records exist
- Wait up to 72 hours for propagation

### Emails not sending
- Verify `pingen.pro` domain status in Resend
- Check `RESEND_API_KEY` is correct
- Check backend function logs in Cloud for errors

### Stripe webhook not working
- Verify the webhook URL matches your project's backend URL
- Check `STRIPE_WEBHOOK_SECRET` matches the webhook's signing secret
- Test with Stripe CLI: `stripe trigger checkout.session.completed`

### Credits not updating after payment
- Check the `stripe-webhook` function logs
- Verify `check-subscription` function works: test from profile page
- Ensure plans table has correct `stripe_price_id` values

### Pinterest OAuth failing
- Verify redirect URI in Pinterest Developer Portal matches exactly
- Check `PINTEREST_CLIENT_ID` and `PINTEREST_CLIENT_SECRET` are set
- Review `pinterest-oauth-callback` function logs

### Feature Flags Not Working
- Ensure `feature_flags` table has rows (run seed.sql feature flags section)
- Features default to **disabled** if the flag row doesn't exist
- Toggle flags via admin dashboard at `/admin/feature-flags`

---

## Architecture Overview

```
pingen.pro (Frontend — React + Vite + Tailwind)
    ├── Lovable Cloud (Backend)
    │   ├── Database (PostgreSQL)
    │   ├── Auth (Email + Google SSO)
    │   ├── Backend Functions (20+ serverless functions)
    │   └── Storage (user uploads)
    ├── Stripe (Payments)
    ├── Resend (Transactional emails)
    ├── Pinterest API (Optional — pin posting)
    └── api.pingen.pro (Cloudflare Worker proxy → API Gateway)
```

## API Gateway

The `api-gateway` backend function provides a REST API for programmatic access (Business plan users).

### Endpoints

| Method | Path | Description | Credits |
|--------|------|-------------|---------|
| POST | `/v1/pins/generate` | Generate pin titles/descriptions via AI | 1 |
| GET | `/v1/templates` | List available pin templates | 0 |
| GET | `/v1/usage` | Check remaining credits & usage | 0 |

### Authentication

All requests require an `x-api-key` header with a valid API key generated from `/admin/api-keys` or by Business users from their profile.

### Example

```bash
curl -X POST https://api.pingen.pro/v1/pins/generate \
  -H "x-api-key: pk_abc123..." \
  -H "Content-Type: application/json" \
  -d '{"title": "10 Summer Recipes", "niche": "food"}'
```

### Monitoring

All API requests are logged to `api_request_logs` and visible at `/admin/api-monitoring` with:
- Request volume charts (hourly/daily)
- Error rate tracking
- Per-key usage breakdown
- Credits consumed

---

## Cloudflare Worker (Custom API Domain)

To serve the API from `api.pingen.pro` instead of the raw backend URL:

### 1. Create Worker

In [Cloudflare Dashboard → Workers](https://dash.cloudflare.com/):

1. Create a new Worker named `pingen-api-proxy`
2. Paste this code:

```javascript
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const targetUrl = `YOUR_SUPABASE_URL/functions/v1/api-gateway${url.pathname}${url.search}`;

    const headers = new Headers(request.headers);
    headers.set("Host", new URL(targetUrl).host);

    const response = await fetch(targetUrl, {
      method: request.method,
      headers,
      body: request.method !== "GET" ? request.body : undefined,
    });

    const newResponse = new Response(response.body, response);
    newResponse.headers.set("Access-Control-Allow-Origin", "*");
    newResponse.headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    newResponse.headers.set("Access-Control-Allow-Headers", "Content-Type, x-api-key");

    return newResponse;
  },
};
```

### 2. Add Custom Domain

1. Go to Worker → Settings → Triggers → Custom Domains
2. Add `api.pingen.pro`
3. Cloudflare auto-configures DNS (no manual records needed)

### 3. Verify

```bash
curl https://api.pingen.pro/v1/usage -H "x-api-key: pk_your_key"
```

---

## Key Backend Functions

| Function | Purpose |
|----------|---------|
| `create-checkout` | Creates Stripe checkout sessions |
| `stripe-webhook` | Handles Stripe subscription events |
| `customer-portal` | Opens Stripe billing portal |
| `check-subscription` | Syncs subscription status |
| `ai-generate` | AI pin title/description generation |
| `api-gateway` | REST API for programmatic access |
| `auth-email-hook` | Custom auth email templates |
| `send-welcome-email` | Welcome email on signup |
| `send-nurture-emails` | Drip campaign (Day 2, Day 5) |
| `send-credits-alert` | Low credits notification |
| `pinterest-connect` | Initiates Pinterest OAuth |
| `pinterest-oauth-callback` | Completes Pinterest OAuth |
| `pinterest-create-pin` | Posts pins to Pinterest |
| `pinterest-scheduler` | Cron-based pin scheduler |
| `generate-sitemap` | Dynamic XML sitemap |
| `generate-robots` | Dynamic robots.txt |
