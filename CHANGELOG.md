## 3.7.7

- Add Smart Text, an optional local optimizer for editable text layers. Evaluate image contrast, detail, estimated subject coverage, other layer overlap, typography size and placement on a bounded image preview. Adjust text and background colors for readability, with a muted image-derived accent when appropriate.
- Preserve text content, typefaces, relative character formatting, rotation and editable layer identity. Apply the optimization as one undoable operation without modifying the photo.
- Add a dedicated rotation grip with free rotation, Shift snapping in 15° increments, and Escape cancellation during a drag.
- Remove the Subtitle field from the sidebar and selection properties. Existing subtitles remain editable on the canvas and compatible with saved projects.
- Add automated Smart Text and rotation checks and update the browser release checklist. No new runtime dependencies or model downloads.

## 3.7.6

- Rebuild mixed-size text layout around actual glyph bounds, with line and title/subtitle gaps that follow adjacent font sizes rather than the original base size.
- Refine connected Pill captions with tighter proportional padding, softer rounded shoulders, and merged nearly equal widths for a cleaner single contour.
- Tighten the text layer and direct-edit geometry; maintain independent caret targets for tightly spaced lines.
- Choose the initial text size from the image's shorter edge, independent of zoom, for portraits, thumbnails and full-resolution photos.
- Add regression coverage for mixed-size spacing, proportional shrinking, contour transitions and image-relative sizing. No new runtime dependencies.

## 3.7.5

- Format selected characters independently, including mixed font sizes, font styles and text colors in a single editable layer. Store compact relative formatting ranges that survive layer resizing, projects and Actions.
- Show the formatting flyout only for selected characters; keep whole-layer presets and effect colors in the sidebar. Add reset-selection formatting and local edit undo/redo.
- Connect multiline Pill backgrounds with a single rounded contour and support Ctrl+Enter as well as Shift+Enter for new lines.
- Add Editorial and Accent title presets and group the 17 style previews by purpose. Refine resize grips with visible hover feedback and matching cursors.
- Expand text regression coverage and update the browser checklist.

## 3.7.4

- Refine the Text tool with selection-first hit testing, handle priority, real move/resize cursors, proportional text resizing, and a drag threshold that avoids selection-only Undo entries.
- Edit titles and subtitles directly on the canvas with a native caret and selection; no detached entry box. Add a compact selection-aware formatting flyout.
- Tighten title/subtitle spacing using font metrics, and add a customizable Pill preset (15 total).
- Keep styles and editable layers on the native Canvas render/export path; add regression checks for text geometry, hit testing, and placement.

## 3.7.3

- Add a visual Text style gallery with 14 presets, including nine new thumbnail and reel treatments: Bold outline, Thumbnail pop, Drop shadow, Sticker, Caption bar, Highlight, Retro depth, Neon glow and Outline only.
- Apply presets directly to selected editable text layers, with customizable text and effect colors, expanded font choices, size, subtitle and opacity.
- Use native Canvas rendering for previews and final output, keep text styles in editable projects and Actions, and synchronize controls after Undo/Redo. No new external dependencies.

## 3.7.2

- Add optional Windows desktop shortcut for the downloaded repository, including Explorer drag-and-drop through a temporary token-protected loopback transfer.
- Retain hosted PWA installation and OS file handling. Document both workflows and their limitations.

## 3.7.1

- Optional desktop PWA installation with icons and supported image file associations.
- Route OS-launched images through the existing editor or gallery; request a new window and protect open edits.
- Keep normal browser and local HTML usage unchanged; no offline cache or new runtime dependency.

## 3.7.0

- Add experimental on-demand HEIC/HEIF, TIFF and camera RAW imports with shared editor, gallery and batch decoding.
- Preserve native format fast path and original source files.
- Store rendered source in editable projects for extended imports.

## 3.6.20

- Rework Album corners so the corner mounts sit flush into the image corners without the thin outer gap.
- Remove the Photo tape frame style.
- Redo the Vignette frame rendering with a smoother, more natural falloff and clearer thickness response.

## 3.6.19

- Fix Vignette frame thickness so it visibly changes the effect width instead of appearing static.
- Add two old-photo presentation frames: Album corners and Photo tape.
- Keep the new frame styles live and editable through the existing frame controls, previews, Actions and projects.

## 3.6.18

- Move live frame settings above the style gallery, with horizontal and vertical filmstrip options.
- Render film perforations without erasing photo pixels; preserve orientation in Actions and projects.
- Keep Actions grouped with editor commands and reserve space for the unsaved indicator beside the filename.

## 3.6.17

- Move Color & Tone Only explanatory text into a compact information control with hover help and click/tap disclosure. No correction algorithm changes.

## 3.6.16

- Broaden AI restoration eligibility for moderate noise and softness; increase bounded restoration blending and report skipped, accepted or unavailable AI. Keep native fallback and existing size/alpha guards. Real model inference remains unverified.

- Candidate-based automatic color and tone correction with output clipping and tonal checks, tone-dependent RGB residual correction, conservative skin-color heuristic and optional smoothed monotone tonal curves.
- Levels histogram displays the current photo and a faint pre-manual-Levels reference when manual Levels are active.
- Existing correction modes and shared Actions pipeline retained.

# Changelog

## 3.6.15

- Show the current corrected photo histogram, including automatic and manual Levels changes, rather than a cached input snapshot. Keep manual Levels independent.
- Improve faded-photo black-point recovery using robust shadow percentiles, a protected toe and gamma constrained by both shadow and midtone targets in both automatic modes.
- Sample histogram pixels without interpolation on large images; use exact pixels on smaller images.

## 3.6.14

- Simplify Auto Improve by hiding automatic tonal parameters from the interface. Keep the automatic correction engine, independent adjustment layer, result summary, strength slider and manual Levels unchanged. Color & Tone Only remains unchecked by default.

## 3.6.13

- Refine automatic color balance using regional, multi-tone neutral evidence and conservative chroma correction. Protect shadows, highlights and saturated colors; reserve soft tonal tails in full Auto Improve.
- Replace Color Correction Only with Color & Tone Only: conventional adaptive color, tonal range and midtone corrections, restrained saturation recovery and no detail processing or AI. Enforce this mode at the pixel pipeline and expose editable automatic tonal settings, separate from manual Levels. Use the same automatic-before-manual processing order in the editor and captured Actions.
- Expose automatic correction as an editable, fixed-position adjustment layer with visibility, strength and removal controls. Retain the plan and optional AI raster in editable projects; rerunning replaces rather than stacks the automatic layer.
- Prevent channel clipping from AI detail blending.
- Preserve automatic correction and manual photo settings through crop, resize, rotation and flips (except legacy masked projects). Transform the accepted AI raster with the same geometry. Retouch, perspective and other raster commits can still bake the adjustment; Undo restores its editable state.
- Align captured Action ordering with the editor and combine manual Levels with other manual adjustments into one step.

## 3.6.12

- Draw Resize Fit into previews on a shared scale, accurately representing relative output dimensions for landscape, portrait and square images.

## 3.6.11

- Apply frames immediately as editable layers; update the existing frame when style, color, thickness or opacity changes.
- Add aspect-aware resize presets and an aspect-ratio lock icon.
- Add temporary H-key panning and a toolbar hand toggle; Escape exits pan without cancelling a crop or closing the editor. Remove duplicate plus/minus zoom symbols.

## 3.6.10

- Fix floating Smart Crop controls after selecting another detected subject on the canvas or in the subject picker.
- Add a Close folder button at the far right of the library header; save catalog changes and return to the welcome screen.

## 3.6.9

- Keep Crop ready after Undo and Redo, remembering the last selected manual ratio or Smart mode during the session.
- Keep manual crop ready after applying or cancelling, and allow Smart to detect again.
- Remove duplicate sidebar Apply/Cancel buttons; use the floating toolbar and Enter/Escape shortcuts.
- Keep floating controls reachable when the selection is outside the viewport; allow comparison when no crop selection is active.

## 3.6.8

- Added a split Save to folder button with confirmed overwrite of original JPEG, PNG and WebP files in their original format.
- Refresh library file information after overwrite and guard against externally modified files.
- Added floating Apply crop / Cancel controls beside manual and Smart Crop selections, with viewport-aware placement.

## 3.6.7

- Added descriptive Download and Save to folder tooltips.
- Request read/write permission when reopening a folder and before editor folder export.
- Explain unavailable source folder access and fall back to Download when permission is denied.
- Show actual folder write-access status after scanning.

## 3.6.6

- Opening Crop automatically activates Select crop with Free crop selected. Smart Crop and fixed aspect ratios remain available.
- Clicking Crop again after applying or cancelling a crop reactivates free selection.

## 3.6.5

- Moved action naming into the builder header with inline pencil editing.
- Added explicit plus and chevron indicators to the operation picker and an empty workflow state.
- Separated the footer controls and kept Back on the left.

## 3.6.4

- Renamed Saved adjustments to Current Color Adjustments and automatically capture the open image’s settings on addition.
- Replaced raw adjustment JSON fields and extra capture button with a readable snapshot and neutral-adjustment notice.
- Added Run, Duplicate and Delete icon buttons with hover titles and accessible names; custom actions can be edited or duplicated.

## 3.6.3

- Added prominent Create action from current edits command, capturing reusable adjustments, Auto Improve, Levels, frames and visible overlays.
- Added expandable ordered step summaries and settings for saved actions.
- Added deletion of built-in actions with restore option; custom actions remain deletable.
- Removed inactive Home button.
- Previously baked raster edits are not captured automatically.

## 3.6.2

- Replaced Batch Recipes with configurable Actions for individual and selected-image workflows.
- Added saved adjustment capture, sequential processing, JSON import/export, optional AI steps and output controls.
- Added Image Information beside the filename, editable descriptive and camera metadata, and optional browser AI captioning.
- Added sanitized EXIF and XMP writing for JPEG, PNG and WebP; original files remain unchanged.
- Action recording, full EXIF/IPTC preservation and live AI inference validation are not included.

## 3.6.1

- Interactive black, midtone and white Levels handles, numeric inputs, reset and undo.
- Auto Improve exposes its tonal correction values and retains adaptive native correction.
- Minimum visible processing feedback, genuine stages and cancellation.
- Optional on-demand TensorFlow.js/MAXIM denoising and deblurring for selected small opaque images; native fallback and conservative result blending.
- AI raster retained as an editable strength-controlled asset in projects. Model download and inference require independent browser validation.

## 3.6.0

- Added one-click Auto Improve in Adjust, with adaptive color balance, tonal recovery and conservative detail correction.
- Added Color correction only, processing feedback, strength control and Undo support.
- Retained the existing Compare toolbar control; no duplicate control or new processing dependency.

## 3.5.5

- Removed the oversized welcome heading icon and tightened the top spacing.

## 3.5.4

- Added a welcome workspace with direct image editing, drag-and-drop, clipboard paste and folder browsing.
- Added recent folder shortcuts, an Open menu and a home button.
- Added expandable folder navigation, breadcrumbs, list view, sidebar resizing and toggles, thumbnail sizing, context actions and range selection.
- Added previous/next image navigation with unsaved-change protection.
- Preserved the current catalog when adding loose images. 

## 3.5.3

- Reduced editor property input heights, padding and vertical spacing.
- Aligned object property labels in a consistent, vertically centered column.
- Applied compact control styling in both appearance modes while retaining readable labels and the docked Layers panel.

## 3.5.2

- Added native inline SVG icons for Watermark and Elements.
- Moved Layers to a collapsible bottom dock with four compact rows and independent scrolling.
- Added direct layer selection, duplication, ordering and deletion in the dock.
- Moved Project to a fixed far-left dropdown, before the filename, with open, save and batch recipe actions.
- Added an unsaved-edits indicator beside the filename.

## 3.5.1

- Restored readable icon-over-label toolbar buttons and vertical scrolling.
- Added Select for direct object movement, resizing, editing and deletion.
- Added click-to-type canvas text and double-click editing, with live text properties and consistent group opacity.
- Moved Project controls beside the filename.
- Removed Masks from the toolbar and simplified Retouch to Privacy blur and pixelation.
- Retained Polaroid in the Frames gallery.
- Added cursor-anchored mouse-wheel zoom.
- Preserved native Canvas 2D, catalog compatibility and existing Smart Crop.

## 3.5.0

- Expanded Looks to 34 visual options including four adaptive automatic enhancements, categories, immediate application and intensity control.
- Made all 14 desktop editing tools fit a height-adaptive rail; compact labels sit alongside icons at short window heights.
- Added parameter-based adjustment history, cached photo rendering and reduced-resolution interactive adjustment previews; full-resolution export retains native Canvas 2D.
- Added editable annotation, text, frame, watermark and freehand layers with selection handles, move, visibility, locking, duplication, ordering and deletion.
- Added RGB/channel tone curves, eight-range HSL mixer and editable local exposure masks.
- Added clone stamp, spot smoothing, red-eye correction, privacy blur, pixelation, connected-color background removal, transparency trimming and color sampling.
- Added four-corner projective correction; it flattens overlays and disables aligned comparison until undone.
- Added portable `.istudio` project save/open and reusable global-adjustment batch recipes. Projects preserve current editable state but not undo history.
- Raster geometry and retouching still bake photo adjustments; overlays are separate except when explicitly flattened. No WebGL or new external processing dependencies.
- Updated documentation and retained existing Smart Crop, guides, comparison, appearance and catalog compatibility.

## 3.0.2

- Anchored the Close editor button at the far right, outside the scrollable toolbar.
- Added a dedicated close tooltip, subtle red hover and confirmation for unsaved edits or pending previews.
- Preserved the existing workspace tools and direct-file operation.

## 3.0.1

- Replaced both previous comparison controls with one draggable, keyboard-accessible before/after wipe on the image.
- Added geometry-aware original alignment for crop, resize, rotation, flip and straightening, including undo/redo.
- Added zoom-aware pixel rulers, cursor indicators, and crop extent highlights.
- Added draggable horizontal and vertical guides, snapping for crop boundaries and text/watermark positions, and a rule-of-thirds grid.
- Added View options, persisted in library preferences and JSON. Guides are temporary, and all workspace overlays are excluded from image exports.

## 3.0.0

- Redesigned editor with left tool rail, contextual and collapsible right settings, neutral canvas and persistent tool selection.
- Added Dark, Light and System appearance preferences, included in catalog JSON.
- Added RGB histogram, grouped adjustments, sharpening, local contrast, noise reduction and vignette.
- Added straighten, zoom, pan, size presets, comparison slider, image-based look and frame previews, draggable text and reusable watermark controls.
- Retained unified manual and native Smart Crop, adjustable crop grips and existing library/export workflows.
- Updated documentation; screenshots depict the earlier interface.

## 2.2.4

- Unified manual and Smart cropping into one compact panel with a single Apply crop button.
- Removed the redundant Manual mode button; Select crop starts manual selection directly.
- Smart displays subject selection and margin instead of the manual aspect ratio selector.
- Added a shared Cancel action and consistent crop state reset.
- Retained the existing native detection engine and editable crop grips.

## 2.2.3

- Added eight draggable crop grips and movable crop rectangles in Smart and Manual modes, with image bounds and aspect-ratio constraints.
- Added Reset crop box to restore the automatic suggestion.
- Improved native subject proposals using regional contrast and cross-threshold agreement, with a penalty for oversized crops.
- Combined strongly overlapping, similarly ranked proposals to reduce clipped subject extremities.
- Reused the processed image during grip dragging and kept the manual crop preview consistent with image adjustments.
- Updated user documentation and version.

## 2.2.2

- Rebuilt native Smart Crop detection using background connectivity, color and texture cues, multi-scale region grouping and robust boundary estimation.
- Added separate simple-background analysis, conservative subject boundary padding, and suppression of weak or overlapping candidates.
- Increased analysis preview to 384 px while retaining cached results and full-resolution crops.
- Suppressed all-subjects suggestions that cover nearly the entire image.
- Retained the compact Smart button, adjustable margin, manual crop, and dependency-free detection.

## 2.2.1

- Replaced model-based detection with dependency-free JavaScript subject analysis on a maximum 320 px preview.
- Removed AI runtime and model downloads from Smart Crop.
- Added cached, ranked subject suggestions; retained full-resolution crops, margin, aspect ratio, selection and Undo.
- Shortened the crop mode button to Smart and kept both mode buttons on one line.
- Updated application version and user documentation.

## 2.2.0

- Added Smart Crop with local COCO-SSD object detection, automatic subject selection, click-to-select objects, previous/next controls, and an all-objects option.
- Added live crop preview, adjustable 20 px default margin, aspect ratio support, and Undo integration.
- Added a saved Smart Crop margin preference without changing the catalog schema.
- Separated CSS and JavaScript into assets, using classic scripts to retain direct-file and GitHub Pages compatibility without a build step.
- Updated the user-facing README and application version.
- Retained manual cropping and existing library, editor, and export features.

## Initial GitHub Pages packaging

- Preserved the supplied ImageStudio.html application unchanged as docs/index.html.
- Added repository documentation and static hosting configuration.