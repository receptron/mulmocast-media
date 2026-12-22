# Sound Effects — Sources and Licenses

Where every file in this folder came from and under what license. For what the sounds are,
see [README.md](README.md).

## Policy

Only add sounds that we may redistribute (CC0 or equivalent). Keep the original license file
next to the sounds and add a row to the table below. Sounds that are free to *use* but not to
*redistribute* (Pixabay, 効果音ラボ, Sonniss GDC bundles, BBC Sound Effects, …) must not be added.

## Sources

All files were downloaded on 2026-10-08 and copied unmodified, except where noted.

| Folder | Pack | Author | Source | License |
|---|---|---|---|---|
| [`kenney/impact-sounds`](kenney/impact-sounds) | Impact Sounds 1.0 (130 files) | Kenney | <https://kenney.nl/assets/impact-sounds> | CC0 1.0 ([License.txt](kenney/impact-sounds/License.txt)) |
| [`kenney/interface-sounds`](kenney/interface-sounds) | Interface Sounds (100 files) | Kenney | <https://kenney.nl/assets/interface-sounds> | CC0 1.0 ([License.txt](kenney/interface-sounds/License.txt)) |
| [`kenney/ui-audio`](kenney/ui-audio) | UI Audio (52 files) | Kenney | <https://kenney.nl/assets/ui-audio> | CC0 1.0 ([License.txt](kenney/ui-audio/License.txt)) |
| [`kenney/digital-audio`](kenney/digital-audio) | Digital Audio (63 files) | Kenney | <https://kenney.nl/assets/digital-audio> | CC0 1.0 ([License.txt](kenney/digital-audio/License.txt)) |
| [`kenney/casino-audio`](kenney/casino-audio) | Casino Audio (55 files) | Kenney | <https://kenney.nl/assets/casino-audio> | CC0 1.0 ([License.txt](kenney/casino-audio/License.txt)) |
| [`kenney/rpg-audio`](kenney/rpg-audio) | RPG Audio (52 files) | Kenney | <https://kenney.nl/assets/rpg-audio> | CC0 1.0 ([License.txt](kenney/rpg-audio/License.txt)) |
| [`kenney/music-jingles`](kenney/music-jingles) | Music Jingles (86 files) | Kenney | <https://kenney.nl/assets/music-jingles> | CC0 1.0 ([License.txt](kenney/music-jingles/License.txt)) |
| [`opengameart/bart-ticking-clock`](opengameart/bart-ticking-clock) | ticking clock | bart | <https://opengameart.org/content/ticking-clock> | CC0 1.0 (per OpenGameArt page) |
| [`opengameart/antumdeluge-ticking-clock`](opengameart/antumdeluge-ticking-clock) | Ticking Clock | AntumDeluge | <https://opengameart.org/content/ticking-clock-0> | CC0 1.0 ([LICENSE.txt](opengameart/antumdeluge-ticking-clock/LICENSE.txt)) |
| [`opengameart/cemkalyoncu-tick-and-tock`](opengameart/cemkalyoncu-tick-and-tock) | tick and tock | cemkalyoncu | <https://opengameart.org/content/tick-and-tock> | CC0 1.0 (per OpenGameArt page) |
| [`opengameart/junkala-512-retro-sfx`](opengameart/junkala-512-retro-sfx) | The Essential Retro Video Game Sound Effects Collection [512 sounds] | Juhani Junkala (posted by SubspaceAudio) | <https://opengameart.org/content/512-sound-effects-8-bit-style> | CC0 1.0 ([INFO.txt](opengameart/junkala-512-retro-sfx/INFO.txt)) |
| [`opengameart/ezduzziteh-boings`](opengameart/ezduzziteh-boings) | Boings | EZduzziteh | <https://opengameart.org/node/183317> | CC0 1.0 (per OpenGameArt page) |
| [`opengameart/ezduzziteh-silly`](opengameart/ezduzziteh-silly) | Silly Sound Effects | EZduzziteh | <https://opengameart.org/node/183321> | CC0 1.0 (per OpenGameArt page) |
| [`stable-audio-3`](stable-audio-3) | Stable Audio 3 sound effects (23 files) | receptron, generated with Stability AI Stable Audio 3 Small SFX | [prompts.json](stable-audio-3/prompts.json) | CC0 1.0 ([License.txt](stable-audio-3/License.txt)) |

Notes:

- Kenney packs: the `.ogg` files from each zip's `Audio/` folder (subfolders flattened, file names
  unchanged) plus its `License.txt`. Credit "Kenney (www.kenney.nl)" is appreciated but not required.
  The Kenney logo is not covered by CC0.
- bart: `ticking_clock.wav` (8-tick loop) is the page's standalone download; `tick1.wav`–`tick4.wav`
  are from `ticks.zip`, renamed from `ticking clock - tick1.wav` etc. to avoid spaces in URLs.
  The author asks for (but CC0 does not require) attribution.
- Junkala 512: all 512 `.wav` files from the zip plus its `INFO.txt`, which
  states the CC0 release. Folder names were lower-cased and spaces replaced with `-`
  (`General Sounds/Positive Sounds` → `general-sounds/positive-sounds`); file names are unchanged
  except `sfx_wpn_laser 10.wav` → `sfx_wpn_laser10b.wav` (a different sound from `sfx_wpn_laser10.wav`).
- EZduzziteh: OpenGameArt's de-duplication suffix was dropped
  (`bing_01_0.mp3` → `bing_01.mp3`, `blung_0.mp3` → `blung.mp3`).
- OpenGameArt pages for bart, cemkalyoncu and EZduzziteh list CC0 but ship no license file.
- stable-audio-3: generated on 2026-10-18, 2026-10-22 and 2026-12-21 (not downloaded) with `stabilityai/stable-audio-3-small-sfx`
  through github.com/Stability-AI/stable-audio-3 (commit 77e0398) on CPU, 8 steps; model, prompt,
  duration and seed per file are in `prompts.json`, so each file can be generated again. receptron
  owns the outputs under the Stability AI Community License and releases them as CC0 1.0. That
  licence also asks its licensee not to use outputs to build or improve a foundational generative
  AI model; the CC0 waiver says nothing about that term.
