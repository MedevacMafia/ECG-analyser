# ECG Analyzer V5.0 — local research
By Spiros Konstas, RN © 2026

## Installation and offline use
Keep V3.4 as a separate rollback checkpoint. In the existing GitHub Pages test repository replace index.html, service-worker.js and README.md with the files in this ZIP. Retain the existing manifest.json, pwa.js and icon files. The tests/ folder is optional development material, not needed in the repository. Complete/export existing sessions, open the updated app online, close all old windows, reopen and confirm V5.0. Check offline files and verify in airplane mode. All signal/image processing is local; initial static asset installation or cache repair needs connectivity. No patient examples are in this ZIP.

## Workflow
Load a photo of a single continuous adult ECG lead, select its printed lead (or Unknown), check source paper speed and gain (25 mm/s and 10 mm/mV are initial defaults, not inferred), press Analyze adult single lead. This button constitutes the user's adult/single-lead confirmation. Age is now optional, never invented; if supplied, pediatric age still stops analysis. The compact summary and reconstructed waveform appear before the detailed per-complex table. Expand the image tools or manual review only when needed. Measurements are candidates and unresolved fields remain explicitly unresolved.

If the visible repeating grid cannot be classified, turquoise dashed lines mark the detected recurring spacing. Confirm whether adjacent marked lines correspond to 5 mm or 1 mm ONLY if these match the original grid; the selected physical spacing is applied and reanalysis starts. Otherwise expand image/calibration tools and use the multi-square method or known duration from the source. No automatic selection based on making the heart rate look plausible. Manual calibration and export are still available. Crop to a single lead if needed.

## New prototype components
The local workflow controller automates the existing reconstruction/delineation sequence and exposes only the main actions first. The independent native-cycle similarity calculation compares polarity-preserving, normalized observed samples around internal recurring anchors. The score is not a probability, a rhythm classification, or verification of QRS identity. No missing wave is invented. The existing V3.4 signal delineation is retained; this is NOT a new trained AI or clinically validated diagnostic engine. The automatic clinical rhythm/ischemia classifier remains disabled. For uncertain or concerning actual patient tracings, clinical assessment and an appropriate diagnostic ECG are required; do not rely on software output.

## Test results
- Original supplied 278 x 54 trace: 18 recurring deflection candidates; timing initially withheld; detected repeating spacing 9.981 px. Confirming 5 mm spacing and assuming source speed 25 mm/s gave 18 candidates, approximately 204 deflections/min and a VT-not-excluded review prompt. All other waveform boundaries remained unresolved at that resolution.
- Original supplied 157 x 105 trace: automatic grid 3.3935 px/mm, assuming 25 mm/s; three candidate markers and 96 bpm, tentative median QRS 0.094 s, positive ST displacement candidate review. Prior manual scale gave 101 bpm. This difference shows why source calibration must still be verified. No VT diagnosis or ischemia diagnosis.
- Actual-image quick workflow and original manual two-tap callback executed in a simulated DOM with real Canvas pixel processing. Not tested on real mobile hardware or a live PWA.
- Prior synthetic regression: 93/93 matched beat candidates; eight spatial cases, 12 calibration combinations, 11 review assertions, 9 new assist assertions, synthetic raster 12/12 and 26/26. These are development tests, not diagnostic accuracy or clinical validation. Run node tests/*.cjs individually after extracting; no runtime dependencies.
- No actual patient images or numeric traces included in ZIP.

## Next engine checkpoint
Investigate independent multiscale ECG delineation and licensed trained waveform model suitable for local browser inference. A benchmark should separately measure image digitization error, event detection and landmark errors (P/QRS/T and ST). Do not use testing data for training or select thresholds from the supplied strips alone.
References for future development (not implemented or tested here):
- Martínez et al. A wavelet-based ECG delineator: evaluation on standard databases. IEEE TBME 2004, DOI 10.1109/TBME.2003.821031. https://pubmed.ncbi.nlm.nih.gov/15072211/
- Laguna et al. QT Database, PhysioNet, DOI 10.13026/C24K53. https://physionet.org/content/qtdb/1.0.0/ . Selected annotated beats; does not validate all arrhythmias or image-based analysis.
