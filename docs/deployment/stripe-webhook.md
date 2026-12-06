# Stripe webhook — production setup

The backend already expects webhooks at `/shop/orders/webhook` (see
`docker-compose.yml`'s `stripe` profile and
`backend/test/orders-webhook.e2e-spec.ts`). This doc wires that endpoint
up to a real Stripe account instead of the local `stripe-cli`.

## 1. Switch Stripe to live mode (when you're ready to take real payments)

Dashboard → toggle **Test mode** off (top right). Everything below has a
test-mode equivalent too if you want to rehearse this against
`sk_test_.../pk_test_...` first — same steps, just toggle test mode back on
and use the test-mode webhook endpoint/secret instead.

## 2. Get live API keys

**Developers → API keys**:
- `pk_live_...` → repo **variable** `STRIPE_PUBLISHABLE_KEY`
  (`github-actions.md`) — it's baked into the frontend bundle at build
  time, so it goes through GitHub Actions as a var, not into the k3s Secret.
- `sk_live_...` → k3s **Secret** key `STRIPE_SECRET_KEY`
  (`k3s-secrets.md`) — never a GitHub var/secret, since it's only ever
  used server-side by the backend pod directly.

## 3. Register the production webhook endpoint

Needs `api.sansesdevelopment.uk` already resolving and serving traffic
(ingress + DNS from the main README's step 1), since Stripe sends a real
test request to confirm the endpoint before letting you save it.

**Developers → Webhooks → Add endpoint**:
- Endpoint URL: `https://api.sansesdevelopment.uk/shop/orders/webhook`
- Events to send: at minimum `payment_intent.succeeded` and
  `payment_intent.payment_failed` (check `backend/src` for exactly which
  event types the webhook handler switches on, and select those — sending
  events the handler ignores is harmless but adds noise to the dashboard).

After saving, click into the endpoint → **Signing secret → Reveal** →
copy the `whsec_...` value.

## 4. Put the signing secret into the cluster

```bash
kubectl patch secret online-shop-secrets -n online-shop \
  --type merge \
  -p '{"stringData":{"STRIPE_WEBHOOK_SECRET":"whsec_the_real_value"}}'
kubectl rollout restart deployment/backend -n online-shop
```

## 5. Verify it end to end

**Developers → Webhooks → your endpoint → Send test webhook**, pick
`payment_intent.succeeded`, send it, and check:

```bash
kubectl logs -n online-shop deployment/backend --tail=100
```

The Stripe dashboard also shows the response code Stripe got back
(200 = handler accepted + verified the signature; 400 usually means the
`STRIPE_WEBHOOK_SECRET` in the cluster doesn't match what's shown in the
dashboard — re-check step 4).

Then run an actual test purchase with a real card in a small amount (or a
Stripe test card if you're rehearsing in test mode) to confirm the order
row updates the way `orders-webhook.e2e-spec.ts` asserts it does locally.

## Local dev note

This doesn't replace `docker-compose.yml`'s `stripe` profile
(`stripe/stripe-cli` container forwarding to `app-backend:3001`) — that's
still the right tool for local development, since it doesn't need a
publicly reachable URL at all. This doc is specifically for the deployed
cluster, which Stripe can reach directly.
