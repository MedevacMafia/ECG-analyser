# ECG Analyzer V3.3 — multi-square calibration
By Spiros Konstas, RN © 2026

## Update
Retain V3.2 separately. Replace only index.html, service-worker.js and README.md in the existing GitHub Pages test repository. Keep pwa.js, manifest.json and all existing icon files. The tests/ directory is optional developer material; do not upload it for normal operation.
Open the app online, finish/export current work, close all old app windows, reopen and confirm V3.3. Use Check offline files, then verify operation in airplane mode on each device. No patient data is uploaded by the app. Static files may require a connection after browser cache eviction.

## V3.3 horizontal calibration

1. Load an ECG image, select the lead, and confirm the single continuous lead.
2. Press Calibrate grid. Select the number of complete large 5-mm squares between the intended two lines (1–10, default 5). Count the gaps between lines, not the lines themselves.
3. Tap the first bold vertical line, then the bold vertical line exactly that many large squares away. The first line is highlighted. Zoom buttons remain available. Changing the count restarts the two-tap measurement. Cancel calibration retains the previous scale.
4. Confirm the displayed physical span, pixel span and px/mm, and confirm the actual paper speed from the source. Press Analyze strip. The longer span reduces endpoint error but does not establish the source grid scale or paper speed.
5. If the paper has no identifiable 5-mm grid, use the known full strip duration instead. Recalibration clears current measurements and review as in V3.2; export them first. New source or crop resets calibration.

The horizontal scale is distance in original image pixels divided by (5 mm × number of complete large squares). It is not inferred from rhythm or rate. Selecting more squares does not add clinical information or improve native image resolution.

V3.3 tests: 12 square-count/speed combinations, reversed taps, invalid spans and inputs, and endpoint error sensitivity passed. The actual two-tap callback was exercised in a simulated DOM with real Canvas operations, including changing count midway and cancellation; a test span of 50 px across five large squares at a hypothetical 25 mm/s retained all 18 candidate deflections on the supplied image. 93/93 previous signal-level beats and 8 spatial regression cases passed. True mobile browser interaction is not verified.

Run node tests/calibration-tests.cjs in addition to the existing tests.

## Retained V3.2 changes
1. Introduced a spatial repetition detector on the reconstructed numeric image trace. It looks for correlated repeating shapes with consistent observed extrema. It does not invent missing deflections or infer rhythm from repetition. Spatial candidates are labeled D? in the reconstructed view and must be checked for QRS identity.
2. Unresolved low-resolution grid hierarchy is no longer silently assigned 1 mm. For small images with an uncertain repeating 7–16 pixel grid, automatic timing is withheld. Use Calibrate grid and measure across the selected number of confirmed bold 5-mm squares, or select the known full-strip duration. Manual horizontal calibration now permits 1.5 px/mm or greater. Confirm paper speed and gain independently. Do not guess the actual scale.
3. Candidate markers can be presented even without calibrated time. Low sampling and spatial-mode anchors withhold automated waveform boundary/voltage measures. Review markers manually; blank cells are not normal results.
4. The beat table has a dedicated horizontal scroll area with no wrapping of numbers and headers, and includes source x position.
5. Existing image reconstruction and the high-resolution elapsed-time detector remain. No old AF/VT/AV/ST diagnostic classification is restored. Rapid broad/unresolved complexes have a safety review message, not a diagnosis.

## Actual-image regression (2026-12-29)
The supplied 278 x 54 pixel image was passed through both versions' original local Canvas processing and analysis functions in a simulated DOM using real Canvas pixel operations.
- V3.1: 5 detected markers. The reported repeating grid period was 9.98 pixels and automatically treated as 1 mm, creating a falsely confident timing scale. The reconstructed line actually retained the repetitive waveform (98% path coverage, not diagnostic accuracy).
- V3.2: 18 recurring deflections on the actual same image at observed spacing around 14.73 pixels. Auto timing withheld pending grid verification. No cycles added by interpolation.
- With a hypothetical manually entered 2 px/mm and 25 mm/s (50 px/s), 18 candidates retained, candidate rate about 204 bpm. This demonstrates conditional rate calculation; it does NOT verify the paper speed/grid or diagnose the tracing.
- PR, QRS duration, ST and QT are intentionally withheld at this resolution because the wave boundaries are unresolved.

## Additional tests
- Six existing synthetic signal-level beat regressions: 93/93 expected matched complexes (narrow upright 12, inverted 12, rapid wide 26, wide upright 24, irregular variable 12, slow 7). Flat signal and unsupported sample rate yielded no candidates.
- Eight new sampling/polarity cases for spatial detector: 14/14 repeating deflections in each at 9, 14, 19, 28 pixels per cycle and both polarities; flat trace rejected.
- Existing synthetic raster image-to-report checks: narrow 12/12, rapid wide 26/26.
- HTML script and service worker syntax checked. Mobile table CSS fixed but not visually tested on an actual mobile browser. Full PWA install/cache, printing, exports and target-device compatibility remain pending. These are developer tests, not clinical validation.
- Run node tests/beat-tests.cjs and node tests/spatial-tests.cjs locally after extracting the ZIP. No runtime dependencies. The supplied real ECG is not included.

## Important limitations
A spatial deflection may be a QRS, a T/P wave, flutter wave, artifact or grid feature. Regularity is not diagnostic. Highly irregular and ambiguous traces still require manual review, and the original image digitizer can distort or lose steep deflections. A higher-resolution original is needed for precise waveform delineation. No validated rhythm/ischemia diagnosis, no automatic confirmation of VT, no validated F-wave/AV block diagnosis, no combined 12-lead analysis. This tool is experimental, not for patient decisions or monitoring. Clinical assessment and an appropriate diagnostic ECG are required. If suspected VT concerns an active patient, obtain immediate clinical assessment regardless of software results.
