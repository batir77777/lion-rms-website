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
2. **No reviewer attribution.** Automation may not set `reviewerId`, `complianceReviewerId`, `verifiedBy`, `reviewedDate` or `nextReviewDue`. Those record the director's own sign-off.
3. **Source verification.** The page's `sourceUrl` and every URL in the pull request's "Source verification" table must be on the approved list in `editorial-policy.json`, must resolve over HTTPS, and must not redirect to another host. `sourceCheckedDate` must be recent.
4. **Duplicate prevention.** Slug, id, near-identical titles and reused source URLs are rejected.
5. **Build and regression.** Full build, content validation, content audit and the full test suite, compared with the base branch built the same way. A **new** test failure, a **new** audit issue, a **removed sitemap page** or a **fall in the number of tests** stops the change. Failures that already exist on `main` are reported, not hidden.
6. **Structured data.** JSON-LD on each new page must parse and carry `@context`, `@type` and the required article fields.
7. **Exception reporting.** On failure the gate leaves one comment and the label `needs-judgement` on the pull request, and GitHub notifies the owner.

### Tiers
* **Tier 0, never automatic:** legislation, standards, interpretation, fire engineering, downloads, code, configuration, tests, workflows.
* **Tier 1:** weekly article and monthly download. Prepared and checked automatically; the director approves in one tap.
* **Tier 2:** news briefs only, and only while `standing-authorisation.json` is active.

## Standing authorisation for news briefs (Tier 2)
Switched **off**. For it to work, all of the following must be true: the director has recorded the decision in `.github/standing-authorisation.json`; at least four supervised items are listed; the end date is no more than 90 days after the start date; the page carries the disclosure line in `editorial-policy.json`; and the policy prerequisite `nonHumanReviewerModeImplemented` is `true`.

**Open decision.** The site's content schema requires a named human reviewer on every published news item, and only the director exists in the reviewer registry. Unattended publication would therefore attribute a professional review to the director that he has not performed. It stays disabled until a clearly labelled "automatically verified, not professionally reviewed" mode exists and he has approved it. A weekly job opens an issue 14 days before expiry. After expiry the gate refuses Tier 2 by itself.

## Emergency stop (any one of these)
1. **Stop new drafts:** pause the "Lion RMS weekly editorial" task in ChatGPT.
2. **Stop anything passing the gate:** GitHub, Settings, Secrets and variables, Actions, Variables, add `PUBLISHING_PAUSED` with the value `true`. Delete it (or set `false`) to resume. This also blocks human pull requests, so for an urgent fix use step 4.
3. **Cut the connector off:** GitHub, Settings, Applications, revoke "ChatGPT Codex Connector" (and uninstall it under Installed GitHub Apps once installed).
4. **Last resort for the owner:** Settings, Rules, Rulesets, "Protect main", set Enforcement to Disabled, make the fix, set it back to Active.

## Rollback
* **A bad page is live:** in Vercel, Deployments, find the last good production deployment, Promote / Instant Rollback. This is immediate and does not touch GitHub.
* **Then fix the source:** open the merged pull request in GitHub and press **Revert**. That creates a revert pull request, which goes through the same gate and approval.

## One-time setup order (do not skip the first step)
1. Create the environment **`publish-approval`** (Settings, Environments): required reviewer = the director only, **Prevent self-review off**. If the workflow runs before this exists, GitHub creates the environment with *no* reviewer and the approval step would pass by itself. Check the reviewer is shown before proceeding.
2. Merge the pull request that adds these files.
3. Open any test pull request, confirm the `gate` check appears, then add **`gate`** to the required checks of the "Protect main" ruleset. Never add it before it has reported once, or every merge will be blocked.
4. Install the ChatGPT Codex Connector for this repository only, then repeat the isolated branch and draft pull request test.

## Known limits
* The checks prove structure, provenance and non-regression. They do **not** prove that a statement is factually right; that is what the approval step and the supervised pilot are for.
* A ruleset cannot tell the ChatGPT connector from the director. The gate and the approval environment are the controls, not the author's name.
* The ChatGPT connector is granted write access to workflows by GitHub. The gate defends against that by always running the base branch's copy of itself, and by treating any change to `.github/` as a human change that needs approval.
* Whether the connector can itself approve a deployment is **not yet verified**. Test this before relying on it.
* Public repositories cannot use GitHub push rules, so file-path restriction lives in the gate, not in the ruleset.
* Actions are referenced by major version tag (`@v4`), not commit hash.
