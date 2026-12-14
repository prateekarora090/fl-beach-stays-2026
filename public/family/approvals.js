// Each placement requires explicit approval. A new record starts in Research.
// Priority places the five favorites first. Preserve all other relative positions. The release check also verifies approved content and photos.
export const placements = [
  {id:'bw6', view:'homes', topPick:true, priority:1, approved:'2026-12-13'},
  {id:'villa-del-sol', view:'homes', topPick:true, priority:2, approved:'2026-12-13'},
  {id:'surfside-house', view:'homes', approved:'2026-12-13'},
  {id:'bungalow', view:'homes', connected:true, approved:'2026-12-13'},
  {id:'southern-exposure', view:'homes', approved:'2026-12-13'},
  {id:'summer-house', view:'homes', approved:'2026-12-13'},
  {id:'happy-ours', view:'homes', approved:'2026-12-13'},
  {id:'lyfe4111', view:'pairs', approved:'2026-12-13'},
  {id:'roami250', view:'pairs', approved:'2026-12-13'},
  {id:'sole_pair', view:'pairs', approved:'2026-12-13'},
  {id:'alexander', view:'pairs', approved:'2026-12-13'},
  // Append to preserve the locked order of existing entries in both views.
  {id:'gritz-carlton', view:'homes', secondTier:true, approved:'2026-12-13'},
  {id:'five-oclock', view:'homes', approved:'2026-12-13'},
  {id:'esmeralda', view:'homes', approved:'2026-12-13'},
  {id:'dunes-205', view:'homes', approved:'2026-12-13'},
  {id:'double-jack', view:'homes', approved:'2026-12-13'},
  {id:'sea-winds-9', view:'homes', approved:'2026-12-13'},
  {id:'feeling-good-seaside', view:'homes', secondTier:true, approved:'2026-12-13'},
  {id:'selah-seaside', view:'homes', secondTier:true, approved:'2026-12-13'},
  {id:'toast-to-the-coast', view:'homes', secondTier:true, approved:'2026-12-13'},
  {id:'winston-at-rosemary', view:'homes', secondTier:true, approved:'2026-12-13'},
  {id:'surfside-cove', view:'homes', topPick:true, priority:5, approved:'2026-12-13'},
  {id:'mango-key', view:'homes', topPick:true, priority:3, approved:'2026-12-13'},
  {id:'middle-river-estate', view:'homes', topPick:true, priority:4, approved:'2026-12-13'}
]
// An exception must name a layout and the specific surface the owner approved.
// No exceptions have been granted. A Top Pick approval never grants one.
export const splitExceptions = []
