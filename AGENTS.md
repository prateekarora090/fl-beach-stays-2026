# Florida beach stays

Read [the approval rules and registration checklist](HOUSE_REGISTRATION.md) and [the maintainer guide](FAMILY_GUIDE.md) before editing the family guide. Check [the research handoff](HANDOFF.md) for prior searches.

- Any agent may research, record evidence and prepare candidates. Leave new IDs out of `public/family/approvals.js` until the owner explicitly approves publication.
- Get explicit owner approval **before adding or updating anything on Stays**, including order, copy, photos, prices, dated rechecks, filters, badges and the Two units section. Show the proposed change first. Do not infer permission from prior approval of an older version.
- Top Picks need explicit, named approval. Only The Broadwalk House and Villa Del Sol are approved. Southern Exposure is a Candidate.
- Keep separate-unit combinations inside Two units. Obtain distinct explicit approval per layout and destination for any wider display. The one-booking internally connected Beachside Bungalow is approved for the main list. No other split exception exists.
- Never refresh approved fingerprints to quiet a failing check. Store unapproved evidence separately. Do not publish private messages, children’s media, family names, rosters or votes.
- Run `node tools/check-release.mjs` before merging. Compare the **entire** Pages tree to the reviewed public tree using the same command with the Pages checkout path before pushing. Never overwrite another agent’s changes. Preserve the original planner, historical search files, gallery assets and existing links.
