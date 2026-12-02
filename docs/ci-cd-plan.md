# CI/CD plan — reference only (not wired up yet)

This is a learning doc, not a working pipeline. It explains *why* the current
`.github/workflows/deploy.yaml` needs to be split up, what each new workflow
would do, and how the Stripe webhook fits in. Nothing here is live — apply it
when you're ready.

## Why one file isn't enough

`deploy.yaml` currently mixes three different concerns in one job:
install deps, generate Prisma, run tests, and (eventually) build/push images —
all for every path change, with no real database and no frontend involved.
That makes it impossible to reason about "did the backend break on its own?"
vs "did the whole stack break together?" separately. Splitting by concern
lets each workflow answer one question, fail fast on the cheap question, and
only spend CI minutes on the expensive question (full stack) when it's
actually warranted.

## The test pyramid, mapped to workflows

```
          /\
         /  \        e2e-tests.yml       — whole stack, slow, few runs
        /----\
       /      \      integration-tests.yml — component + its real dependency
      /--------\
     /          \    unit-tests.yml      — component alone, mocked, every push
    /____________\
```

Fast/cheap tiers run on every push. The expensive tier only runs where it
matters (PRs into `main`, and pushes to `main`).

## The four workflow files

```
.github/workflows/
  unit-tests.yml          # fast, every push + PR
  integration-tests.yml   # backend + real DB, every push + PR
  e2e-tests.yml           # full stack (frontend+backend+db), PR→main + push→main
  build-and-push.yml      # Docker Hub images, push to main only
```

Each file runs its own `dorny/paths-filter` step — duplicating that tiny step
across files is cheaper than trying to share job outputs across workflow
files, and it keeps each workflow fully self-contained.

---

### 1. `unit-tests.yml` — components in isolation

**Trigger:** `push`, `pull_request`

| job | condition | what it does |
|---|---|---|
| `changes` | always | `dorny/paths-filter` on `backend/**`, `frontend/**`, `shared/**` |
| `backend-unit` | backend changed | `working-directory: backend` → `npm ci` → `npx prisma generate` → `npm run test` (mocked Jest specs, no DB) |
| `frontend-unit` | frontend changed | `working-directory: frontend` → `npm ci` → `npm run test` (vitest) |

No `services:`, no secrets. This answers: "did I break this component by
itself?"

### 2. `integration-tests.yml` — component + its real dependency

**Trigger:** `push`, `pull_request`

| job | condition | what it does |
|---|---|---|
| `changes` | always | same filter, gates on `backend/**` or `db/**`/`migrations/**` |
| `backend-integration` | backend/db changed | spins up a real `postgres:17` service, sets `DATABASE_URL`, runs `npx prisma migrate deploy`, then `npm run test:e2e` (your existing `database.e2e-spec.ts` + `products.e2e-spec.ts`) |

This is the tier that's missing today — your backend job currently has
*no* database service, so the e2e specs that need Postgres can't actually
run in CI.

**Stripe webhook test lives here**, as a new
`test/orders-webhook.e2e-spec.ts`:
- boot the Nest app in-process with `supertest`
- set a dummy `STRIPE_WEBHOOK_SECRET`
- use the Stripe SDK's local `stripe.webhooks.generateTestHeaderString()` to
  sign a fake `payment_intent.succeeded` payload — **no network call to
  Stripe**, no `STRIPE_SECRET_KEY` needed
- POST the signed payload to `/shop/orders/webhook`
- assert the order row actually updated in the real Postgres service above

This proves signature verification *and* the DB side-effect, deterministically,
on every PR — which is the realistic level of confidence for a webhook you
don't want to hit the real Stripe network for on every commit.

### 3. `e2e-tests.yml` — the whole project, real stack

**Trigger:** `pull_request` into `main`, `push` to `main` (deliberately *not*
every push to a feature branch — this tier is slow and the most likely to be
flaky)

| job | what it does |
|---|---|
| `e2e` | write a CI `.env` from repo secrets → `docker compose up -d --build postgres backend frontend` → poll `backend`'s `/shop/health` + `frontend:3000` until the existing compose healthchecks pass → `npx playwright install --with-deps` → run Playwright against `http://localhost:3000` (real browser → real frontend → real backend → real DB) → `docker compose down -v` in an `if: always()` cleanup step |

This is the only tier that can catch cross-service problems: wrong
`NEXT_PUBLIC_API_URL`, CORS, cookie/domain mismatches, migration drift between
services — things unit/integration tests structurally can't see because they
never run the services together.

Playwright specs themselves (login, browse, cart, checkout) don't exist yet —
this tier is the shell to run them in, written when you're ready to add them.

### 4. `build-and-push.yml` — image publishing

**Trigger:** `push` to `main` only

| job | what it does |
|---|---|
| `changes` → `backend-image` / `frontend-image` | `docker/build-push-action`, tag `git sha` + `latest`, push to **Docker Hub** (needs `DOCKERHUB_USERNAME` + `DOCKERHUB_TOKEN` repo secrets) |

No tests run here. It relies on **branch protection on `main`** requiring
`unit-tests`, `integration-tests`, and `e2e-tests` as passing checks before a
PR can merge — by the time a commit lands on `main` it's already been
verified by the other three workflows, so building/pushing here doesn't need
to re-test anything. This also avoids the complexity of chaining workflows
together with `workflow_run`.

---

## What's still missing before this can actually run

- `DOCKERHUB_USERNAME` / `DOCKERHUB_TOKEN` repo secrets (Docker Hub).
- Test-mode `STRIPE_WEBHOOK_SECRET` value for the integration job (dummy value
  is fine — no real Stripe account involved).
- `test/orders-webhook.e2e-spec.ts` itself doesn't exist yet.
- Playwright isn't in `frontend/package.json` yet, and there are no specs.
- Branch protection rule on `main` requiring the three test workflows as
  required status checks.

## Later ("others you'll come up with")

Ideas for future tiers, not planned yet:
- Frontend integration tests against a mocked backend (MSW) — tests frontend
  logic without needing the real backend running, sits between unit and
  full e2e for the frontend side.
- A real `stripe-cli` round trip in the e2e job (`docker compose --profile
  stripe up -d stripe` + `stripe trigger payment_intent.succeeded`) for
  maximum webhook confidence — heavier, needs a real test-mode
  `STRIPE_SECRET_KEY`, so only worth it if the signed-request integration
  test above ever misses something real.
