# Environment notes

Traps the cloud container and the Vercel Hobby plan have set more than once. Read once per session
before the first shot, server restart or deploy. Add a line the same turn a new trap costs a retry,
so the lesson outlives the context window.

## Processes

- Never `pkill -f`. Its pattern matches the agent's own shell and kills it. Free a port with
  `fuser -k <port>/tcp`, or kill the one PID that `lsof -ti :<port>` prints.
- The cloud stop hook asks for a commit whenever the working tree is dirty. Builders work in their
  own git worktree, per build recipe step 2, so the main tree stays clean while they run.

## Shots

- The container has 4 cores and no GPU. WebGL renders in software. Wait 9000 to 13000ms per frame
  before a 3D shot, or the frame comes out blank or half drawn.
- A 1920 frame of a 3D scene takes about 40 seconds, and a 38 screen board about 25 minutes. Interim
  shots cover the changed beats only, one frame per fix, on one contact sheet. The full board is shot
  once, at round end.
- Several 3D builders shooting at once pushed the load to 18 on 4 cores. A heavy 3D slice goes to its
  own cloud session on a `<branch>-<slice>` branch rather than a fourth builder in the same container.
- `shoot.mjs` and `walk.mjs` stop with "puppeteer-core was not found" in a fresh container. Install
  it once in the scratchpad (`npm i puppeteer-core`) and export `PUPPETEER_CORE_PATH` to that
  copy's `node_modules/puppeteer-core`. Cost a retry on 21 Dec.
- `walk.mjs` clicks about 5ms after load, so a popup button that rises in late reads as a dead end.
  Shoot the click by hand after the rise in before calling it a defect. Seen on 21 Dec.
- remittix-website's home at 1920 has a scroll driven payout scene (`.ec-run`, y about 4100) that
  lands in one of two states from run to run, the Payout run card or a blank panel, a 1.27% diff
  (294,250 pixels) even between two shots of the same commit. Shoot the baseline and the branch back
  to back before calling it a regression. Cost three reshoots on 21 Dec.

## Network

- The agent proxy blocks `vercel.app`, so a preview cannot be opened from inside the container. Check
  a deployment through the Vercel API, as `studio/scripts/deploy.mjs` does, and send Filip the link to click.

## Vercel Hobby

- 100 deploys a day across the account. Git previews of every linked project count, and hitting the
  cap returns a 402 that blocks production too.
- A git deploy of a commit an agent authored is refused. Deploy with
  `node studio/scripts/deploy.mjs --dir <project>`, which uploads a copy with no git history.
- Turn off git deploys for agent branches in each project's `vercel.json`.
- The vercel CLI now prints a two factor notice and exits non zero after a good upload, so
  `deploy.mjs` says "vercel deploy failed" with a Preview URL above it. Check that URL's
  `readyState` through the API before redeploying. Twice on 4 Dec it was READY.
- On 7 Dec `api.vercel.com` answered 403 with an HTML page, a bot check, right after a good upload,
  with the session's network unrestricted. Do not loop on it. Send the Preview URL from the deploy
  log and say its state is unconfirmed.
- remittix-website has no `.vercel` folder in a fresh clone. It deploys to the project `remittix`,
  linked by writing `.vercel/project.json` from the API's project id and team id.
- Remittix website production deploys from website main since the Christmas Bonus, last 35b2ac8 on
  21 Dec (the Airdrop Pass, drop 3), with `deploy.mjs --prod --alias remittix-gamma.vercel.app` from a clean
  checkout of main. The remittix-website-earn-open worktree line (7 Dec) is retired.
- Remittix production hosts. The website is `remittix-gamma.vercel.app` (project `remittix`), the
  dashboard is `remittix-dashboard-ivory.vercel.app` (project `remittix-dashboard`, last
  5fcbc423 on 22 Dec from the rtxdash-airdrop worktree, branch claude/rtx-dash-airdrop, linked the same way). That host's root is the marketing site, so send
  `/dashboard` and `/earn`.
- The dashboard shows its loading skeleton first, so `golden.mjs add` and `kit.mjs add` on it need
  `--wait 6500`, or they record the skeleton (158 elements) or find no card.

```json
{ "git": { "deploymentEnabled": { "claude/*": false } } }
```

- In Auto mode the safety check can block `deploy.mjs --prod`, even after a ship line. Do not work round it. Ask Filip to switch the mode dropdown to Accept edits and approve the deploy when it asks. Cost a retry on 8 Dec.

- `deploy.mjs` can print "vercel deploy failed" after "Aliasing…" while the deployment is READY. Check it once through the API (`/v13/deployments/<url>`) before redeploying. Seen 11 Dec on three deploys at once.
