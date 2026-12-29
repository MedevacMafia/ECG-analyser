# ECG Analyzer v2.4 — GitHub Pages PWA
By Spiros Konstas, RN © 2026

This package adds installation support to ECG Analyzer v2.4. The v2.3 extraction, measurement and ST review features are retained. Version 2.4 adds provisional rhythm and AV-conduction differentials that recalculate when QRS markers or clinician observations are corrected. The supplied ECG/Medevac Mafia art is the launcher icon.

## Deploy
1. Create or use a dedicated GitHub repository, for example `ecg-analyzer`.
2. Extract this ZIP and upload the contents (not the ZIP or an extra enclosing folder) to the repository's root. Commit all files.
3. In Settings → Pages, choose Deploy from a branch, then the main branch and /(root). Save.
4. Open the HTTPS Pages URL GitHub provides. Do not open the GitHub source-code preview or a raw file link.
5. Wait for “Offline app files ready.” The Pages URL must be accessible to users. The code is publicly accessible on ordinary public GitHub Pages deployments; never upload patient images or data.

## Install and verify
- Android: open the Pages URL in Chrome, tap Install app (if available), or Chrome menu → Install app / Add to Home screen.
- iPhone/iPad: open the Pages URL in Safari → Share → Add to Home Screen → Open as Web App if offered → Add.
- Open the installed app from the new icon while online. Wait for the offline-ready status in that installed context.
- Before use, enable airplane mode, turn Wi-Fi off too, close and reopen the app, load a non-identifying test ECG image, exercise crop, manual measurements and report/CSV export, then restore connectivity.
- If the device clears site data or evicts the browser cache, reconnect, reload, and use Check offline files, then repeat the airplane-mode test.

## Privacy and updates
Only the static HTML, PWA script, manifest and icon assets are cached by the worker. Images, ECG measurements and exports are processed locally in the browser. No server upload or analytics is included; GitHub may receive regular requests for static files while online. Do not store or commit patient data to GitHub. Export required reports before leaving/reloading the app; current measurements are in memory.

For a new release, replace the app files and increment VERSION in service-worker.js. A waiting update will activate after old app tabs/windows are closed. Finish and export any active ECG first. Keep the HTTPS address stable. Do not delete the repository after installation: offline storage is not permanent and users may need to reinstall or repair it.

Experimental ECG measurement and clinician-review assistance only; not validated for operational clinical use. Test all features on your target devices; do not use as an alarm monitor or definitive diagnostic tool.
