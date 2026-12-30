# green-hell

Green Hell, a 3D racing game that runs in the browser: the version for the phone's Home Screen, which plays without internet.

- `index.html` is the whole game, fonts included.
- `sw.js` saves it on the phone the first time it is opened, and fetches new versions in the background.
- `manifest.webmanifest`, the icons and the `start-` pictures are what the Home Screen shows.

Vercel puts every change to `main` online, and phones that have the game installed pick it up by themselves: the new version is downloaded the next time the game is opened with internet. It starts with a tap on "New version ready" on the first screen, or the time after that.

The fonts are Saira and Saira Condensed, under the SIL Open Font License (`fonts-license.txt`).
