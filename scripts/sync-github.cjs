/**
 * =======================================================================
 * ORCHID CREATION — AUTOMATIC GITHUB SYNCHRONIZER
 * =======================================================================
 * Commits local changes, rebases onto origin/main, and pushes to GitHub
 * so GitHub Actions automatically deploys the updated site to GitHub Pages.
 *
 * Skips automatically in CI environments or when SKIP_GITHUB_SYNC=1.
 */

const { execFileSync } = require('child_process');
const path = require('path');

const REPO_ROOT = path.resolve(__dirname, '..');
const TARGET_BRANCH = 'main';

function runGit(args, options = {}) {
  return execFileSync('git', args, {
    cwd: REPO_ROOT,
    encoding: 'utf8',
    stdio: options.capture ? ['ignore', 'pipe', 'pipe'] : 'inherit',
  });
}

function getCapture(args) {
  return runGit(args, { capture: true }).trim();
}

function main() {
  if (process.env.CI === 'true' || process.env.GITHUB_ACTIONS === 'true') {
    console.log('[sync-github] CI environment detected. Skipping GitHub push.');
    return;
  }

  if (process.env.SKIP_GITHUB_SYNC === '1' || process.env.SKIP_GITHUB_SYNC === 'true') {
    console.log('[sync-github] SKIP_GITHUB_SYNC is set. Skipping GitHub push.');
    return;
  }

  const forcePushMain = process.argv.includes('--main');
  let currentBranch = '';
  try {
    currentBranch = getCapture(['rev-parse', '--abbrev-ref', 'HEAD']);
  } catch (err) {
    console.warn(`[sync-github] Not inside a Git repository (${err.message}). Skipping.`);
    return;
  }

  if (currentBranch === 'HEAD') {
    console.log('[sync-github] Detached HEAD detected. Skipping auto-sync.');
    return;
  }

  if (currentBranch !== TARGET_BRANCH && !forcePushMain) {
    console.log(
      `[sync-github] On branch "${currentBranch}" (not "${TARGET_BRANCH}"). Skipping auto-push; run "npm run sync-github:main" to push to ${TARGET_BRANCH}.`
    );
    return;
  }

  const statusOutput = getCapture(['status', '--porcelain']);
  if (statusOutput) {
    console.log('[sync-github] Staging local changes...');
    runGit(['add', '-A']);
    const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
    const customMsg = process.env.GITHUB_SYNC_MESSAGE;
    const commitMsg = customMsg || `chore: build and sync website update (${timestamp} UTC)`;
    console.log(`[sync-github] Committing: ${commitMsg}`);
    runGit(['commit', '-m', commitMsg]);
  }

  console.log(`[sync-github] Syncing with origin/${TARGET_BRANCH}...`);
  runGit(['fetch', 'origin', TARGET_BRANCH]);

  try {
    runGit(['pull', '--rebase', '--autostash', 'origin', TARGET_BRANCH]);
  } catch (err) {
    console.error('[sync-github] Rebase against origin/main failed; aborting rebase to keep workspace clean.');
    try {
      runGit(['rebase', '--abort']);
    } catch (_) {}
    process.exit(1);
  }

  const aheadCount = Number(getCapture(['rev-list', '--count', `origin/${TARGET_BRANCH}..HEAD`]));
  if (aheadCount === 0) {
    console.log(`[sync-github] GitHub origin/${TARGET_BRANCH} is already up to date.`);
    return;
  }

  const refSpec = currentBranch === TARGET_BRANCH ? TARGET_BRANCH : `HEAD:${TARGET_BRANCH}`;
  console.log(`[sync-github] Pushing ${aheadCount} commit(s) to origin/${TARGET_BRANCH}...`);
  runGit(['push', 'origin', refSpec]);
  console.log('[sync-github] Successfully synced to GitHub! GitHub Pages deployment will start automatically.');
}

main();
