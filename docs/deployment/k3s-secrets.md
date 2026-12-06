# k3s — creating the namespace, ConfigMap, and Secret

`k8s/configmap.yaml` is checked into git (it has nothing sensitive in it)
and gets applied by both you manually and by `deploy-k3s.yaml` on every
push. The Secret is different: **never commit real values**, so it's
created once by hand directly on the cluster instead of living in a
tracked YAML file.

## 1. Namespace + ConfigMap

```bash
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap.yaml
```

## 2. The Secret

`k8s/secret.example.yaml` documents every key the backend/Postgres
deployments expect. Fill in real values and create it imperatively —
this way the real values only ever exist in your shell history and the
cluster's etcd, never in a file on disk that could get `git add`ed by
accident:

```bash
kubectl create secret generic online-shop-secrets \
  --namespace=online-shop \
  --from-literal=JWT_ACCESS_SECRET="$(openssl rand -hex 32)" \
  --from-literal=JWT_REFRESH_SECRET="$(openssl rand -hex 32)" \
  --from-literal=POSTGRES_PASSWORD="$(openssl rand -hex 24)" \
  --from-literal=DATABASE_URL="postgresql://postgres:REPLACE_WITH_SAME_PASSWORD_ABOVE@postgres:5432/online_shop" \
  --from-literal=SMTP_USER="REPLACE_WITH_BREVO_SMTP_LOGIN" \
  --from-literal=SMTP_PASS="REPLACE_WITH_BREVO_SMTP_KEY" \
  --from-literal=STRIPE_SECRET_KEY="sk_live_REPLACE_ME" \
  --from-literal=STRIPE_PUBLISHABLE_KEY="pk_live_REPLACE_ME" \
  --from-literal=STRIPE_WEBHOOK_SECRET="whsec_REPLACE_ME" \
  --from-literal=ADMIN_PASSWORD="$(openssl rand -hex 16)" \
  --from-literal=TEST_USER_PASSWORD="$(openssl rand -hex 16)"
```

Get the Brevo values from `smtp-brevo.md` and the Stripe ones from
`stripe-webhook.md` (the webhook secret specifically only exists after you
register the endpoint, which needs `api.sansesdevelopment.uk` live first —
chicken-and-egg, so it's fine to first create the secret with a dummy
`whsec_...` placeholder and patch it in step 4 below).

Save the `DATABASE_URL` and `POSTGRES_PASSWORD` and the two admin/test
passwords somewhere durable (a password manager) — `kubectl create secret`
doesn't let you read values back out later, only overwrite them.

## 3. Deploy everything else

```bash
kubectl apply -f k8s/postgres.yaml
kubectl apply -f k8s/backend.yaml
kubectl apply -f k8s/frontend.yaml
kubectl apply -f k8s/ingress.yaml
```

From here on, `deploy-k3s.yaml` re-applies these same files on every push
to `main` and rolls the deployments to the new image version — you don't
need to run `kubectl apply` by hand again unless you're changing a
manifest's shape (adding a new env var key, changing resource limits, etc).

## 4. Patching a single secret key later

(e.g. once you have the real Stripe webhook secret, or you're rotating the
Postgres password)

```bash
kubectl patch secret online-shop-secrets -n online-shop \
  --type merge \
  -p '{"stringData":{"STRIPE_WEBHOOK_SECRET":"whsec_the_real_value"}}'

# the backend pod needs to restart to pick up the new value —
# Secret changes don't hot-reload into already-running env vars
kubectl rollout restart deployment/backend -n online-shop
```

## Checking it

```bash
kubectl get secret online-shop-secrets -n online-shop -o jsonpath='{.data}' | jq 'keys'
kubectl get pods -n online-shop
kubectl logs -n online-shop deployment/backend
```
