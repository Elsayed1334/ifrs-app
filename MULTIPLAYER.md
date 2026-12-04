# Multiplayer (v1.50)

Backend: Firebase project `itqan-ifrs` (Spark plan), Firestore in me-central2. No SDK: the app calls the Firebase REST APIs (`mp.js`).

## Sign-in
Anonymous Firebase sign-in (enabled in Authentication > Sign-in method). The app creates it silently the first time a multiplayer feature is used and keeps the refresh token in localStorage. A user who is signed in with an email account uses that identity instead. The display name (max 20 characters) is stored only in `profiles`.

## Collections
- `profiles/{uid}`: `name`, `pts`, `upd`. Any signed-in user can read; only the owner can write.
- `daily/{day}`: `q` (list of question ids), `ver`. The first player of a UTC day creates it, so everybody gets the same 10 questions. Cannot be changed afterwards.
- `daily/{day}/entries/{uid}`: `name`, `s` (score), `n`, `t` (seconds), `ts`. Create once per user per day, no updates.
- `duels/{code}`: `a`, `b` (`{uid,name,s,t}`), `q`, `ver`, `ts`. Looked up by a 6-character code (get only, no listing). `s = -1` means not finished. Each side can post its final score once; `b` can only be claimed by someone other than `a`.
- `users/{uid}`: private progress sync, unchanged (verified email only).

## Rules
The published rules are in `firestore.rules` (same text as in the console). Everything outside these paths is denied.

## Limits (honest)
Scores are reported by the app, so a determined user could send a fake score within the allowed range (0 to the number of questions). The rules stop overwriting other people's data, re-submitting, and out-of-range values, but they cannot prove the answers were really played. Fine for a friendly competition, not for prizes.

## Offline
Everything else works offline. Multiplayer screens show an offline notice. A finished ranked-daily or duel score that cannot be sent is kept on the device and sent the next time the Compete screen opens. The last leaderboard is cached for offline viewing.
