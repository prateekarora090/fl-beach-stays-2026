# Florida beach stays

Read [the approval rules and registration checklist](HOUSE_REGISTRATION.md) and [the maintainer guide](FAMILY_GUIDE.md) before editing the family guide. Check [the research handoff](HANDOFF.md) for prior searches.

- Any agent may research, record evidence and prepare candidates. **Do not pre-curate or silently drop qualifying options** — register all real qualifying candidates transparently into Research (omitting them from `public/family/approvals.js`) so the owner can review photos and tradeoffs collaboratively.
- Get explicit owner approval **before adding or updating anything on Stays**, including order, copy, photos, prices, dated rechecks, filters, badges and the Two units section. Show the proposed change first. Do not infer permission from prior approval of an older version.
- Top Picks need explicit, named approval. Only The Broadwalk House, Villa Del Sol, Gritz Carlton, Feeling Good Again · Seaside Ave and Selah · Seaside Pool & Tower are approved. Southern Exposure is a Candidate.
- Keep separate-unit combinations inside Two units. Obtain distinct explicit approval per layout and destination for any wider display. The one-booking internally connected Beachside Bungalow is approved for the main list. No other split exception exists.
- Never refresh approved fingerprints to quiet a failing check, and **never add the `owner-approved` GitHub PR label yourself** (only the human owner adds that label after reviewing a PR that modifies `approvals.js` or `approved-stays.json`). Store unapproved evidence separately. Do not publish private messages, children’s media, family names, rosters or votes.
- Run `node tools/check-release.mjs` before merging. GitHub Actions (`.github/workflows/family-guide.yml`) verifies every PR and automatically fast-forwards `gh-pages` to match `HEAD:public` when merged to `main`. Never overwrite another agent’s changes. Preserve the original planner, historical search files, gallery assets and existing links.
