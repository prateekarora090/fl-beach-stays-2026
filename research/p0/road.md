# Road and group travel • Dec 25, 2026

Base a951d31. Compare a seven-day rental Dec 26 at 4 pm to Jan 2 at 10 am with one round trip. Count ten people including the child and the driver for a self-drive option. An airport is a **pricing example**. Tickets, party splits, bags, home parking and flight times are not established here. No provider has confirmed an exact arrangement.

## Bridge evidence

The [FDOT inventory](https://www.arcgis.com/home/item.html?id=4a61f17ab4784202ae10d7d5fb3bf9de) reports maximum posted limits from Florida’s Roadway Characteristics Inventory. The layer describes an inventory, subject to changes in the field. On Dec 25 at 16:21 UTC, the [bounding-box query](https://services1.arcgis.com/O1JpcwDW8sjYuddV/arcgis/rest/services/Maximum_Speed_Limit_TDA/FeatureServer/0/query?geometry=-80.142%2C26.096%2C-80.100%2C26.125&geometryType=esriGeometryEnvelope&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=*&outSR=4326&geometryPrecision=5&f=geojson) returned 18 features. Filter ROADWAY = 86180000. The relevant features have ROAD_SIDE C, a centerline. This is one observation per segment, with no independent directional sign check.

| Feature | Milepoints | Endpoints west to east or north, lon / lat | SPEED |
| --- | --- | --- | --- |
| 7885 | 0–1.607 | −80.13678 / 26.10021 to −80.11095 / 26.10111, including SE 17th bridge | 35 mph |
| 5931 | 1.607–2.516 | −80.11095 / 26.10111 to −80.10556 / 26.11289, past home | 30 mph |
| 6051 | 2.516–2.964 | −80.10556 / 26.11289 to −80.10458 / 26.11929, continuing north | 30 mph |

[Florida §316.2122](https://www.flsenate.gov/Laws/Statutes/2026/316.2122) limits driving an LSV along a street to posted limits of 35 mph or below. Drivers need a valid license. Check local bans, current signs in **both** directions, turns along the entire journey, parking, insurance and the operator agreement. The data weakens the old 45 mph claim. It cannot authorize a trip. [FDOT identifies both streets as SR A1A](https://d4fdot.com/projects/state-road-s-r-a1a-advanced-transportation-management-system-atms-implementation-project/). Keep `prime-sirius` excluded under the [previously reviewed terms](https://journeerentals.com/rental-agreement.pdf). The PDF could not be independently reloaded today. `street-legal` advertises a delivered six-seater, with price and route terms outstanding. A seven-day advance window disqualifies the old `beach-six` web form for arrival. A cart still splits the party.

## Group economics

- Prioritize [Florida Shuttle Van](https://www.floridashuttlevan.com/pricing/) for a quote. Its 7–10 tier covers residences and lists $120–180 per leg including tax, tolls, luggage and child seats. At identical rates in each direction that would be $240–360 for two trips. Confirm geography, pickup, return time, baggage volume, after-hours and holiday charges and the actual restraint. [Fort Lauderdale Shuttle](https://fortlauderdaleshuttle.com/) lists $135 for ten to beach **hotels**. Do not assume private-home eligibility.
- [Host Sprinter](https://latitudekey.com/amenities/13-passenger-vip-mercedes/) lists 13 passenger seats. Two continuous hours would start at $545 before extras. Two separate one-hour reservations start at $590 if both qualify, with no reserved waiting in between.
- Compare `nation-week` and `tigertail-week` with Enterprise and Avis 12-seat categories. The [Nation schedule](https://nationvanrentals.com/pricing/) adds cleaning, an airport fee and peak-day adjustments. [Tigertail](https://www.tigertailrentals.com/pricing) adds delivery. Check liability coverage for the **exact** class. [NHTSA van guidance](https://www.nhtsa.gov/road-safety/15-passenger-vans) makes an experienced driver essential to this plan.
- For a split trip, the [seven-seat van](https://latitudekey.com/amenities/mini-van/) still leaves at least three people requiring another ride. Two four-seat passenger cars also fall short for ten passengers. Check one or more actual large-vehicle capacities after adding gear. An app category cannot guarantee a particular model or simultaneous pickups.
- For car travel, arrange an appropriate child restraint and check installation. [Florida §316.613(6)](https://www.flsenate.gov/Laws/Statutes/2026/316.613) explicitly addresses the responsible adult in a hired vehicle. [NHTSA](https://www.nhtsa.gov/vehicle-safety/car-seats-and-booster-seats) recommends rear-facing through the seat’s applicable height or weight limit. Confirm the seat before travel. A generic child seat or booster listing is insufficient.

Prices and original evidence are in [road.json](../../public/commute/data/vendors/road.json). Do not multiply transfer rates into a week of on-demand service. Obtain separate leg quotes before deriving a break-even point.
