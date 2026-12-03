# SPEC — Module 10: Tiles & Environments

Parent spec: [../../SPEC.md](../../SPEC.md). Slugs and titles come from `docs/.vitepress/course.ts`.

## Objectives

After this module a learner can:

1. Explain tiles, tilesets and tilemaps, choose a tile size (8/16/32) relative to the hero and
   keep tiles consistent with (and calmer than) sprites.
2. Draw seamless tiles, test them with the tiled view and the offset check, and fix seams.
3. Avoid visible repetition with a calm base tile, variants with matching edges and decorations.
4. Draw transition sets (3×3, inner corners) and explain 16-tile corner and 47-tile blob sets.
5. Build a layered background with atmospheric perspective and choose parallax speeds.

## Shared art

Craft 16 only. Grass `#4d9b54` with `#a7d468` blades and `#2e5c4b` roots/rim; dirt `#d9a066` with
`#f08a4b` / `#f4f1e8` pebbles and `#7a2e3a` shadow. All tiles are generated so that every
"seamless" figure really wraps around and every transition figure is built from real tiles.
Tiling is shown by composing repeated copies (2×2, 3×2) in one PixelArt.

## Lessons — must cover

| Lesson | Must cover | Figures / components |
| --- | --- | --- |
| 01 Tile basics & grids | Grid and cells; tile vs tileset vs tilemap table; 8/16/32 comparison table; hero 1–2 tiles tall; consistency with sprites (pixel size, palette, light, detail, lower contrast); tool notes (Aseprite tilemap layers, tiled mode, Tiled) | Tileset / tilemap / exploded grid trio; bricks at 8, 16, 32; Do/Avoid busy vs calm background with Pip; PixelPlayer ground tile shown twice (32×16, 7 steps); editor `m10-l01-ground` (32×16) |
| 02 Seamless tiles | Seams vs repeats; wrap-around definition; no button shading; rules; tiled view and offset check; offset-paint-offset fix; landmark features; base/variant/decoration table; squint test | Do/Avoid button-shaded vs seamless (2×2); offset check trio; Do/Avoid flower grid vs variants (3×2); PixelPlayer seamless grass on 2×2 view (7 steps); editor `m10-l02-seamless` (32×32) |
| 03 Autotiling & transitions | Autotiling definition; hard edge vs transition (bumpy border, rim, shadow); 3×3 set table; draw as one image; edge tiles must repeat; inner corners (13 tiles); 16 corner set and 47 blob set explained simply; set comparison table; engine names (Godot terrains, Unity Rule Tiles, Tiled Wang sets); multi-terrain guidelines | Do/Avoid transitions; 3×3 set exploded + assembled; Do/Avoid inner corners; 16-tile corner set; PixelPlayer autotiler stages (32×24, 7 steps); editor `m10-l03-patch` (24×24) |
| 04 Backgrounds & parallax | Layer table (detail, contrast, speed); layers tile horizontally; atmospheric perspective (value, saturation, contrast per depth; night inversion); parallax factors (halving); foreground layer; pixel snapping and jitter; readability checks | Do/Avoid flat vs depth-graded scene; PixelPlayer back-to-front (32×24, 7 steps); 48-frame seamless parallax PixelAnim (24×16); editor `m10-l04-layers` (32×24) |

Videos (verified with `scripts/verify-videos.mjs`): `gij7lpQv-qo` (L1), `fumwJ85EZlQ` (L2),
`7_qw0tWR3yk` (L4). L3 has no video.

## Lab outline — a grass-and-dirt tileset

* Editor: `m10-lab-tileset`, 48×48 (3×3 tiles of 16×16), Craft 16.
* Required: four rounded outer corners, four edges with the border through the middle of the
  tile, a seamless full-grass center, consistent rim and shadow, edges that repeat along their
  direction.
* Steps: plan grid → dirt base → grass shape → bumpy border → rim and shadow → grass texture →
  test edges → check at 1×.
* Reference solution in `::: details`: assembled 48×48 set, exploded set, 8×8 test map with inner corners.
* Checklist, exercises (inner corners, center variant, another terrain pair), stretch goals
  (Tiled/Godot/Unity test map, Aseprite tilemap layers, 16/47 sets), recap.
