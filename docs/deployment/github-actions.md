# GitHub Actions — secrets, vars, and the self-hosted runner

## Secrets vs vars

GitHub Actions splits repo-level config into two stores (Settings →
Secrets and variables → Actions):

- **Secrets** — encrypted, never shown again after creation, masked in logs.
  Use for anything that grants access.
- **Variables** — plain text, visible in Settings and in logs. Use for
  non-sensitive config that's still nice to not hardcode (usernames,
  public URLs, public keys).

## Repo secrets to create

Settings → Secrets and variables → Actions → **Secrets** tab → New repository secret.

| Name | Value | Used by |
|---|---|---|
| `DOCKERHUB_TOKEN` | Docker Hub access token (Docker Hub → Account Settings → Security → New Access Token, **not** your account password) | `deploy.yaml` (`docker/login-action`) |

That's the only one — `deploy-k3s.yaml` runs on a runner that already has
`kubectl` configured against the cluster, so no kubeconfig needs to be a
GitHub secret at all.

## Repo vars to create

Same screen, **Variables** tab → New repository variable.

| Name | Value |
|---|---|
| `DOCKERHUB_USERNAME` | your Docker Hub username |
| `NEXT_PUBLIC_API_URL` | `https://api.sansesdevelopment.uk` |
| `STRIPE_PUBLISHABLE_KEY` | your **live** Stripe publishable key (`pk_live_...`) — this one is genuinely public, it's baked into the frontend JS bundle and sent to every browser anyway |

## Self-hosted runner setup (on the k3s node)

1. On the GitHub repo: **Settings → Actions → Runners → New self-hosted runner**.
   Pick Linux, follow the download/config commands it gives you — they
   include a one-time registration token, so copy them straight from the
   page rather than from here.
2. When prompted for labels during `./config.sh`, add `k3s` (the workflow
   targets `runs-on: [self-hosted, k3s]`).
3. Install it as a service so it survives reboots:
   ```bash
   sudo ./svc.sh install
   sudo ./svc.sh start
   ```
4. Confirm the runner's user can reach the cluster:
   ```bash
   kubectl get nodes
   ```
   If that fails, the runner's user needs `KUBECONFIG` pointing at
   `/etc/rancher/k3s/k3s.yaml` (k3s's default kubeconfig path) — either
   export it in the service's environment file or copy that file to
   `~/.kube/config` for the runner's user.

## Checking it worked

Push to `main`, then watch **Actions** tab: `deploy` → `deploy-k3s` should
run in sequence. `deploy-k3s` logs will show `kubectl rollout status`
waiting for the new pods to go Ready.
