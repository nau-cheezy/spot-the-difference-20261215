# Miso Saw It Change

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/nau-cheezy/spot-the-difference-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/nau-cheezy/spot-the-difference-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference game in three code-drawn scenes — a bakery at
sunrise, a harbor at dusk, a greenhouse garden after dark — with one
cat, Miso, present in every picture and quietly involved in several
of the changes. Twenty-four differences in all: 7, then 8, then 9,
against clocks of 100, 95 and 90 seconds.

## Play it

Open `game/index.html` in any browser, or serve this folder with a
static file server. The whole game is that one file: inline CSS and
JavaScript, scenes drawn as SVG in code, no images, no network
requests, fully offline, happy running from `file://`. On a narrow
screen (390px and below) the two pictures stack so each stays large
enough to compare fairly.

## How it plays

- **Tap a difference in either picture.** A green ring with a tick
  marks it on both, and the change is named in the log underneath —
  "The awning turned mint", "Miso lost her sailor hat".
- **Three wrong taps end the scene**, and so does an empty clock.
  Tapping a change you already found is free.
- **Combo:** consecutive finds without a miss pay 100, 120, 140…
  A miss or a hint resets the chain. Leftover seconds pay 2 points
  each when a scene is solved.
- **Hints:** two per scene, 40 points each. A hint rings one hiding
  place for a few seconds and names the neighbourhood in words.
- **Lose, then learn:** the end card offers "Show me the rest",
  which rings every change that got away before you retry.
- **Keyboard:** Tab to a picture, arrow keys move the ring (Shift
  for fine steps), Enter marks. `H` hint, `P` pause, `R` restart.
  Small synthesized sounds mark finds, misses and endings; the
  Sound button silences them.

Every difference is declared once in the source with its own centre,
radius, label and hint text, so click targets, markers and hints
always agree with the artwork — and every change is a missing
object, a shape swap or a bold colour change, visible at normal
size, never a single pixel.

## The three scenes

| Scene | Changes | Clock | A few of the hiding places |
| --- | ---: | ---: | --- |
| Morning at the Bakery | 7 | 100s | sun rays, tree apples, chimney smoke, sign icon, awning stripes |
| Harbor at Dusk | 8 | 95s | crescent moon, lighthouse beam, dark window, teal sail, rowboat |
| The Greenhouse Garden | 9 | 90s | dead string-light bulb, butterfly, fireflies, picked flower, frog |

Finishing all three grades the run S/A/B/C from score, with accuracy
and hints used on the final card.

## Deterministic demo states

A `state` parameter freezes a named moment — clock held until your
first tap — for screenshots and testing:

- `game/index.html?state=play&level=1&found=3` — bakery, 3 of 7 found.
- `game/index.html?state=play&level=2&found=4` — harbor, 4 of 8 found.
- `game/index.html?state=hint&level=3&found=4` — garden, hint ring showing.
- `game/index.html?state=win&level=3` — all 24 found, final card.
- `game/index.html?state=lose&level=2&found=3` — three misses, retry card.

The four screenshots in `screenshots/` are 1280×810 captures of the
first four states; the first by name is the cover.

## Repository layout

- `game/index.html` — the complete game, self-contained.
- `screenshots/` — the captures described above.
- `main.ts` — the entry packager, Node 22 standard library only.
- `vendor/makefun-game.ts` — vendored dossier builder, unchanged.
- `DESIGN.md` — design notes behind the balance numbers.
- `LICENSE` — MIT.

## Packaging the entry

The packager copies `game/` and `screenshots/` into an output folder
and writes `dossier.json` there for the judges:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Two runs over the same commit produce byte-identical output. That
check, a full simulated play-through (find, miss, hint, pause,
keyboard mark, scene win, three-miss loss) on `file://` with an
empty console, and layout passes at 1280px and 390px are how this
entry was verified before submission. Nothing leaves the page, and
the game remembers nothing between visits.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
