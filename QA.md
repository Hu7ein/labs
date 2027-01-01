# Release candidate QA — 2027-01-01

- Automated model tests: 6/6 passed (`npm test`).
- Chrome responsive harness: catalogue plus five experiments at 360, 390, 768 and 1280 CSS-pixel iframe widths (24 cases). All rendered their expected heading; zero horizontal document overflow after fixing the tablet navigation. All tested native buttons, links and inputs had text or labels via the DOM check. This check is not a full accessibility audit.
- Mobile traffic lab: pause/resume worked by click and keyboard Space. Accessibility tree exposed named sliders, controls, canvases and navigation.
- Local preview navigation load events: approximately 0.20–1.40 seconds across the final matrix; not production Core Web Vitals or throttled mobile network measurements.
- Reviewed model accuracy against linked educational sources; each experiment includes its simplifying assumptions.
- Remaining before declaring full accessibility/performance compliance: real iOS/Android and assistive-technology testing, comprehensive WCAG contrast and interaction audit, production Lighthouse/Core Web Vitals, cross-browser QA.
- No backend, account, telemetry or external runtime assets.
