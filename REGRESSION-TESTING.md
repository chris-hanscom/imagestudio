# Image Studio regression testing

Extract this add-on into the root of the existing Image Studio repository (beside README.md and docs/). Keep all existing tests/*.test.cjs. No production files are replaced. Tested against v3.6.17.

## Automated checks
Install Node.js LTS if not already installed. On Windows double-click Run-Regression-Tests.bat. On any OS run `node tests/run-regression.cjs` from the repository root. No npm dependencies or server required. The runner discovers all existing .test.cjs files and checks JavaScript syntax, writes tests/regression-report.html, and exits nonzero on failure. The Windows launcher opens the report. A CI workflow is optional and included under .github/workflows; it runs on pushes and pull requests and uploads the report.

## Browser checks
Open tests/release-checklist.html in your browser. Record the browser/version and pass/fail results; download a JSON record. Test folder operations on disposable copies. The checklist is manual, not browser automation.

## Photo regression
Open tests/photo-lab.html directly in the browser. Select the same photographs for each release. Review original, Color & Tone Only and full native correction side-by-side; download metrics JSON and retain approved reference outputs/screenshots separately. The lab uses the actual native engine, scales images to at most 1600px on the longest side, and does not execute AI or simulate editor layers. Keep original photographs and reference metrics private unless you have permission to distribute them. Metrics are diagnostic, not an objective professional-quality score. Compare shadow/highlight clipping, percentiles and visual appearance; do not reward contrast alone. For a complete AI test use the editor on an opaque noisy or soft image under 1.5MP and verify the actual model status, including failure/fallback behavior. Test larger images as well.

## Release gate
Do not publish with failing automated checks, unresolved data-loss issues, or obvious visual regressions. Record any untested browser/model paths explicitly. The existing seven tests exercise native algorithms and selected workflow logic, not actual browser interactions or model inference.
