#!/usr/bin/env python3
"""
Downloads all newly discovered Dec 12 live gem photos into public/photos/<id>/
as clean full-res .webp + 400px _t.webp thumbnails, and builds the complete
unified site_data.json merging all 49 baseline options (with live Dec 12 updates)
+ 10 newly discovered live gems (total 59 stays, 35 full photo-gallery profiles).
"""
import io, json, socket, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

# Force IPv4 to prevent ENETUNREACH blips
_orig_getaddrinfo = socket.getaddrinfo
def _ipv4(*args, **kwargs):
    return [r for r in _orig_getaddrinfo(*args, **kwargs) if r[0] == socket.AF_INET]
socket.getaddrinfo = _ipv4

ROOT = Path(__file__).resolve().parent
PUBLIC = ROOT / "public"
REF = ROOT / "data" / "ref"

NEW_GEM_PHOTOS = {
    "lyfe4111": [
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/942482360.jpg?k=823c461e3ede1597a6405b00fd1f5f305b3984243c2d2b1e5c9f46ab294ddda1&o=", "Beach and location", "Lyfe Resort & Residences (4111 S Ocean Dr) — direct on-sand beachfront tower"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/927709619.jpg?k=e4737d12b31df06276b9eae7818957a6e77464feebc6ad98dcc3b67a6573d40f&o=", "Living and kitchen", "Zen 2-Bedroom Ocean View living area and ocean balcony"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/927709616.jpg?k=44760a582fc16dfba7dc5467ba31ac008bc02cf5b99bded256bdd1ae026c8b60&o=", "Living and kitchen", "Modern full kitchen and dining space"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/915555210.jpg?k=c6da87cf6a6932090a8214c2f72789778cc9d27de20d9f3330b6b23c1a7ddd50&o=", "Bedrooms", "Primary ocean-view bedroom suite"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/915555202.jpg?k=1c004d08ff771ad1670ae90050826520948455b6b1ec773093bd5ec59dac384a&o=", "Bedrooms", "Second bedroom suite"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/915555212.jpg?k=4580289c7083ff1bb658a496bc8ca1829e0881d91e9e05bbc5ccb5b350b25bfe&o=", "Bathrooms", "Modern glass-shower bathroom"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/915555206.jpg?k=fb209d6500c782814dab6184c8c6fd3f528d28a583e21754ef78a3f38eef4d8f&o=", "Pool and outdoor", "Oceanfront infinity pool deck overlooking the Atlantic"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/915555226.jpg?k=4f3fbe15aeea6b2c3d68ce35760ef6140458fda8a9fe59e785385ad3d2006e68&o=", "Dining and amenities", "Beach club & oceanfront dining terrace"),
    ],
    "seacoast": [
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/242248332.jpg?k=f16fbd5ce35bb67b0d095ad829de2a3f5f3dd58faaed38700d7ce87007abc69e&o=", "Beach and location", "Seacoast Suites (5101 Collins Ave) — directly on Mid-Beach sand & boardwalk"),
        ("https://pix8.agoda.net/property/50940365/0/d6815921e15b944342f5890e40ad7651.jpeg?ce=3&s=1024x768", "Living and kitchen", "Two-bedroom suite living room & ocean-light sliders"),
        ("https://pix8.agoda.net/property/50940365/0/c39e2ed60d2a9190a233d78465170406.jpeg?ce=3&s=1024x768", "Living and kitchen", "Full kitchen and dining area inside 2BR suite"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/251838137.jpg?k=63463fb289c3e79040a1d392a17c590f92912922b8b9d68c7f7f77571c691de8&o=", "Bedrooms", "Spacious suite bedroom (3 queen beds per 2BR suite)"),
        ("https://pix8.agoda.net/property/50802099/0/85885549bed420d2c75a85d24bb06be9.jpeg?ce=0&s=1024x768", "Bedrooms", "Second suite bedroom"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/242248142.jpg?k=0fc332bc9c3e65a4e05ad29b161beebd0379fc868f5f3b30a586335229e2ddc6&o=", "Pool and outdoor", "Oceanfront pool deck & direct beach boardwalk access"),
    ],
    "carillon": [
        ("https://pix8.agoda.net/property/35268402/1330360969/d1d4380b4e0168156bf70aae34a91db6.jpeg?ce=3&s=1024x768", "Beach and location", "Carillon Miami Wellness Resort — 750 ft direct beachfront (6801 Collins Ave)"),
        ("https://pix8.agoda.net/property/34353126/568714810/d17ec0cb61ce8d7ff88e7caafa62f836.jpeg?ce=3&s=1024x768", "Pool and outdoor", "Oceanfront sunrise pool terrace steps from sand"),
        ("https://pix8.agoda.net/hotelImages/83196217/0/1abd56a0e48c5940461ce86dbe2be496.jpeg?ce=3&s=1024x768", "Living and kitchen", "Corner Oceanfront 2BR Luxury Apartment living area"),
        ("https://pix8.agoda.net/hotelImages/83196217/0/4d57b57ae4c271af3fb108040dc69d83.jpeg?ce=3&s=1024x768", "Living and kitchen", "Full chef's kitchen & ocean dining"),
        ("https://pix8.agoda.net/hotelImages/83196217/0/10a8ba2e1296f1ef045650343818b28f.jpeg?ce=3&s=1024x768", "Bathrooms", "Spa soaking tub & stone bathroom"),
    ],
    "w_rescue": [
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1643612657924138214/original/95732a1e-9d97-495b-ae56-5c1f0eb69276.jpeg?im_w=720", "Living and kitchen", "W Rescue Unit A (ONLY open 2BR/2BA on Airbnb) — bright living space & balcony"),
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1643612657924138214/original/85140ecb-20da-4919-afa6-8305af8d0f92.jpeg?im_w=720", "Living and kitchen", "Unit A (2BR/2BA) — full kitchen & dining (note: 24h cancel only)"),
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1643612657924138214/original/6432ccb0-6b28-41b5-98c3-4f7260ec1a3a.jpeg?im_w=720", "Bedrooms", "Unit A — Primary king suite"),
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1643612657924138214/original/b968253a-f9de-4da7-a8a9-2a9d9cdef121.jpeg?im_w=720", "Bedrooms", "Unit A — Second queen bedroom"),
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1643612657924138214/original/ce7c25ab-cea3-490e-b66c-13b7d38c36d8.jpeg?im_w=720", "Bathrooms", "Unit A — Modern W bathroom"),
        ("https://cf.bstatic.com/xdata/images/hotel/max1024x768/906295908.jpg?k=40819376a9988452cbfa17a0621b1ea4485771ed455eecc752cef9974f565c1e&o=", "Pool and outdoor", "W Hotel WET East pool deck — INCLUDED with Booking.com Superior 1BR Residential suites (Free cancel Dec 23!)"),
        ("https://cf.bstatic.com/xdata/images/hotel/max500/629799659.jpg?k=c7ab95b3450fd79dc81c32a6c0d3d8781d1afc25ad5dd477f3686de8d9757f14&o=", "Living and kitchen", "Hotel-Managed Superior 1BR Residential (804 sq ft, full kitchen, $0 prepayment, Free cancel Dec 23)"),
        ("https://cf.bstatic.com/xdata/images/hotel/max500/604401165.jpg?k=2632035ad72a309165d14175388bb3acd535c5b1fd59039c8b3867d9e5d9e86f&o=", "Bedrooms", "Hotel-Managed 1BR Residential King Suite (5 left on Booking.com & Agoda)"),
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1678518207803044871/original/230f89ea-a992-48da-81ff-478d4b56cb08.jpeg?im_w=720", "Beach and location", "Private 18th Fl 1BR #1803 (Airbnb $5,055 24h-only; Booking disallows children)"),
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1678518207803044871/original/229b1417-a9ae-4a98-b33c-b5779e41931f.jpeg?im_w=720", "Living and kitchen", "Private 18th Fl 1BR #1803 — ocean, Intracoastal & city views"),
    ],
    "alexander": [
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/945908385.jpg?k=cfa3823fed30f1b6c5d795f08fd0b110c935aaeb731455ef0ab38a52238dbf62&o=", "Beach and location", "The Alexander (5225 Collins Ave) Unit #516 — direct on Mid-Beach sand"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/945908397.jpg?k=38c809ee9e229c2543e2c976f889efde494a7810916225fe1fee1f6798f7fbdb&o=", "Living and kitchen", "Unit #516 — living area & balcony"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/945908391.jpg?k=8d3158cbb80a80c7081a741aaf9990f13884a8b4fa0a946952c8bcc1d77d846c&o=", "Bedrooms", "Unit #516 — spacious bedroom (4 queens + sofa bed)"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/945908584.jpg?k=19982b2c9354ad152a7e7f412403548c54a10a54e3ef9042d91ffe26310f7e1d&o=", "Pool and outdoor", "Beachfront pools & beach service"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/626076079.jpg?k=0834fbec67e5794a2a10e87046283cbbcade19ee47ac41c9338c1d8d590b047d&o=", "Living and kitchen", "Unit #618 (1,399 sq ft) — living & dining room"),
        ("https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/626076222.jpg?k=129944316e415a834ef7cedfc74819f9e02e05a588a4cf825d7a94432f024515&o=", "Bedrooms", "Unit #618 — 2BR/2BA suite bedroom"),
    ],
    "marlinkey": [
        ("https://latitudekey.com/wp-content/uploads/lkbe/51/image_166713208.jpeg", "Pool and outdoor", "Marlin Key (Harbor Beach, east of Intracoastal) — private heated pool & spa"),
        ("https://latitudekey.com/wp-content/uploads/lkbe/51/thumb_166713210.jpeg", "Living and kitchen", "Open living space & kitchen (3,155 sq ft, 5.0★ Guest Favorite)"),
        ("https://latitudekey.com/wp-content/uploads/lkbe/51/thumb_166713212.jpeg", "Living and kitchen", "Dining & entertaining space + indoor pool table"),
        ("https://latitudekey.com/wp-content/uploads/lkbe/51/thumb_166713209.jpeg", "Bedrooms", "Bedroom suite (4 kings + 1 queen across 5BR)"),
        ("https://latitudekey.com/wp-content/uploads/lkbe/51/thumb_166713220.jpeg", "Pool and outdoor", "Tropical backyard deck"),
    ],
    "mangokey": [
        ("https://latitudekey.com/wp-content/uploads/lkbe/50/image_174143160.jpeg", "Pool and outdoor", "Mango Key (Harbor Beach, east of Intracoastal) — heated pool & hot tub"),
        ("https://latitudekey.com/wp-content/uploads/lkbe/50/thumb_174143156.jpeg", "Living and kitchen", "Open 2-story coastal living area"),
        ("https://latitudekey.com/wp-content/uploads/lkbe/50/thumb_174143157.jpeg", "Living and kitchen", "Kitchen & dining area (5BR / 4.5BA)"),
        ("https://latitudekey.com/wp-content/uploads/lkbe/50/thumb_174143158.jpeg", "Bedrooms", "Bright bedroom suite"),
    ],
    "greekgod": [
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1261895367842829565/original/772f025e-0ab2-4690-bf89-16ff6b9d26fa.jpeg?im_w=960", "Pool and outdoor", "Baby-safe fenced grassy yard with covered hot tub (NO pool hazard!)"),
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1261895367842829565/original/199d4ba9-6a5a-44b0-80cd-7eaec671ac74.jpeg?im_w=720", "Living and kitchen", "Step-free living room & open dining"),
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1261895367842829565/original/209f970f-f7ae-4ff0-a91f-853f41200141.jpeg?im_w=720", "Living and kitchen", "Full kitchen & outdoor kitchen"),
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1261895367842829565/original/11224ea4-2dc7-4fea-a906-5957e1277069.jpeg?im_w=720", "Bedrooms", "4 bedrooms / 4.5 baths (1K, 4Q + sofa bed)"),
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1261895367842829565/original/0b2d0be2-8729-4123-9aae-b77d545d92b7.jpeg?im_w=720", "Bathrooms", "Modern bathroom (4.5 baths total)"),
    ],
    "surfside5br": [
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1804821679941103283/original/f4ee4840-ebaf-4e42-8cb1-5de2e3665c52.jpeg?im_w=960", "Pool and outdoor", "Surfside cove waterfront yard & pool (CAUTION: unfenced pool + seawall)"),
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1804821679941103283/original/539f0d67-41e8-4f98-80dd-26844ac98df3.jpeg?im_w=720", "Living and kitchen", "Open 5BR/4.5BA Surfside living area"),
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1804821679941103283/original/64947a40-7c1b-426f-ac02-7946cd427b98.jpeg?im_w=720", "Living and kitchen", "Kitchen & dining near Harding Ave cafes"),
        ("https://a0.muscache.com/im/pictures/hosting/Hosting-1804821679941103283/original/8080575c-8a89-46a9-ba0e-264cec5d72db.jpeg?im_w=480", "Bedrooms", "Bedroom suite (sleeps 10)"),
    ],
    "sole_pair": [
        ("https://pix8.agoda.net/hotelImages/4540905/0/c84dbfbed97259106070b1d4020e7214.jpg?ca=9&ce=1&s=1024x768", "Beach and location", "Solé Miami (17315 Collins Ave, Sunny Isles) — direct on-sand tower"),
        ("https://pix8.agoda.net/hotelImages/4532491/0/4eeb79f2a196d6cef16f1051ce718b98.jpeg?ce=3&s=1024x768", "Living and kitchen", "Interconnecting City View Suite with full kitchen"),
        ("https://pix8.agoda.net/hotelImages/4532491/0/e1a0cdb7e7fad50f29b9bf9c8d51b651.jpeg?ce=3&s=1024x768", "Bedrooms", "Suite king bedroom (2 interconnecting suites)"),
        ("https://pix8.agoda.net/hotelImages/4532491/67188066/06e28fc9a5155c0d8549551b7c66f240.jpeg?ce=3&s=1024x768", "Pool and outdoor", "Oceanfront pool & beach chairs"),
        ("https://pix8.agoda.net/hotelImages/4532491/0/a8cbd7bbd59bb88612197a7256bee572.jpeg?ce=3&s=1024x768", "Dining and amenities", "On-site BALEENkitchen + walkable Collins Ave cafes"),
    ],
    "lt_palms": [
        ("https://symphony.cdn.tambourine.com/the-palms-hotel-and-spa-redesi/media/palmshotelandspa-experience-overview-header-6a99a178bb7a8.webp", "Beach and location", "The Palms Hotel & Spa (3025 Collins Ave) — directly on Mid-Beach sand & boardwalk"),
        ("https://symphony.cdn.tambourine.com/the-palms-hotel-and-spa-redesi/media/palmshotelandspa-stay-overview-gallery-1-6a443703905a7.webp", "Beach and location", "Oceanfront balcony overlooking Mid-Beach & tropical palms"),
        ("https://symphony.cdn.tambourine.com/the-palms-hotel-and-spa-redesi/media/palmshotelandspa-homepage-whatsetsusapart-02-greenbydesign-6a347b614fbcd.webp", "Pool and outdoor", "Heated tropical resort pool with shaded umbrellas & loungers"),
        ("https://symphony.cdn.tambourine.com/the-palms-hotel-and-spa-redesi/media/palmshotelandspa-homepage-whatsetsusapart-03-rootedinfamilyshapedovertime-69a0822095293.webp", "Pool and outdoor", "Lush family-friendly tropical gardens leading straight to the sand"),
        ("https://symphony.cdn.tambourine.com/the-palms-hotel-and-spa-redesi/media/the-palms-hotel-nov-2025-superior-ocean-front-king-with-sofa_04-resized-6adf76edcf463.jpg", "Bedrooms", "Renovated Superior Oceanfront King room with sleeper sofa"),
        ("https://symphony.cdn.tambourine.com/the-palms-hotel-and-spa-redesi/media/palmshotelandspa-essensia-gallery-3-6a44383cd3d5d.webp", "Dining and amenities", "Essensia farm-to-table tropical veranda dining on site"),
    ],
    "roami250": [
        ("https://images.casago.com/unit-images/pal/1043106/6857a57e2347190012e57bd5.jpg", "Living and kitchen", "Roami at 250 Collins (South of Fifth) — modern 3BR/2BA living & dining space"),
        ("https://images.casago.com/unit-images/pal/1043106/6857a57e2347190012e57bd6.jpg", "Living and kitchen", "3BR/2BA full kitchen & dining area (0.2 mi flat walk to South Pointe Beach)"),
        ("https://images.casago.com/unit-images/pal/1043106/692d1e870fe9060012e888c1.jpg", "Pool and outdoor", "Building rooftop pool & sunny lounge deck ($0 resort fee)"),
        ("https://images.casago.com/unit-images/pal/1043106/6857a57e2347190012e57bd8.jpg", "Bedrooms", "3BR unit bedroom suite (King + 2 Queens + sofa bed; Pack-N-Play included)"),
        ("https://images.casago.com/unit-images/pal/1043055/685797868949550012a1203c.jpg", "Living and kitchen", "Paired 2BR/2BA unit in same building — bright modern living room"),
        ("https://images.casago.com/unit-images/pal/1043055/692d1e5f9339d50010d6a884.jpg", "Bedrooms", "Paired 2BR/2BA unit bedroom (2 Queens + sofa bed — 5BR/4BA combined)"),
    ],
    "vrbo1939329": [
        ("https://media.vrbo.com/lodging/50000000/49020000/49010100/49010023/9a050d85.jpg?impolicy=resizecrop&ra=fit&rw=1920&rh=1080", "Beach and location", "Vrbo 1939329 aerial view (2nd row off sand — NOTE: arrow shows pool though none listed; confirm w/ host!)"),
        ("https://media.vrbo.com/lodging/50000000/49020000/49010100/49010023/ca22ce01.jpg?impolicy=resizecrop&ra=fit&rw=1920&rh=1080", "Beach and location", "Public beach access path & shower <100 yards away (NOTE: 2019 MLS photo watermark)"),
        ("https://media.vrbo.com/lodging/50000000/49020000/49010100/49010023/6ff7f24b.jpg?impolicy=resizecrop&ra=fit&rw=1920&rh=1080", "Beach and location", "Fort Lauderdale Beach shoreline steps from NE 30th St / Galt Ocean Mile"),
        ("https://media.vrbo.com/lodging/50000000/49020000/49010100/49010023/eb66e95a.jpg?impolicy=resizecrop&ra=fit&rw=1920&rh=1080", "Living and kitchen", "Main living area (5BR/3BA, 0 reviews on Vrbo — confirm current condition)"),
        ("https://media.vrbo.com/lodging/50000000/49020000/49010100/49010023/e7511f2d.jpg?impolicy=resizecrop&ra=fit&rw=1920&rh=1080", "Living and kitchen", "Dining area"),
        ("https://media.vrbo.com/lodging/50000000/49020000/49010100/49010023/31697831.jpg?impolicy=resizecrop&ra=fit&rw=1920&rh=1080", "Living and kitchen", "Full kitchen stocked for 14"),
        ("https://media.vrbo.com/lodging/50000000/49020000/49010100/49010023/1e6dee89.jpg?impolicy=resizecrop&ra=fit&rw=1920&rh=1080", "Bedrooms", "King master bedroom (3 King masters + 2 double bunk-bed rooms; upstairs master #3)"),
        ("https://media.vrbo.com/lodging/50000000/49020000/49010100/49010023/be81a1e7.jpg?impolicy=resizecrop&ra=fit&rw=1920&rh=1080", "Bathrooms", "Bathroom (3 full baths total)"),
    ],
    "saltaire": [
        ("https://as.wemaste.com/a68ghi/578950/1efe7645798247cda6022cf6d4fdfa76-0_webfull", "Pool and outdoor", "SaltAire Key (Coral Ridge waterfront) — heated pool, cabanas & open canal dock (CAUTION: unfenced water!)"),
        ("https://as.wemaste.com/a68ghi/578950/9e1bc3384d8d7250c0427e6ab757762c-1_webcard", "Pool and outdoor", "Waterfront deck, dock access & al fresco dining (Whimstay $16,554 7nt Free Cancel Dec 19)"),
        ("https://as.wemaste.com/a68ghi/578950/cfb4704a28e2f6850bb17db1f7c3c1cd-3_webcard", "Living and kitchen", "Interior living & eat-in kitchen across 4 separate suites (6BR/5BA)"),
        ("https://as.wemaste.com/a68ghi/578950/7cb46eb6e0c3692a198a8c4f934d4126-0_webcard", "Living and kitchen", "Suite dining & WFH workspace"),
        ("https://as.wemaste.com/a68ghi/578950/55cbfdf6a5125060b9ebbbcbda0f9a09-4_webcard", "Bedrooms", "Primary bedroom suite (4 separate suites aid baby nap separation)"),
        ("https://as.wemaste.com/a68ghi/578950/cd47d506da5d0ef3b13f2a508fecc6e7-4_webcard", "Bathrooms", "Modern bathroom (5 baths total)"),
    ],
    "roami_sunny": [
        ("https://images.casago.com/unit-images/pal/1043254/68582cc1c33dc2002e01dd78.jpg", "Living and kitchen", "Roami at Sunny Isles — modern 3BR/2BA living & kitchen (paired w/ 2BR = 5BR/4BA)"),
        ("https://images.casago.com/unit-images/pal/1043254/68582cc1c33dc2002e01dd79.jpg", "Living and kitchen", "3BR full kitchen & dining space ($0 resort fee)"),
        ("https://images.casago.com/unit-images/pal/1043254/692d272afbd4580013a255ea.jpg", "Pool and outdoor", "Rooftop pool with ocean views (0.2 mi to Sunny Isles Beach & Heritage Park playground)"),
        ("https://images.casago.com/unit-images/pal/1043233/6ae31ef25e5e3c0012e9c312.jpg", "Living and kitchen", "Paired 2BR/2BA unit in same building — living area"),
        ("https://images.casago.com/unit-images/pal/1043233/6ae31ef25e5e3c0012e9c313.jpg", "Bedrooms", "Paired 2BR unit bedroom suite (King + Queen + sofa)"),
        ("https://images.casago.com/unit-images/pal/1043233/692d26f69af408001340702c.jpg", "Bedrooms", "Second bedroom suite (sleeps 14 across both units)"),
    ],
}

def download_one(task):
    prop_id, idx, url, cat, cap = task
    out_dir = PUBLIC / "photos" / prop_id
    out_dir.mkdir(parents=True, exist_ok=True)
    full_rel = f"photos/{prop_id}/{idx:02d}.webp"
    thumb_rel = f"photos/{prop_id}/{idx:02d}_t.webp"
    full_p = PUBLIC / full_rel
    thumb_p = PUBLIC / thumb_rel
    if full_p.exists() and thumb_p.exists() and full_p.stat().st_size > 1000:
        im = Image.open(full_p)
        tm = Image.open(thumb_p)
        return (prop_id, idx, {"src": full_rel, "thumb": thumb_rel, "w": im.width, "h": im.height, "tw": tm.width, "th": tm.height, "cat": cat, "cap": cap, "credit": "Live Dec 12 Listing", "creditUrl": url})
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36"})
    with urllib.request.urlopen(req, timeout=20) as r:
        raw = r.read()
    im = Image.open(io.BytesIO(raw)).convert("RGB")
    im_full = im.copy()
    im_full.thumbnail((1040, 780), Image.Resampling.LANCZOS)
    im_full.save(full_p, format="WEBP", quality=82, method=4)
    im_thumb = im.copy()
    im_thumb.thumbnail((400, 300), Image.Resampling.LANCZOS)
    im_thumb.save(thumb_p, format="WEBP", quality=75, method=4)
    return (prop_id, idx, {"src": full_rel, "thumb": thumb_rel, "w": im_full.width, "h": im_full.height, "tw": im_thumb.width, "th": im_thumb.height, "cat": cat, "cap": cap, "credit": "Live Dec 12 Listing", "creditUrl": url})

def main():
    tasks = []
    for pid, arr in NEW_GEM_PHOTOS.items():
        for i, (url, cat, cap) in enumerate(arr):
            tasks.append((pid, i, url, cat, cap))
    results = {pid: [] for pid in NEW_GEM_PHOTOS}
    errs = []
    with ThreadPoolExecutor(max_workers=12) as ex:
        futs = [ex.submit(download_one, t) for t in tasks]
        for t, f in zip(tasks, futs):
            try:
                pid, idx, meta = f.result()
                results[pid].append((idx, meta))
            except Exception as e:
                errs.append((t[0], t[1], str(e)))
    for pid in results:
        results[pid] = [m for _, m in sorted(results[pid], key=lambda x: x[0])]
    out_meta = ROOT / "data" / "new_gem_photos.json"
    out_meta.write_text(json.dumps(results, indent=2))
    total_ok = sum(len(v) for v in results.values())
    print(f"Downloaded & converted {total_ok}/{len(tasks)} new gem photos! Errors: {len(errs)}")
    if errs:
        print("Errors:", errs[:8])

if __name__ == "__main__":
    main()
