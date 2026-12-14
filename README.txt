Nexa — web version (static site, no build step)
================================================

HOW TO OPEN
- Double-click index.html (works from a local folder in Chrome/Edge/Safari).
- Or host the whole folder on any static host (Netlify drop, Vercel, GitHub Pages,
  cPanel, or `python3 -m http.server`) and open the folder URL.

DEMO PASSCODE: 1234
(The passcode can be changed in Security. Biometric login uses WebAuthn when the
browser and device support it; otherwise the passcode screen is used.)

WHAT IS IN THE FOLDER
- index.html ........ the app shell (lock screen + app)
- assets/app.css .... styles (brand tokens, RTL/LTR)
- assets/app.js ..... all logic, screens, Arabic/English copy
- assets/fonts/ ..... IBM Plex Sans Arabic + Inter + Plus Jakarta Sans (local, no CDN)
- assets/img/ ....... Nexa mark and logo lockup
- assets/apk/nexa-1.8.apk ... the Android build, offered by the "Want the app?" prompt

DATA
Everything is stored in the browser (localStorage, key "nexa.web.v1").
No server, no account, no network calls. Clearing site data resets the demo.

THE APP PROMPT
The "Want the app?" banner appears after you unlock. Its button downloads
assets/apk/nexa-1.8.apk directly — there is no Play Store step. On the phone:
open the downloaded file, tap Install, and allow installs from this source
if Android asks.

IMPORTANT
This is a design prototype with demo data. It is not a licensed bank, it has
no deposit insurance, and it holds no real money.
