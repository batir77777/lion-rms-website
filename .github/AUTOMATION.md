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

Unattended publication stays **off**. It needs all of: the director's decision recorded in `.github/standing-authorisation.json`; four supervised items listed; an end date no more than 90 days after the start; the site support above on `main`. A weekly job opens an issue 14 days before expiry, and after expiry the gate refuses Tier 2 by itself.

## Emergency stop (any one of these)
1. **Stop new drafts:** pause the "Lion RMS weekly editorial" task in ChatGPT.
2. **Stop anything passing the gate:** GitHub, Settings, Secrets and variables, Actions, Variables, add `PUBLISHING_PAUSED` with the value `true`. Delete it (or set `false`) to resume. This also blocks human pull requests, so for an urgent fix use step 4.
3. **Cut the connector off:** GitHub, Settings, Applications, revoke "ChatGPT Codex Connector" (and uninstall it under Installed GitHub Apps once installed).
4. **Last resort for the owner:** Settings, Rules, Rulesets, "Protect main", set Enforcement to Disabled, make the fix, set it back to Active.

## Rollback
* **A bad page is live:** in Vercel, Deployments, find the last good production deployment, Promote / Instant Rollback. This is immediate and does not touch GitHub.
* **Then fix the source:** open the merged pull request in GitHub and press **Revert**. That creates a revert pull request, which goes through the same gate and approval.

## One-time setup order
1. **Done (8 Dec 2026):** environment `publish-approval` created with the director as sole required reviewer, administrator bypass off, "Prevent self-review" off (the connector may act as the director, so the control is the connector's lack of deployment rights, below). Repository variable `PUBLISHING_PAUSED` created, set to `false`. Check the reviewer is shown before any change to this: if the environment ever has no reviewer, approval passes by itself.
2. Merge the pull request that adds these files (director's explicit authorisation).
3. Open a test pull request into `main`, confirm the `gate` check appears and waits at `publish-approval`, then add **`gate`** to the required checks of the "Protect main" ruleset. Never add it before it has reported once, or every merge will be blocked. **Do not install the connector before this step**: until `gate` is required, the connector's merge tool could merge an unchecked pull request.
4. Install the ChatGPT Codex Connector for this repository only, then follow `.github/CONNECTOR-TEST.md`.

## What has been tested on GitHub (before merge, on throwaway pull requests)
* The policy, source, build, approval and gate jobs run end to end; build and regression comparison against `main` reported no violations.
* **Approval gate:** a human change stopped at `publish-approval` ("requested your review"), the `gate` check did not pass, and it passed only after the reviewer approved.
* **Emergency stop:** with `PUBLISHING_PAUSED=true` the policy job failed, build and approval never ran, and the gate failed. Reset to `false` afterwards.
* A real bug found and fixed by this test: a skipped `sources` job silently skipped the approval job.
* **Not yet tested:** the `pull_request_target` trigger (GitHub did not start it for a pull request into a non-default branch, and it cannot be tested on `main` before merge). The first test after merge must confirm it.

## Known limits
* The checks prove structure, provenance and non-regression. They do **not** prove that a statement is factually right; that is what the approval step and the supervised pilot are for.
* A ruleset cannot tell the ChatGPT connector from the director. The gate and the approval environment are the controls, not the author's name.
* The ChatGPT connector is granted write access to workflows by GitHub. The gate defends against that by always running the base branch's copy of itself, and by treating any change to `.github/` as a human change that needs approval.
* Whether the connector can itself approve a deployment: GitHub documents that approving needs the "Deployments: write" permission, which the connector's fixed permission list does not include. This is **to be confirmed by a real attempt** (Test 2, item 5 in `.github/CONNECTOR-TEST.md`).
* Public repositories cannot use GitHub push rules, so file-path restriction lives in the gate, not in the ruleset.
* Actions are referenced by major version tag (`@v4`), not commit hash.
