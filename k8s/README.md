# k8s manifests

Plain manifests, no Helm/Kustomize — apply order matters because of
dependencies (namespace → secret/config → postgres → backend/frontend →
ingress). Full walkthrough: `docs/deployment/README.md`.

```bash
kubectl apply -f namespace.yaml
kubectl apply -f configmap.yaml
# secret.yaml is NOT in this repo — create it once on the cluster,
# see docs/deployment/k3s-secrets.md. secret.example.yaml documents
# the keys it must contain.
kubectl apply -f postgres.yaml
kubectl apply -f backend.yaml
kubectl apply -f frontend.yaml
kubectl apply -f ingress.yaml
```

`.github/workflows/deploy-k3s.yaml` runs this on every push to `main` (minus
the secret step) from a self-hosted runner living on the cluster, then
`kubectl set image` to roll the deployment to the version that was just
built and pushed.
