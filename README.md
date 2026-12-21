# Shape & Tone

A small web app that helps you draw a portrait from a photo, using simple shapes and tones.
It is made for Safari on iPhone, works offline, and nothing leaves your phone.

## The steps

| # | Step | What you see |
|---|------|--------------|
| 0 | **Photo** | Pick or take a photo, fit the head in the frame, rub the background out to white. |
| 1 | **Silhouette** | The head as straight lines, with dots where the lines meet. 10 to 40 points. |
| 2 | **Light and dark** | Only two tones. |
| 3 | **Three tones** | A darkest tone is added. |
| 4 | **More tones** | 4 to 8 tones with finer edges. |
| 5 | **Blend the edges** | The same tones with soft edges. A few strong edges can stay sharp. |
| 6 | **Add detail** | One slider from the blended tones to the real photo. |
| 7 | **Black and white photo** | The real photo, to compare at the end. |

Every step has a short tip card. Helpers on every step: pinch to zoom and pan, double-tap to reset,
lock, squint, flip upside down, mirror, grid, hold-to-compare with the photo, keep the screen on,
and save or share each step to Photos. The app remembers your last project.

## Put it on your iPhone (free)

1. In this repository open **Settings > Pages**. Under *Build and deployment* choose
   **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
   (The repository must be public for free GitHub Pages.)
2. After a minute or two the app is at **https://bring007.github.io/shape-tone/**. Open it in Safari.
3. Tap **Share > Add to Home Screen**. Open it from the new icon: it runs full screen and works offline.

## Files

| File | What it is |
|------|------------|
| `index.html` | The whole app: HTML, CSS and JavaScript in one file. No libraries, no build step, no server. |
| `sw.js` | Service worker. It saves the app on the phone for offline use. |
| `manifest.json`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Home Screen name and icons. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are. |

## Updating

Change the files, then bump `CACHE` in `sw.js` (for example `shape-tone-v2` to `shape-tone-v3`) so phones
fetch the new version. If a phone still shows the old one, close the app completely and open it again while online.

## Notes

- Built for Safari on iOS 16: plain JavaScript and Canvas, nothing newer.
- Tested in Chromium emulating an iPhone X. It has not been tested on a real iPhone yet.
- The silhouette works best after you erase the background in step 0.
