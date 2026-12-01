# Emberwake · Echoes of Veyr

A browser-based dark-fantasy mystery about memory, consent, and the cost of keeping a light alive. Players enter directly, with no account. Progress stays in their browser.

## The design problem

Turn an existing open-source alchemy adventure into a distinct, authored experience while preserving its detailed rendering. A new title and palette would not establish a new game. The extension needed a new opening, a coherent narrative, physical puzzles, original landmarks, and consequences that persist beyond the ending.

## The resulting experience

The memory lens reveals how a place used to be. Players use that information to reconstruct the present across three chapters:

1. **Silent Archive:** recall a celestial configuration, set three dials, and restore an armillary crown. Choose whether people’s names or their sanctuary should return first.
2. **Drowned Scriptorium:** reveal missing spans and bind them with Ember. Restored stone becomes walkable collision. Recover Eira’s ledger and choose a public confession or a promise of repair.
3. **Beacon Heart:** replay the final night with a sequence that changes according to the ledger decision. Form the Stone and choose an amber watch or a dawn that releases the island’s memories.

Wrong answers reset a sequence without consuming progress. Ember renews at a reservoir. Chapters have remembered sanctuaries and optional memory passages. Players can continue exploring after the ending.

## Original contribution and inherited foundation

| Emberwake extension | Tria Prima foundation retained |
| --- | --- |
| Brand, visual identity, loading screen, prologue, arrival composition, HUD and investigation desk | WebGL rendering, detailed terrain, water, shadows, procedural material system |
| Three-chapter campaign, lens reconstruction, authored puzzle logic and checkpoints | Player movement, collision system, inventory and alchemy simulation |
| Archive, Scriptorium, Beacon Heart, restoration props and spectral witnesses | The surrounding island, existing flora, ruins and exploration systems |
| Eira/Rowan narrative, clues, earlier decisions and persistent endings | Synthesized instrument engine and environmental audio foundation |
| New title and chapter melodies, reconstruction sounds | Existing synthesis, mixer and limiter |
| Prepared geometry loading and branch/save QA | Deterministic original model builders |

**Credit:** Emberwake is an extension of [Tria Prima by winchxyz](https://github.com/winchxyz/tria-prima), under the MIT license. It should be presented as an authored extension, never as an engine or asset library built entirely from scratch.

## Preserving visual quality while improving loading

The production build prepares exact terrain arrays and model geometry once. A visitor downloads and reconstructs those arrays rather than repeating every procedural operation. The High default, render scale of 1, water, shadows, shaders, and existing detail tiers remain available. Automatic quality reduction is disabled.

Startup measurements vary with GPU, browser, network and other work on the machine. Local checks measured about 29 seconds for the initial prepared-world build and approximately 35–83 seconds for the expanded campaign; the longest run shared the graphics hardware with trailer rendering. Earlier measurements were 67–126 seconds. These are engineering measurements, not a promised load time for every device.

## Validation

The release has automated checks for actual world interactions, restored-bridge walking, wrong-answer recovery, all eight combinations of two earlier decisions and two endings, browser-local saves, and post-ending exploration. Pure logic tests cover chapter gating and state persistence. See `QA-RESULTS.json` for the completed run and `PLAYTEST-KIT.md` for human review.

The gameplay trailer is staged in the actual game at High quality, with the game’s audio. It illustrates the experience; it is not evidence of an unassisted human play-through.

![Remembered bridge at the Drowned Scriptorium](../media/scriptorium-preview.jpg)

![The Beacon Heart](../media/beacon-preview.jpg)

Human usability testing has not been performed or claimed. Current scope is desktop keyboard and mouse in a modern WebGL 2 browser. There are no touch controls or cloud saves.
