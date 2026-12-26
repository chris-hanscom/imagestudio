# Image Studio regression testing

The full repository includes the regression suite. Run from the repository root (beside README.md and docs/). Keep all existing tests/*.test.cjs.

## Automated checks
Install Node.js LTS if not already installed. On Windows double-click Run-Regression-Tests.bat. On any OS run `node tests/run-regression.cjs` from the repository root. No npm dependencies or server required. The runner discovers all existing .test.cjs files and checks JavaScript syntax, writes tests/regression-report.html, and exits nonzero on failure. The Windows launcher opens the report. A CI workflow is optional and included under .github/workflows; it runs on pushes and pull requests and uploads the report.

## Browser checks
Open tests/release-checklist.html in your browser. Record the browser/version and pass/fail results; download a JSON record. Test folder operations on disposable copies. The checklist is manual, not browser automation.

## Photo regression
Open tests/photo-lab.html directly in the browser. Select the same photographs for each release. Review original, Color & Tone Only and full native correction side-by-side; download metrics JSON and retain approved reference outputs/screenshots separately. The lab uses the actual native engine, scales images to at most 1600px on the longest side, and does not execute AI or simulate editor layers. Keep original photographs and reference metrics private unless you have permission to distribute them. Metrics are diagnostic, not an objective professional-quality score. Compare shadow/highlight clipping, percentiles and visual appearance; do not reward contrast alone. For a complete AI test use the editor on an opaque noisy or soft image under 1.5MP and verify the actual model status, including failure/fallback behavior. Test larger images as well.

## Release gate
Do not publish with failing automated checks, unresolved data-loss issues, or obvious visual regressions. Record any untested browser/model paths explicitly. The automated tests exercise native algorithms, format routing, version consistency, desktop launch routing and selected workflow logic, not actual Windows shell interactions or model inference.

## Desktop integration checks (Windows)

- Extract to a path containing spaces. Install the local shortcut; double-click it without files. Drop a single JPEG, then multiple images, including a filename containing spaces and Unicode. Confirm the editor/gallery opens and original files remain unchanged. Try an unsupported extension and remove/reinstall the shortcut. Verify the temporary PowerShell process exits after transfer or timeout.
- Publish the hosted site, install in Chrome and Edge, then use Explorer **Open with** on a JPEG. Verify file permission, correct image, and preservation of edits in existing windows. Try multiple files and document actual OS behavior. Dragging onto the installed PWA icon is not guaranteed.
- Verify local launch and normal local HTML work without installing the PWA. Test optional extended formats separately.

Text-style regression checks cover the preset catalog, shared layer painter, multiline bounds, effect drawing, color edits, locking and control synchronization. The browser release checklist also covers visual review, Undo/Redo, project saves and exports.

Text interaction coverage now includes selected-handle hit priority, locked/hidden layers, proportional resize geometry (including rotation), title/subtitle baseline spacing, rounded pill geometry and blank-space placement/deselection. Manually exercise direct caret input and the floating toolbar using the browser checklist.

Rich-text checks cover range isolation and normalization, insertion/deletion tracking, mixed-size rendering and caret geometry, connected pill contours, and selection-only flyout formatting. The manual browser checklist covers keyboard and mouse text selection, per-character editing, flyout focus/Undo and exported results.

Optical-spacing checks verify mixed-size line gaps, proportional shrinking even when the original base size is unchanged, compact contour bounds, merged near-equal widths, and image-relative initial type sizes. Compare mixed-size and three-line captions visually at fit zoom and 100%.

Smart Text regression checks verify light/dark contrast, busy-background backing, subject/element avoidance, image-derived contrast colors, preservation of mixed-size typography and text content, rotated bounds and single-step history. Rotation tests cover pixel-space angles, wraparound, Shift snapping and the center singularity. Manually check grip pointer capture, cancellation, mobile gestures and actual image composition in the browser.
