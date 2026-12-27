# Florida trip

**Mango Key is booked.** Start with [the commute handoff](COMMUTE_HANDOFF.md) for the trip, mode guide and route map. Use [the vendor registry and research queue](COMMUTE_RESEARCH.md) to add offers or check earlier findings. The lodging search is historical. Keep commute work separate from Stays, its voting data and its approval records.

Check `git status -sb`, current `origin/main` and [open PRs](https://github.com/prateekarora090/fl-beach-stays-2026/pulls) before editing. Use a branch per task. Share the branch, affected option or destination IDs, evidence, checks and unresolved questions in the PR. Run `node tools/check-release.mjs` from the repository root with Node 22. Only `public/` deploys to Pages, but **all tracked files are public**.

Activities for the week (boat day, Marriott day, New Year's Eve) live in `public/activities/`, one data module per page in `public/activities/data/`. Read [what was checked and how to edit](research/activities.md). `node tools/check-activities.mjs` covers them.

## Lodging and release rules

Read [the approval rules and registration checklist](HOUSE_REGISTRATION.md) and [the maintainer guide](FAMILY_GUIDE.md) before editing the family guide. Check [the research handoff](HANDOFF.md) for prior searches.

- Any agent may research, record evidence and prepare candidates. **Do not pre-curate or silently drop qualifying options** — register all real qualifying candidates transparently into Research (omitting them from `public/family/approvals.js`) so the owner can review photos and tradeoffs collaboratively.
- Get explicit owner approval **before adding or updating anything on Stays**, including order, copy, photos, prices, dated rechecks, filters, badges and the Two units section. Show the proposed change first. Do not infer permission from prior approval of an older version.
- Top Picks need explicit, named approval. The current five in order are The Broadwalk House, Villa Del Sol, Mango Key, Middle River Estate and Surfside Cove. The five former Panhandle picks are second tier. Hendrick Key has a second-tier reference with a canal warning only. Keep it off the single-home ballot. Hollywood Broadwalk Pool Villa is an alias for The Broadwalk House.
- Keep separate-unit combinations inside Two units. Obtain distinct explicit approval per layout and destination for any wider display. The one-booking internally connected Beachside Bungalow is approved for the main list. Hendrick Key’s second-tier reference does not extend to any other surface.
- Never refresh approved fingerprints to quiet a failing check, and **never add the `owner-approved` GitHub PR label yourself** (only the human owner adds that label after reviewing a PR that modifies `approvals.js` or `approved-stays.json`). Store unapproved evidence separately. Do not publish private messages or children’s media. (Owner explicitly approved hardcoding the 10-person family voting roster and `iam<name>` self-identification in `public/family/votes.js` on Dec 13 for this temporary trip site.)
- Run `node tools/check-release.mjs` before merging. GitHub Actions (`.github/workflows/family-guide.yml`) verifies every PR and automatically fast-forwards `gh-pages` to match `HEAD:public` when merged to `main`. Never overwrite another agent’s changes. Preserve the original planner, historical search files, gallery assets and existing links.
