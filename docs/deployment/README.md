# Deployment — GitHub Actions + k3s + SMTP + Stripe

This folder is the runbook for everything needed to take `deploy.yaml`'s
Docker Hub images and actually run them in production on your k3s cluster,
at `shop.sansesdevelopment.uk` / `api.sansesdevelopment.uk`, with real email
and real Stripe webhooks.

| Doc | Covers |
|---|---|
| [`github-actions.md`](./github-actions.md) | Every repo secret/var the workflows need, and the self-hosted runner setup |
| [`k3s-secrets.md`](./k3s-secrets.md) | Creating the namespace + Secret/ConfigMap on the cluster itself |
| [`smtp-brevo.md`](./smtp-brevo.md) | Free Brevo SMTP (300/day) for `mail.sansesdevelopment.uk`, SPF/DKIM |
| [`stripe-webhook.md`](./stripe-webhook.md) | Registering the production webhook endpoint and getting its signing secret |

## Order of operations (do this once)

1. **DNS** — point these A records at your cluster's public IP (your router/
   firewall needs to forward 80 + 443 to the k3s node):
   - `shop.sansesdevelopment.uk`
   - `api.sansesdevelopment.uk`
   - `mail.sansesdevelopment.uk` gets different records (SPF/DKIM TXT, not A)
     — see `smtp-brevo.md`.
2. **Self-hosted runner** — install it on the cluster per `github-actions.md`.
3. **k3s secrets** — `kubectl create secret ...` per `k3s-secrets.md`.
   Needs real values for: JWT secrets, Postgres password, Brevo SMTP creds,
   Stripe keys. Get the Brevo and Stripe ones from the two docs below first.
4. **Brevo SMTP** — sign up, verify `mail.sansesdevelopment.uk`, generate
   an SMTP key. `smtp-brevo.md`.
5. **(optional) TLS** — install cert-manager so the ingress gets real
   certs instead of plain HTTP:
   ```bash
   kubectl apply -f https://github.com/cert-manager/cert-manager/releases/latest/download/cert-manager.yaml
   # then create a ClusterIssuer for Let's Encrypt and uncomment the
   # tls: block + cluster-issuer annotation in k8s/ingress.yaml
   ```
6. **GitHub repo secrets/vars** — `github-actions.md`.
7. **Push to `main`** — `deploy.yaml` builds+pushes images, then
   `deploy-k3s.yaml` applies the manifests and rolls them out.
8. **Stripe webhook** — once `api.sansesdevelopment.uk` is live, register
   the webhook endpoint and drop its signing secret into the k3s Secret.
   `stripe-webhook.md`.

## What's already wired up vs. what this adds

- `deploy.yaml` (existing): builds backend/frontend images, pushes to
  Docker Hub. Unchanged.
- `deploy-k3s.yaml` (new): runs after `deploy.yaml` succeeds on `main`,
  applies `k8s/*.yaml`, rolls the deployments to the new version.
- `k8s/*.yaml` (new): the actual cluster manifests — namespace, config,
  Postgres, backend, frontend, ingress. `secret.yaml` is deliberately
  **not** one of them; see `k3s-secrets.md` for why.
