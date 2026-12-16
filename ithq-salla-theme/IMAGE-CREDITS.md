# Image credits: Ithq + Saaf v1.2.0 demos and screenshots

Every photo in the v1.2 demo stores, screenshots, thumbnails, icons and demo-store product images comes from
the six images below. All were found through the Openverse API (`api.openverse.org`, license filter `cc0,pdm`)
and downloaded through the Openverse thumbnail endpoint (`/v1/images/<id>/thumb/?full_size=true`).
They are **demo content only**: the theme code ships no photos (empty image slots fall back to the original drawings).
Merchants replace them with their own product photos.

| # | Openverse id | Title | Creator | License | Source page | How it is used |
|---|---|---|---|---|---|---|
| 1 | 1aa27ff1-9e57-4504-b3a4-3397fc552373 | A typical date palm, Phoenix dactylifera (Egypt) | Centers for Disease Control and Prevention (PHIL) | CC0 | https://www.rawpixel.com/image/2288338/free-photo-image-palm-tree-egypt-dates | Ithq hero background + palm cut-out (sky colour key), khalal stage, Saaf palm tile |
| 2 | 6c76bbac-266f-4946-9560-367b57961d65 | Medjool Dates | chooyutshing (Flickr) | Public Domain Mark | https://www.flickr.com/photos/25802865@N08/55237678000 | Plate cut-out (convex hull), tamr stage, sukkari/khalas/medjool crops, product images |
| 3 | cc6130d8-70a7-4dbf-8ef1-f79e5d5f4a03 | Small bowls nuts, cashews, dates | rawpixel (no creator listed) | CC0 | https://www.rawpixel.com/image/3304233/free-photo-image-almond-bean-bowl | Bowl of dates cut-out (circle mask): ajwa tiles, product images |
| 4 | a2dfc222-c4d1-4a36-8b54-093cc8afa86c | Groves Medjool date trees, Martha's (Arizona) | Carol M. Highsmith (Library of Congress) | CC0 | https://www.rawpixel.com/image/582455/carol-highsmiths-arizona-photograph | Barhi variety crop, Saaf grove tile |
| 5 | 8bd20609-31a0-4207-b773-803e4ea13f1b | Date palm (Phoenix dactylifera), Traité des arbres fruitiers | New York Public Library | CC0 | https://www.rawpixel.com/image/568573/date-palm-plant | Rutab stage (botanical plate) |
| 6 | d17d2d9e-177c-4b5d-bed3-328aa04f3b71 | Date palm, Phoenix dactylifera, Traité des arbres fruitiers | New York Public Library | CC0 | https://www.rawpixel.com/image/568520/date-palm-fruits | Saqi variety crop (fruit and seed plate) |

Processing (crops, cut-outs, colour grounds, compositing) is done by `photo-kit/make_kit.py` and `/tmp/pack.py`-style
pack steps; no AI generation and no people or brand logos appear in any image.
Not used: Pinterest / reference-board images (research only), Wikimedia originals (download blocked here).
