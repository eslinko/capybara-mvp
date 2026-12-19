# MHARD-10 — image bake runtime proof evidence (Soft≠Live)

- **Recorded:** `2026-12-19T12:25:43Z`
- **Story:** `STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof`
- **Lock:** Soft≠Live · ≠ invent Live Pass · ≠ REQ-15 Accept · Railway redeploy OOS (OP)

## docker build (AC-H10-01)

| Field | Value |
|-------|-------|
| Command | `docker build -t capy-mhard10-soft:local .` (from `capybara/`) |
| Result | **SUCCESS** |
| Image tag | `capy-mhard10-soft:local` |
| Image ID | `sha256:b00bb4dd8e697ca0a46c9c95a4c2f877d0fbf1c1d7742cbb75e18b9d127feba9` |

## Image inspect — `/app/config` (AC-H10-02 · AC-H10-03)

```text
-rw-r--r-- ... /app/config/advance-limits.json
-rw-r--r-- ... /app/config/debt-limits.json
-rw-r--r-- ... /app/config/family-catalog/systems.json
```

| Path | Present in image |
|------|------------------|
| `/app/config/family-catalog/systems.json` | **yes** |
| `/app/config/debt-limits.json` | **yes** |
| `/app/config/advance-limits.json` | **yes** |
| `/app/.env` | **Absent** (`test ! -f /app/.env` → ok) |

Working `config/debt-limits.json` / `advance-limits.json` gitignored in Git · image uses committed examples (MHARD-06 bake).

## Railway SUCCESS SHA lag (AC-H10-05 · fact-only)

| Artifact | Git SHA / fact |
|----------|----------------|
| Git HEAD (local) | `27ac681` · bake commit `0d8edad` **is** ancestor of HEAD |
| Railway SUCCESS deploy | `dd637f4e-5749-49e1-baa8-1be6ecaa8b48` · commit `3b31d63` |
| Lag | `git merge-base --is-ancestor 0d8edad 3b31d63` → **exit 1** (`0d8edad` **not** on deployed SHA) |

Redeploy ≠ this story · ≠ invent deploy Pass.