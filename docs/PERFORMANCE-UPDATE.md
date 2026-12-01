# Emberwake 1.0.1 performance update

The owner reported slow loading and play on an Intel UHD / Core i5-1035G1 computer with approximately 16 GB of system memory. This update preserves the High preset, full render scale, original model detail, shadows and texture resolution.

## Loading

The exact 512 × 512 × 8 ground albedo and normal arrays are loaded from compressed prepared assets. All twenty item icons retain their original 256 × 256 render. This removes repeated procedural ground generation, item rendering and GPU readback during startup. Development can regenerate these assets with `npm run prepare:visuals` after preparing updated models.

Local isolated checks of the expanded game previously measured roughly 75 seconds, with considerable run-to-run variation. The updated build measured approximately 16–31 seconds in several development checks and 17.3 seconds in the campaign smoke check. Network speed, other GPU activity and browser state still affect load time. The extra prepared visual data adds about 10 MB to the initial download.

## Play

Grass uses conservative spatial batches and early shader exits for grass that is outside the view or has zero density. Every original High lattice cell and blade remains. Water visibility uses asynchronous GPU queries to avoid an unnecessary planar reflection pass. Visible reflections keep their original resolution.

Slow frames previously lost simulation time above 50 ms. The game now advances in stable substeps while drawing once, keeping travel speed consistent. GPU fences keep the rendering queue bounded to two frames while controls and simulation continue to update. Point-light requests are renewed once per simulation step, so catching up does not duplicate the same light in the six-light pool.

An additional full-precision grass calculation cache was rejected after it increased bandwidth/render cost on this Intel GPU. The shipped update uses the faster direct calculation path.

## Validation and limits

The visual checks verify the complete High grass lattice, unchanged texture bytes after GPU upload, visible full-resolution reflections, movement consistency at low frame rates, one draw per frame, and continued simulation while the GPU is busy. Eleven logic tests passed. A complete campaign smoke check passed 35 interaction, bridge, choice, ending and save checks; the original release's eight-branch campaign QA remains recorded separately.

This hardware remains a constraint for the High renderer. Stable 30 or 60 FPS has not been established. Improving loading and input response does not make the integrated GPU equivalent to a dedicated graphics card. No graphics preset has been silently lowered.

An optional **Performance** preset retains High's render resolution, model and texture detail. It uses sparser grass, shorter 1024-pixel shadows and FXAA, and disables volumetric light shafts and planar world reflections; water retains its detailed surface and sky reflection. These are explicit visual tradeoffs for the player to choose. High remains the default. The player can explicitly choose Performance in Settings or via `?q=performance`.
