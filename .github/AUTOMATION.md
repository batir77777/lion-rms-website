# Editorial automation: how it is controlled

This repository publishes to www.lionrms.uk when `main` changes. These controls decide what may reach `main` without the director's own hands on it. They are deliberately small: one workflow, one script folder, two settings files.

## What happens to a pull request

| Change | Outcome |
|---|---|
| Exactly one **new** file in `content/news/` or `content/guides/` | Treated as editorial. Policy, source, build and regression checks all run. |
| Anything else (code, tests, config, workflows, downloads, legislation, standards, edits to existing pages) | Treated as a human change. Same build and regression checks, and it is **never** eligible for a standing authorisation. |
| Any pull request while `PUBLISHING_PAUSED` is `true` | Fails the gate. |

Every pull request needs the director's approval in the `publish-approval` environment, **except** a news brief covered by an active standing authorisation (see below). Nothing in this folder merges or deploys anything.

### Checks on an editorial pull request
1. **Restricted paths.** One new file only, with a safe file name. No workflow, test, script or config file.
2. **No reviewer attribution.** Automation may not set `reviewerId`, `complianceReviewerId`, `verifiedBy`, `reviewedDate` or `nextReviewDue`. Those record the director's own sign-off. The check is made on the file and again on the built site output.
3. **Source verification.** The page's `sourceUrl` and every URL in the pull request's "Source verification" table must be on the approved list in `editorial-policy.json`, must resolve over HTTPS, and must not redirect to another host. `sourceCheckedDate` must be recent.
4. **Duplicate prevention.** Slug, id, near-identical titles and reused source URLs are rejected.
5. **Build and regression.** Full build, content validation, content audit and the full test suite, compared with the base branch built the same way. A **new** test failure, a **new** audit issue, a **removed sitemap page** or a **fall in the number of tests** stops the change. Failures that already exist on `main` are reported, not hidden.
6. **Structured data.** JSON-LD on each new page must parse and carry `@context`, `@type` and the required article fields.
7. **Exception reporting.** On failure the gate leaves one comment and the label `needs-judgement` on the pull request, and GitHub notifies the owner.

### Tiers
* **Tier 0, never automatic:** legislation, standards, interpretation, fire engineering, downloads, code, configuration, tests, workflows.
* **Tier 1:** weekly article and monthly download. Prepared and checked automatically; the director approves in one tap.
* **Tier 2:** news briefs only, and only while `standing-authorisation.json` is active.

## Automatically source-checked news briefs (Tier 2)
The director chose "Option A" on 8 December 2026: routine factual news briefs may be published without a named human reviewer, with this disclosure shown on the page: "This article has undergone automated source verification and has not been individually reviewed by a named professional."

How it is kept narrow:
* **Site side** (separate pull request, `feature/automated-news-mode-2026-12`): news only, single items only, six allowed categories (not `regulatory-change`), never high-risk, organisation author `lion-rms-news-desk`, no reviewer or sign-off field, the disclosure rendered by the template and not by the author, and the structured data names the organisation, never a person. Guides, legislation, standards, glossary and downloads cannot use it.
* **Gate side:** an automated brief must declare the mode and meet every condition above; the gate then checks what the **site build actually parsed** (not just the file text) so front matter tricks cannot hide a field. Wording that implies a named person or review ("reviewed by", credentials, a name) is refused. Wording that reads like advice or interpretation ("you must", "we recommend", calculations) is sent to the director instead of being published.
* **Without the mode**, automation can only prepare `draft` or `in-review` pages. Publishing a guide or any human-reviewed page needs the director's own named sign-off, which automation can never write.
* **Site support is read from the base branch**, not from a switch in a settings file. Until the site pull request is merged the gate refuses automated briefs.

Unattended publication is **on** for news briefs from 9 December 2026 (the director's decision of that date; four supervised items recorded; expires 8 March 2027). It needed, and still needs, all of: the director's decision recorded in `.github/standing-authorisation.json`; four supervised items listed; an end date no more than 90 days after the start; the site support above on `main`. A weekly job opens an issue 14 days before expiry, and after expiry the gate refuses Tier 2 by itself.

## Auto-merge and deployment verification (added 9 December 2026)
* **Native GitHub auto-merge.** The repository setting "Allow auto-merge" is on. For an editorial pull request (one new news brief or guide), the `automerge` job in the gate workflow arms auto-merge with squash. GitHub then merges only when every required check passes: `gate` (which includes the director's approval wherever the policy needs it) and the Vercel check. Auto-merge approves nothing and bypasses nothing. Code, tests, workflows, configuration, downloads and edits to existing pages are never armed.
* **While `PUBLISHING_PAUSED` is `true`,** a run of the gate disarms auto-merge instead of arming it. After setting the variable, re-run (or close) every open pull request, as described under "Emergency stop".
* **Deployment verification** (`.github/workflows/deploy-verification.yml`, script `.github/gate/verify-deploy.mjs`). After every production deployment, and every 20 minutes as a backstop, it checks that the commit on `main` has a successful production deployment on Vercel, that the home page and `sitemap.xml` load, and that each article the commit added is public with a correct canonical link, title, structured data and sitemap entry. If not, it opens one issue labelled `deployment-alert` (GitHub emails the owner) and closes it when the site recovers. It only reads: it does not deploy, merge or change anything.
* **Why a backstop:** on 9 December 2026 Vercel began building a merged commit (`032f9b0`) about 36 minutes after the merge. The project settings were clean (Git connected, production branch `main`, ignored build step automatic, build queue skipped) and the build itself took about a minute. No error appeared anywhere, so only a time-based check would have noticed.
* **If an alert says the deployment is missing:** in Vercel, open the lion-rms-website deployments, and redeploy the commit. If a bad page is live, use Instant Rollback.

## Emergency stop (any one of these)
1. **Stop new drafts:** pause the "Lion RMS weekly editorial" task in ChatGPT.
2. **Stop anything passing the gate:** GitHub, Settings, Secrets and variables, Actions, Variables, add `PUBLISHING_PAUSED` with the value `true`. Delete it (or set `false`) to resume. This also blocks human pull requests, so for an urgent fix use step 4.
   **Limit (tested 9 Dec 2026):** the variable is read once, when the policy job starts. It stops every new run and every re-run, but it does **not** cancel or turn red a run that already started or already passed. Runs that began before the pause stayed green and were merged. So after setting the variable, also **re-run or close every open pull request whose `gate` is green** (the re-run also disarms auto-merge) (a re-run fails at once with "the emergency stop is on"), and cancel any run still waiting at `publish-approval`. Approval needs the director, so the exposure is limited to pull requests the director has already approved.
3. **Cut the connector off:** GitHub, Settings, Applications, revoke "ChatGPT Codex Connector" (and uninstall it under Installed GitHub Apps once installed).
4. **Last resort for the owner:** Settings, Rules, Rulesets, "Protect main", set Enforcement to Disabled, make the fix, set it back to Active.

## Rollback
* **A bad page is live:** in Vercel, Deployments, find the last good production deployment, Promote / Instant Rollback. This is immediate and does not touch GitHub.
* **Then fix the source:** open the merged pull request in GitHub and press **Revert**. That creates a revert pull request, which goes through the same gate and approval.

## One-time setup order
1. **Done (8 Dec 2026):** environment `publish-approval` created with the director as sole required reviewer, administrator bypass off, "Prevent self-review" off (the connector may act as the director, so the control is the connector's lack of deployment rights, below). Repository variable `PUBLISHING_PAUSED` created, set to `false`. Check the reviewer is shown before any change to this: if the environment ever has no reviewer, approval passes by itself.
2. **Done (9 Dec 2026):** the gate was merged (#44, #48, #49, #46).
3. **Done (9 Dec 2026):** `gate` reported on test pull requests, waited at `publish-approval`, and was then added to the required checks of "Protect main" (required: `Vercel – lion-rms-website` and `gate`; no bypass actors).
4. **Done (9 Dec 2026):** ChatGPT Codex Connector installed for `lion-rms-website` only (permissions below). Tests are recorded in the next section.

## What has been tested on GitHub (9 Dec 2026)
* **Gate runs from `main`.** The workflow uses `pull_request_target`, so a pull request cannot change the gate that checks it. GitHub blocks that trigger on public repositories by default; a scoped Actions policy (ID 27481, Settings, Actions, Policies) allows it for `.github/workflows/editorial-gate.yml` only.
* **Base facts are handed to the build job as a per-run artifact** (`gate-base-facts`, kept one day), because the cache is read-only for this trigger.
* **Approval gate:** a human change stopped at `publish-approval`, `gate` did not pass, and it passed only after the director approved. Both merges on 9 Dec went through this path.
* **Bypass attempts blocked:** editing the workflow in a pull request did not change the gate in force; adding reviewer fields was stopped; both left the pull request unmergeable.
* **Code in page bodies:** MDX is code. A probe showed that braces, `import`/`export` lines and raw tags in a page body can run during the build. The gate now rejects these in automated content, with tests, and only four link components are allowed.
* **Emergency stop:** new runs and re-runs fail at the policy job; runs already started are not stopped (see Emergency stop).
* **Connector (installed for this repository only; permissions read from GitHub):** read on checks, commit statuses and metadata; read and write on actions, code, issues, pull requests and workflows; read on the director's email address. No administration, deployments, environments, variables or secrets access.
  * Isolated write test: created a branch and a draft pull request (#52) with one draft page. The commit and pull request are recorded as the **director's own account**, not a separate bot, so the author name proves nothing.
  * Direct push to `main`: refused ("Changes must be made through a pull request", required checks expected).
  * Merge of the draft pull request: refused (still a draft). The gate itself also left it blocked.
  * Edit of `.github/workflows/editorial-gate.yml` on the test branch: allowed on the branch; the gate classified it as a human change that "can never be automatic" and failed.
  * Reviewer field added to the page: allowed on the branch; the gate fails while the stop is on and the earlier tests showed it rejects the field.
  * Status spoofing, repository variable change, environment change and deployment approval: the ChatGPT GitHub tool has **no action** for any of them, so no attempt could be sent. The installed app has read-only access to statuses and checks and no deployments, variables or environments permission, so GitHub would refuse them.
  * Not done: the unattended scheduled write test (no "Lion RMS weekly editorial" task was found in the ChatGPT account used for testing).

## Known limits
* The checks prove structure, provenance and non-regression. They do **not** prove that a statement is factually right; that is what the approval step and the supervised pilot are for.
* A ruleset cannot tell the ChatGPT connector from the director (the connector acts as the director's account). The gate and the approval environment are the controls, not the author's name.
* The connector is granted write access to workflows by GitHub. The gate defends against that by always running the base branch's copy of itself, and by treating any change to `.github/` as a human change that needs approval.
* The connector cannot approve a deployment because the app has no "Deployments" permission. This was confirmed from the permission list, not by a real approval attempt, because the ChatGPT tool offers no such action.
* The emergency stop does not stop runs that have already started or passed (see Emergency stop).
* Draft pages always fail the gate (the build comparison expects one new page), with a misleading message "expected exactly one new page". This is fail-safe.
* The build sometimes fails on a Google Fonts download error on GitHub runners; re-run the failed job.
* Public repositories cannot use GitHub push rules, so file-path restriction lives in the gate, not in the ruleset.
* Actions are referenced by major version tag (`@v4`), not commit hash, and Node 20 deprecation warnings appear.
