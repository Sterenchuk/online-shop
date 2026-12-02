# Versioning — how image tags get their number

## The short version

- `backend/VERSION` and `frontend/VERSION` are plain text files, each
  holding one version string (e.g. `1.0.0`). They're versioned
  independently — a backend release doesn't have to match the frontend's.
- Bump the file for the service you're releasing, commit it, push to
  `main`. That's the whole release action — nothing auto-increments.
- `deploy.yaml` reads whichever file changed and tags the built image with
  that exact string, plus `latest`.

## Walking through an actual release

1. Edit `backend/VERSION` (or `frontend/VERSION`) from `1.0.0` to `1.0.1`.
   Use whatever scheme you want — plain semver (`1.0.1`), or something
   looser like `2.402.2` if you're just counting builds in the minor slot.
   Nothing in the pipeline parses or validates the format, it's just a
   string.
2. Commit that change (ideally together with the code it's releasing) and
   push to `main`.
3. `deploy.yaml`'s `changes` job sees `backend/**` changed (the VERSION
   file lives under that path) and triggers `backend-image`.
4. That job runs `cat backend/VERSION` → `1.0.1`, builds the image from
   `backend/Dockerfile`, and pushes two tags to Docker Hub:
   - `yourname/online-shop-backend:1.0.1` — pinned, never moves again
   - `yourname/online-shop-backend:latest` — always the most recent push
5. To deploy a specific version later (rollback, staging, whatever), pull
   the pinned tag by number instead of `latest`:
   `docker pull yourname/online-shop-backend:1.0.1`.

## Why a file instead of auto-incrementing

An auto-incrementing counter (like the CI run number) would give you a
tag on every push, but it can't tell you anything about what changed —
`build-47` means nothing without cross-referencing a commit. A
hand-bumped VERSION file means the number itself is a decision you made:
"this is a new patch" vs "this is a new major" is something only you
know, not something CI can infer from the diff.

## Current gap — no overwrite protection

Right now, nothing stops you from pushing the same version string twice.
If you forget to bump `VERSION` before a second push, the workflow will
silently overwrite that version's tag on Docker Hub with the new build —
the old `1.0.1` is gone, not preserved under a different name.

If that ever bites you, the fix is a guard step before the build: check
whether `yourname/online-shop-backend:<version>` already exists on Docker
Hub (`docker manifest inspect`) and fail the job if it does, forcing a
VERSION bump. Not wired up yet — noted here so it's a known, deliberate
gap rather than a surprise.
