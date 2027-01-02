# green-hell

Green Hell, a 3D racing game that runs in the browser: the version for the phone's Home Screen, which plays without internet.

Play it or install it: https://ianyupark-rgb.github.io/green-hell/

- `index.html` is the whole game, fonts included.
- `sw.js` saves it on the phone the first time it is opened, and fetches new versions in the background.
- `manifest.webmanifest`, the icons and the `start-` pictures are what the Home Screen shows.

GitHub Pages serves the branch `gh-pages`, which is always the same as `main`. Phones that have the game installed pick up a change by themselves: the new version is downloaded the next time the game is opened with internet. It starts with a tap on "New version ready" on the first screen, or the time after that.

The fonts are Saira and Saira Condensed, under the SIL Open Font License (`fonts-license.txt`).

The Nordschleife follows the real one. The line of the road was measured from [JRT-Trackmaps](https://github.com/drjackyl/JRT-Trackmaps) (public domain). Its heights: © GeoBasis-DE / LVermGeoRP (2025), [dl-de/by-2-0](https://www.govdata.de/dl-de/by-2-0), www.lvermgeo.rlp.de, smoothed.
