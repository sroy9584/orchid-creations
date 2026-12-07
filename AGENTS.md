# Repository Guidelines — Orchid Creation

## Auto-Sync to GitHub After Changes or Rebuilds
- After making any code, content, or data changes or running a production rebuild (`npm run build`), verify that `npm run build` succeeds and automatically sync the updates to GitHub (`origin/main`) by committing and pushing (using `npm run sync-github:main` when on a worktree/feature branch, or `npm run build` / `npm run sync-github` on `main`).
- Always fetch/rebase onto `origin/main` before pushing, because `.github/workflows/sync-youtube-playlists.yml` periodically commits updates to `src/data/portfolioVideos.json` on `origin/main`.
- Pushing to `origin/main` triggers `.github/workflows/deploy.yml` to redeploy the live site at `https://sroy9584.github.io/orchid-creations/`.
- Skip pushing only if the build/verification fails or the user explicitly asks not to push.

## Curated "OUR BEST PROJECTS" Duration Rule
- Videos longer than **7 minutes** (`> 420` seconds) must **not** appear in the `OUR BEST PROJECTS` section (`featured: false`).
- Keep this rule enforced across `src/hooks/usePortfolio.ts`, `src/components/VideoCard.tsx`, `src/data/portfolioVideos.json`, and `scripts/sync-youtube.cjs`.
