# Ads (AdMob) setup

The Android app (v1.51+) contains the Google Mobile Ads SDK and the Google UMP consent SDK. Ads are OFF by default.

## Control without rebuilding
The app downloads `ads-config.json` (served from GitHub Pages: https://elsayed1334.github.io/ifrs-app/ads-config.json) at start and caches it for offline use.

```json
{ "enabled": false, "testMode": false, "banner": "", "interstitial": "",
  "minIntervalSec": 180, "startAfterSessions": 2 }
```
- `enabled`: master switch. `false` means no ad SDK call is made.
- `banner` / `interstitial`: AdMob ad unit IDs, format `ca-app-pub-1234567890123456/1234567890`. Anything that does not match this format is ignored, so placeholders never load ads.
- `testMode`: `true` uses Google's official test units (shows "Test Ad"). Use it only to preview on your own phone, then set it back to `false`.
- `minIntervalSec`: minimum seconds between interstitials. `startAfterSessions`: no ads in the first N app launches.
Edit the file in the repo (or ask the builder) and push. Takes effect on the next app start.

## Where ads appear
- Banner: Home screen only. It is hidden on every other screen, so never during question solving.
- Interstitial: after a finished daily challenge, ranked daily, or duel, and when a mock exam is stopped or its timer ends. Capped by `minIntervalSec`. Never during a quiz.
- No bridge, no ads: the web version and offline use are unaffected. If an ad fails to load, the banner area stays hidden.

## One thing that needs a rebuild
The AdMob **App ID** (`ca-app-pub-...~...`) is read from the Android manifest, which cannot change at runtime. The APK ships with Google's sample App ID. When the real AdMob app exists, the builder replaces it in one line and publishes an update (a few minutes). Ad unit IDs and the switch never need a rebuild.

## Before going live
1. Create the app in AdMob (Android, package `com.itqan.ifrs`) and two ad units (banner, interstitial).
2. In AdMob > Privacy & messaging, set up the GDPR consent message (the app already calls the Google consent form; without a configured message it simply shows none).
3. Replace the App ID in the manifest, release, set the unit IDs and `enabled: true`.
4. Update the privacy policy if anything changes (it already mentions Google ads and the advertising ID).
