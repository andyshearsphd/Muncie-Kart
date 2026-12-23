# Muncie Kart

A Muncie-flavored kart racer in the style of Mario Kart 64, starring the Muncie Kombat cast. Work in progress.

All art, tracks and items are original. The look and feel are the homage.

## What is in this build

The version number is on the title screen.

**Modes**

- **Grand Prix:** four cups of four races. Points 10, 8, 6, 5, 4, 3, 2, 1, then a podium.
- **Single Race:** any track against seven CPU karts, two of them your rivals.
- **Time Trial:** three Soapbox Boosts, no item boxes, and a ghost of your best run.
- **Pothole Patrol:** fill eight potholes and still win. Filled ones stay filled.
- **Boss Race:** Big Bubba, The Mall Cop, Sammy Slumlord and Devil Dan, one on one.
- **Crosstown Knockout:** one lap each of four tracks. The last two are out at every gate.

Three speeds (Sunday Drive, Crosstown, Rock Crusher), and every track can be mirrored. Best times, ghosts, cups, bosses and filled potholes are kept in the browser on that device.

**Tracks**

| Cup | Tracks |
| --- | --- |
| 1, learn the town | McCulloch Park, County Fair, McGalliard Strip, University Campus |
| 2, out of town | Prairie Creek, Cardinal Greenway, Cornbread Road, The Mall |
| 3, working town | Shedtown, Rail Yards, White River, Gear Works |
| 4, legends | Flying Field, Land of Giants, Minnetrista Blvd, Downtown After Dark |
| Bonus (not in a cup) | Fieldhouse, Drag Strip Night, Snow Day |

All of them are invented layouts, not maps of the real places. Storefront names are made up.

**Racers:** sixteen, in three weight classes, plus three bosses who only drive in Boss Race.

## Where things are

| To change | Look in |
| --- | --- |
| A track | `js/tracks/` (one file per cup). Mostly lists: points, hills, surfaces, shortcuts, things that move, roadside props |
| Roadside props | `js/props.js`, `js/town.js` |
| Traffic, trains, animals | `js/models.js` |
| Racers, rivals, bosses | `js/roster.js` |
| Cups, points, speeds, mode names | `js/cups.js` |
| Songs | `js/songs.js` |
| The town map | `js/map.js`. Set `MAP_IMAGE` to a picture to replace the drawing, and `SPOTS` to move the pins |
| Speed, steering, grip, jumps | the kart-engine repo, `src/physics.js` and `src/surfaces.js` |

Check a track before pushing: `node ../kart-engine/tools/test-track.mjs js/tracks/cup1.js`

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
- **Chains:** start a new boost before the last one fades and it lasts longer.
- **Slipstream:** tuck in close behind a kart for about a second, then sling past.

## Track Builder

Open `track-builder.html` (or BUILD in the track menu). It reads KMZ and KML files from Google Earth, and GeoJSON from QGIS or ArcGIS Pro. The page lists the pin names that add hills, jumps, dirt, signs and landmarks. Draw a second path named `shortcut` with both ends on the road and it becomes a way through. DRIVE IT puts the track in the game on that device. SAVE TRACK FILE makes a file you can open on your phone, or hand over to be added to the game for everyone.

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
