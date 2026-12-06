# SMTP — Brevo free tier (300 emails/day)

Brevo (formerly Sendinblue) gives 300 emails/day free, forever, no credit
card required — fits the 100-300/day range with headroom. Sends go out
as `mail.sansesdevelopment.uk`.

## 1. Sign up + verify the sending domain

1. Create an account at Brevo (free plan, no card needed).
2. **Senders & Domains → Domains → Add a domain** → enter
   `mail.sansesdevelopment.uk`.
3. Brevo gives you 3 DNS records to add at your DNS provider for
   `sansesdevelopment.uk`:
   - **SPF** — a `TXT` record (Brevo usually has you add their include to
     an existing SPF record, or create one: `v=spf1 include:spf.brevo.com mch-v3.net ~all`)
   - **DKIM** — a `TXT` record at a Brevo-given subdomain like
     `mail._domainkey.mail.sansesdevelopment.uk`
   - **DMARC** — a `TXT` record at `_dmarc.mail.sansesdevelopment.uk`,
     e.g. `v=DMARC1; p=none; rua=mailto:you@sansesdevelopment.uk`
4. Back in Brevo, click **Verify** once the records have propagated
   (`dig TXT mail._domainkey.mail.sansesdevelopment.uk` should show it —
   can take a few minutes to a few hours).

Skipping this step still lets you send, but most inboxes will spam-filter
or reject mail from an unverified domain — don't skip it for production.

## 2. Generate SMTP credentials

**SMTP & API → SMTP** tab. Brevo shows you:
- SMTP server: `smtp-relay.brevo.com` (already in `k8s/configmap.yaml`)
- Port: `587` (already in `k8s/configmap.yaml`)
- Login: your Brevo account email
- **Click "Generate a new SMTP key"** — this is the actual password, shown
  once. This is `SMTP_PASS`; the login above is `SMTP_USER`.

Put both into the k3s Secret (`k3s-secrets.md` step 2), not into any file
in this repo.

## 3. Set the "from" address in the backend

The backend's mail-sending code needs a from-address at the verified
domain, e.g. `orders@mail.sansesdevelopment.uk` or
`no-reply@mail.sansesdevelopment.uk` — check wherever `backend/` builds
its Nodemailer/SMTP transport config and confirm the `from` field uses
`mail.sansesdevelopment.uk`, not `sansesdevelopment.uk` directly (keeping
transactional mail on a subdomain protects your main domain's sender
reputation if anything ever goes wrong).

## 4. Test it

```bash
kubectl exec -n online-shop deployment/backend -- sh -c \
  'echo "SMTP_HOST=$SMTP_HOST SMTP_PORT=$SMTP_PORT SMTP_USER=$SMTP_USER"'
```

Then trigger whatever backend flow sends an email (signup, password
reset, order confirmation) against the real deployment and check it
lands. Brevo's dashboard (**Statistics → Transactional**) shows every send
attempt and whether it bounced — check there first if something doesn't
arrive.

## Limits to know

- 300 emails/day on the free plan, resets daily (UTC midnight). If you
  outgrow it, their paid tier starts cheap and removes the daily cap.
- Free-plan emails carry a small Brevo footer/branding on transactional
  mail — cosmetic only, doesn't affect deliverability.
