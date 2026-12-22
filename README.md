# Muncie Kart

A Muncie-flavored kart racer in the style of Mario Kart 64, starring the Muncie Kombat cast. Work in progress.

All art, tracks and items are original. The look and feel are the homage.

## What is in this build

The version number is on the title screen.

- Two tracks: McCulloch Park Soapbox Run (a real downhill, a jump, a banked turn and the ball diamond) and County Fair (dirt oval, midway, and a jump over the demolition derby pit). Both are invented layouts, not maps of the real places.
- Track Builder: draw a lap in Google Earth and drive it (see below)
- Eight racers from Muncie Kombat in three weight classes: Muncie Hippo, Painter Dude, Mad Turkey (medium), Millie, Rocky, Chucky (light), Fat Cat, Gertie (heavy)
- One player against seven CPU racers, three laps, results screen
- Not yet: cups, time trial, boss races, more tracks

## Controls

Phone, landscape:

- Left thumb: drag anywhere on the left half to steer
- GAS: bottom right
- DRIFT: hop into a slide while steering, hold it, release for a boost. Holding DRIFT also keeps the gas on, so slide your thumb from GAS to DRIFT. Steer into the slide to tighten it and away from it to widen it.
- BRAKE: small button above GAS, also reverses
- Item button: above DRIFT

Keyboard: arrows or WASD to drive, Space or Shift to drift, Esc to pause.

## Moves

- **Start boost:** press GAS while the 1 is showing and hold it. Closer to GO is better. Too early and you stall.
- **Drift levels:** hold a slide longer for a bigger boost. Sparks go blue, then orange, then purple.
- **Tricks:** tap DRIFT as you leave a jump for a boost when you land.

## Track Builder

Open `track-builder.html` (or BUILD A TRACK in the track menu). It reads KMZ and KML files from Google Earth, and GeoJSON from QGIS or ArcGIS Pro. The page lists the pin names that add hills, jumps, dirt, signs and landmarks. DRIVE IT puts the track in the game on that device. SAVE TRACK FILE makes a file you can open on your phone, or hand over to be added to the game for everyone.

`tracks-src/mcculloch-park.kml` is a working example to open in Google Earth.

## Running it

It is static files. Serve the folder with any web server (for example `python3 -m http.server`) and open `index.html`, or publish it with GitHub Pages from the main branch.

Useful in testing: `?auto=rocky&track=county-fair` starts a race immediately.

## How it is built

The racing code lives in the separate kart-engine repo. This repo holds a pinned copy in `engine/` (run `tools/sync-engine.sh` to refresh it from a kart-engine checkout). The game itself is `js/main.js` (screens, HUD), `js/roster.js` (racers), `js/tracks/` (track data), `js/props.js` (landmarks) and `js/builder.js` (Track Builder). Bump `js/version.js` on every push.

## Sound and haptics

Sound, music and haptics have toggles on the title and pause screens. On iPhone the silent switch mutes web audio, so flip it to ring. Haptics use the vibration API on Android. iPhone Safari has no vibration API, so a workaround is used that may or may not work on your phone.

## Items

Drive through the purple ? boxes to get an item. Press the item button (above DRIFT on a phone, E or Ctrl on a keyboard) to use it. Hold BRAKE while pressing to throw or drop it behind you.

Fruit Jar, Triple Jars, Eviction Notice, Pothole, Soapbox Boost, Triple Boost, Honk and Golden Hippo. Run over arrow pads for a boost, grab coins for a little extra top speed, and steer around oil slicks and cones. CPU racers use items too, but go easy on you.
