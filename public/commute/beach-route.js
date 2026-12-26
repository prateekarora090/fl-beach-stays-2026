// Fort Lauderdale sidewalk GIS, FDOT centerline and short crossing connectors.
// Vertices simplified for a north-up diagram. Distances use original polylines.
const road = '17,514 19,513 21,507 24,505 43,491 63,473 77,456 92,434 102,412 109,391 113,375 115,360 122,298 126,242 127,229 128,224 133,210 139,198 146,187 146,186 158,173 168,162 184,138 189,131 198,118 212,100 237,65 244,56 253,43 255,40 260,29 266,13 271,-2 273,-10'
const outward = [
  "75,451 79,446 83,439 87,433 90,427 93,422 95,416 98,410 101,403 103,396 106,388 108,381 109,374 110,367 111,359 112,353 113,344 112,340 124,338 125,336 127,328 125,327",
  "125,327 124,322 125,313 126,305 127,296 128,288 128,281 128,274 129,266 129,257 129,249 130,241 131,234 132,228 133,221 135,216 137,211 140,206 143,200 147,194 151,189 156,183 160,178 166,171 170,166 173,161 178,155 182,148 187,142 191,135 195,129 198,126 199,126",
  "199,126 205,119",
  "205,119 205,116 210,110 213,106 217,101 221,95 226,88 230,82 235,76 240,70 243,65 247,60 251,53 255,47",
  "255,47 259,50 264,55 272,56 273,55"
]
const homeward = [
  "273,55 272,56 264,55 259,50 255,47 255,47 251,53 247,60 243,65 240,70 235,76 230,82 226,88 221,95 217,101 213,106 210,110 205,116 205,119 195,113",
  "195,113 192,118 187,125 182,131 179,136 176,142 171,148 168,153 163,159 159,164 154,170 150,176 145,181 140,187 138,191 134,197 131,202 128,209 126,213 124,219 123,225 122,232 121,239 120,246 120,254 119,262 119,270 119,276 119,284 118,291 117,299 116,308 115,316 115,325 113,328 112,328",
  "112,328 112,340",
  "112,340 113,344 112,352 111,358 110,365 109,373 108,380 106,387 104,394 101,402 98,409 96,415 93,421 91,426 87,432 84,438 80,444 76,450 75,451"
]

export function routeMap(home = false) {
  const lines = home ? homeward : outward
  const route = lines.map((points,i) =>
    `<polyline points="${points}" stroke="${i%2?'#006962':'#ab400c'}" stroke-width="4.7"
      ${i%2?'':'stroke-dasharray="3 6"'}/>`).join('')
  return `<svg viewBox="0 0 346 485" role="img" aria-label="${home?'Beach to house. Push south to Holiday Drive and west across Seabreeze, then use the west sidewalk.':'House to beach. Push across Seabreeze first, then the east side of Harbor Beach Parkway, use the east sidewalk and push across Holiday Drive.'}">
    <rect width="346" height="485" rx="14" fill="#edf5ef"/>
    <path d="M294 0 L280 50 Q275 100 305 157 L314 485 H346 V0Z" fill="#f8e8c2"/>
    <path d="M313 0 Q296 57 313 124 L333 485 H346 V0Z" fill="#bbdfeb"/>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M0 334H188 M196 119L210 132H272L276 109 M214 101H179" stroke="#c7d6d5" stroke-width="7"/>
      <polyline points="${road}" stroke-width="9" stroke="#aabdbf"/>
      <polyline points="${road}" stroke-dasharray="4 5" stroke="#fff"/>
      ${route}
    </g>
    <g font-family="system-ui,sans-serif" font-size="13" font-weight="650" fill="#122f38">
      <text x="17" y="28">↑ N</text>
      <text x="236" y="37" text-anchor="end">Beach Park</text>
      <text x="236" y="54" text-anchor="end" font-size="12">South rack</text>
      <text x="10" y="161" font-size="12">Holiday Dr</text>
      <path d="M81 157 L141 157 L185 119" stroke="#456b69" fill="none"/>
      <text x="227" y="148" font-size="11">Sand access</text>
      <text x="155" y="249">Seabreeze</text><text x="155" y="265" font-size="12">SR A1A</text>
      <text x="10" y="311" font-size="12">Harbor Beach</text><text x="10" y="326" font-size="12">Parkway</text>
      <text x="96" y="455">House</text>
      <text transform="translate(318 313) rotate(-90)" text-anchor="middle" font-size="11" fill="#315b75">Atlantic Ocean</text>
      <path d="M228 447h51m-51 -3v6m51 -6v6" stroke="#315b75" stroke-width="1.7"/>
      <text x="254" y="465" text-anchor="middle" font-size="11">100 m</text>
    </g>
    ${[[75,451],[118,334],[202,120],[274,55]].map(([x,y],i)=>`<g><circle cx="${x}" cy="${y}" r="10.5" fill="${i===1||i===2?'#9d380b':'#103b3e'}" stroke="white" stroke-width="2"/><text x="${x}" y="${y+4}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="white">${home?4-i:i+1}</text></g>`).join('')}
  </svg>`
}
