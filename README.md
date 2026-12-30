# ECG Analyzer V3.1 — waveform research
By Spiros Konstas, RN © 2026

## Installation / update
Keep V3.0 installed as a separate baseline. In an existing clone of the ECG Analyzer GitHub Pages test repository, replace ONLY index.html, service-worker.js and README.md. Retain pwa.js, manifest.json and all four existing icon PNGs. The tests/ directory is optional developer material; do not upload it if you only want the app.
Open the HTTPS Pages URL online, finish any current report, close all old app windows and reopen. Confirm V3.1 in the heading and use Check offline files. After initial cache installation, test in airplane mode, on every target device. No ECG file, extracted signal or report is sent to a server. Browser cache eviction can require reinstalling/reconnecting for static files. Do not commit patient material to GitHub.

## What's new
- Uses the existing local photo/grid/trace extraction, crop and calibration workflow. This is not an entirely rewritten image-digitization algorithm.
- A new polarity-independent detector runs directly on the image-derived numeric samples. It uses robust prominence and slope, a short refractory window, and conditional secondary-deflection suppression, rather than the V2.10 detector. All anchors are editable. The original signal is retained for waveform measurement.
- Candidate QRS onset/end, P onset/peak/end, T onset/peak/end, baseline, RR, PR, P/QRS/T duration, amplitude, ST at J and J+60, ST slope, QT and QTc are recorded where the heuristic detects sufficient separation and calibration. Residual deflections are marked A? independently of PR pairing, but are not confirmed P/F waves. No inferred hidden atrial waves.
- Candidate labels are shown on the reconstructed and original tracings. Export CSV produces raw image-derived values and marker indices; Export measurements CSV produces beat-by-beat candidates, manual calipers and clinician observations separately.
- The old diagnostic engine is no longer called by the active analysis/report path. Rapid complexes with unresolved or broad QRS morphology get a review warning mentioning that VT cannot be excluded; this is NOT a VT diagnosis. AF/flutter/AV-block/STEMI classification is intentionally not enabled. V3.1 is a waveform research build only. No clinical use.

## Test record (2026-12-29)
Signal-level synthetic tests (250 samples/s; expected vs detected, matched within 65 ms):
- Narrow upright: 12 / 12
- Narrow inverted: 12 / 12
- Broad rapid inverted: 26 / 26
- Broad upright: 24 / 24
- Irregular, variable amplitude, drift and noise: 12 / 12
- Slow: 7 / 7
- Flat trace and unsupported sampling: 0 candidates (abstention)

Image-to-report integration, using generated raster ECG grids and real Canvas pixel operations in a Node harness with simulated DOM:
- Narrow: 12 / 12, 75 bpm, 12 candidate QRS widths
- Rapid broad: 26 / 26, 171 bpm, 1 candidate QRS width; aggregate width withheld; VT-not-excluded review warning displayed
- JavaScript syntax checks passed for HTML script and service worker.
- A replay of the red trace in the previous failure report, digitized from its rendered image, yielded 18 anchors at assumed 125 and 130 screenshot pixels/second. This does NOT test the original source image or establish calibrated rate or clinical diagnosis. No patient material is included in this ZIP.
- Full browser/device installation, PWA update, print and CSV download have not been tested: the local Chromium executable was unavailable. Syntax and simulated DOM/Canvas integration are not substitutes for browser QA.

## Limitations
Synthetic results measure beat matching only, not diagnostic sensitivity/specificity or landmark accuracy. The candidate detector may miss weak, very rapid, atypical or fused beats and misidentify prominent P/T waves, pacing spikes, grid lines or artifacts. The previous image extraction can still distort the waveform. Boundaries are heuristic and are often unresolved in rapid broad complexes; missing measurements must not be interpreted as normal. The proposed baseline may be incorrect. This build has no validated independent F-wave/atrial arrhythmia classifier, no validated diagnostic analysis, no combined 12-lead analysis.

Next: test with independently annotated ECG datasets (MIT-BIH Arrhythmia Database for beat markers, QT Database for waveform boundaries), plus scanned/photographed ECGs with known source waveforms. Measure timing, amplitude and landmark errors and track false positives and false negatives on held-out data. Do not use this experimental tool for patient management, monitoring, or diagnosis. Clinical ECG review is essential.

## Developer tests
From the unpacked ZIP, run node tests/beat-tests.cjs (Node.js only) to repeat the synthetic signal-level checks. The tests read the embedded engine directly from index.html; they do not require network access.
