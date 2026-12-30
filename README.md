# ECG Analyzer v2.11 — GitHub Pages PWA
By Spiros Konstas, RN © 2026

This package provides the installable ECG Analyzer v2.11. It retains the offline ECG extraction, manual calipers and provisional rhythm / AV-conduction review. It explicitly checks P–QRS association, PR, QRS duration and ST deviation at the J-point. ST review is based on actual landmark candidates or clinician observations, not a post-R-peak morphology shortcut. Uncertain landmarks require manual verification. A separate low-resolution morphology prompt can indicate possible elevation or depression only when repeatable tentative QRS-end transitions and a delayed displaced ST/T pattern support review. It never supplies a numerical J-point measurement. ST and AV block findings appear before detailed verifications. Irregular rhythm review now distinguishes overall R–R variability from isolated early/pause pairs or stereotyped repeating groups, examines discrete P–QRS and organized atrial-wave evidence, and retains AF as a provisional possibility when the evidence supports it. A short–long pair alone never vetoes AF; an uncertain atrial finding is not proof that P waves are absent. Supported flutter and AV-block hypotheses remain visible. Stable repeating deflections with markedly different candidate widths or amplitudes trigger P/T morphology and AV-conduction verification instead of an unqualified automatic conduction-ratio hypothesis. The reconstructed waveform now displays the original extracted image trace rather than the filtered QRS-detection signal, with actual candidate P/F, QRS onset, J and ST markers where reliably identified. Rapid atrial activity is evaluated independently using observed same-polarity repeated deflections and masked waveform periodicity outside QRS, rather than the number of ventricular beats. F-wave candidates are provisional and absence does not exclude flutter. Valid QRS timing landmarks can be retained independently of unavailable ST amplitude measurements; discrete P-wave duration is reported only when reliable P-wave onset and end candidates are found. An independent raw-waveform safety check flags sustained rapid repeating broad deflections with uncertain QRS boundaries for urgent VT/wide-complex tachycardia review. An unresolved 1-mm/5-mm grid conflict with repeated-waveform evidence withholds the automatic numerical ventricular rate rather than silently skipping deflections; recalibrate from known bold 5-mm lines or a known duration. Conditional rate and W? marks are observed waveform candidates, not confirmed ventricular complexes or QRS duration. The supplied ECG/Medevac Mafia art is the launcher icon.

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
- Verify the app on each target device with a non-identifying test ECG image; exercise crop, measurements and report/CSV export before use.
- If the device clears site data or evicts the browser cache, reconnect, reload, and use Check offline files, then verify offline file readiness.

## Privacy and updates
Only the static HTML, PWA script, manifest and icon assets are cached by the worker. Images, ECG measurements and exports are processed locally in the browser. No server upload or analytics is included; GitHub may receive regular requests for static files while online. Do not store or commit patient data to GitHub. Export required reports before leaving/reloading the app; current measurements are in memory.

For a new release, replace the app files and increment VERSION in service-worker.js. A waiting update will activate after old app tabs/windows are closed. Finish and export any active ECG first. Keep the HTTPS address stable. Do not delete the repository after installation: offline storage is not permanent and users may need to reinstall or repair it.

Experimental ECG measurement and clinician-review assistance only; not validated for operational clinical use. Test all features on your target devices; do not use as an alarm monitor or definitive diagnostic tool.
