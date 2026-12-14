# Muncie Kart

A Muncie-flavored kart racer in the style of Mario Kart 64, starring the Muncie Kombat cast. Work in progress.

All art, tracks and items are original. The look and feel are the homage.

## What is in this build

- One track: McCulloch Park Soapbox Run (an original layout, not a map of the real park)
- Eight racers from Muncie Kombat in three weight classes: Muncie Hippo, Painter Dude, Mad Turkey (medium), Millie, Rocky, Chucky (light), Fat Cat, Gertie (heavy)
- One player against seven CPU racers, three laps, results screen
- Drift hop with a speed boost when you release, wall bounces, off-road slowdown, minimap
- Not yet: items, sound, more tracks, cups, time trial

## Controls

Phone, landscape:

- Left thumb: drag anywhere on the left half to steer
- GAS: bottom right
- DRIFT: hop into a slide while steering, hold it, release for a boost. Holding DRIFT also keeps the gas on, so slide your thumb from GAS to DRIFT. Steer into the slide to tighten it and away from it to widen it.
- BRAKE: small button above GAS, also reverses

Keyboard: arrows or WASD to drive, Space or Shift to drift, Esc to pause.

## Running it

It is static files. Serve the folder with any web server (for example `python3 -m http.server`) and open `index.html`, or publish it with GitHub Pages from the main branch.

Useful in testing: `?auto=rocky` starts a race immediately as that racer (ids are in `js/roster.js`).

## How it is built

The racing code lives in the separate kart-engine repo. This repo holds a pinned copy in `engine/` (run `tools/sync-engine.sh` to refresh it from a kart-engine checkout). The game itself is `js/main.js` (screens, HUD), `js/roster.js` (racers) and `js/tracks/` (track data).

## Sound and haptics

Sound, music and haptics have toggles on the title and pause screens. On iPhone the silent switch mutes web audio, so flip it to ring. Haptics use the vibration API on Android. iPhone Safari has no vibration API, so a workaround is used that may or may not work on your phone.

## Items

Drive through the purple ? boxes to get an item. Press the item button (above DRIFT on a phone, E or Ctrl on a keyboard) to use it. Hold BRAKE while pressing to throw or drop it behind you.

Fruit Jar, Triple Jars, Eviction Notice, Pothole, Soapbox Boost, Triple Boost, Honk and Golden Hippo. Run over arrow pads for a boost, grab coins for a little extra top speed, and steer around oil slicks and cones. CPU racers use items too, but go easy on you.
