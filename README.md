# Image Studio

[![Regression tests](https://github.com/chris-hanscom/imagestudio/actions/workflows/regression.yml/badge.svg?branch=main)](https://github.com/chris-hanscom/imagestudio/actions/workflows/regression.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Live app](https://img.shields.io/badge/Live%20app-Open%20Image%20Studio-blue.svg)](https://chris-hanscom.github.io/imagestudio/)

**Organize, edit and process images directly in your browser.**

Image Studio is an open-source image library, photo editor and batch-processing application. It combines automatic photographic correction, manual editing, image organization and reusable workflows in a single workspace. No account, subscription, software installation or application server is required.

Images are processed locally in your browser. Open a single photograph for a quick edit or manage an entire folder of images.

**[Launch Image Studio](https://chris-hanscom.github.io/imagestudio/)** · [Release notes](CHANGELOG.md) · Current version: **3.7.7**

## Screenshots

### Photo editor

Adjust photographs, work with editable layers, compare results and export finished images.

![Image Studio photo editing workspace](screenshots/image-edit.webp)

### Image library

Browse folders, organize collections, inspect image information and select images for batch processing.

![Image Studio image library and gallery](screenshots/gallery.webp)

## Key features

| Feature | Capabilities |
| --- | --- |
| Image library | Folder browsing, search, sorting, tags, ratings, favorites, collections, notes and duplicate detection |
| Auto Improve | Adaptive color and tonal correction, optional AI-assisted denoising and deblurring |
| Photo adjustments | Interactive RGB histogram and Levels, tone curves, HSL, exposure, color, clarity and detail controls |
| Crop and transform | Smart Crop, free and fixed-ratio crop, resize presets, rotation, flip, straighten and perspective correction |
| Creative tools | Editable text, frames, watermarks, shapes, callouts, annotations and freehand drawing |
| Actions | Reusable, multi-step editing and export workflows for individual images or batches |
| Image metadata | Editable descriptive metadata, supported EXIF fields, optional AI-generated captions and keywords |
| Projects and layers | Editable overlays, automatic adjustment layer, portable projects, Undo, Redo and before/after comparison |
| Export | JPEG, PNG and WebP, target file size in Actions, folder saving and batch ZIP export |
| Workspace | Dark, light and system themes, zoom, pan, rulers, guides and snapping |

## Extended image imports (experimental)

HEIC/HEIF, TIFF and camera RAW (CR2, CR3, NEF, NRW, ARW, RAF, ORF, RW2, PEF, DNG) imports use native browser decoding where available, otherwise optional pinned CDN decoders: [heic-to](https://github.com/hoppergee/heic-to), [UTIF](https://github.com/photopea/UTIF.js) with pako, and [FlashRaw](https://github.com/ybouane/flashraw). The first use requires internet access; ordinary image formats do not load these decoders. Decoding is local, serialized to limit concurrent memory use, and results are rendered into the existing 8-bit editor. TIFF uses the first full image page; RAW camera/codec compatibility varies. No RAW or HEIC export, full sensor development controls, HDR or complete source metadata preservation. Editable projects store a rendered source for extended formats rather than the original container. Original files are preserved. File limit 150 MB; decoded output limit 60 MP and 16000 pixels per side (checked after decoding where dimensions are not available beforehand). Actual decoder downloads and sample-file decoding require browser validation.

## Getting started

### Use online

Open [Image Studio](https://chris-hanscom.github.io/imagestudio/) in your browser. A recent desktop version of Chrome or Edge is recommended for direct folder access and saving.

### Run locally

1. Select **Code → Download ZIP** on GitHub.
2. Extract the repository to a folder on your computer.
3. Open `docs/index.html` in your browser.

Keep the `docs/assets` folder alongside `index.html`. No build step, local server, Python or Node.js installation is needed to use the application. Optional AI models and some third-party libraries require internet access.

### Choose a workspace

- **Edit an image:** Open or drop a single image directly into the editor. Paste from the clipboard with Ctrl+V (Cmd+V on Mac), where supported.
- **Browse a folder:** Open a library of images, including subfolders. Dropping multiple images opens the gallery.
- **Reopen last:** Return to a recent folder, granting access again if necessary.
- **Open editing project / Load library JSON:** Resume an editable project or restore catalog information.

Use the Close folder (×) control at the far right of the library header to return to the welcome screen.

### Desktop integration (optional)

Choose the local Windows shortcut if you keep a downloaded copy on your computer, or the hosted PWA if you prefer GitHub Pages. Neither changes the core editor or requires Node.js, Python, Electron or an administrator account.

#### Option 1: Local Windows desktop shortcut

1. Extract the complete repository into a permanent folder, for example `C:\Tools\imagestudio`.
2. Double-click `Install-Desktop-Shortcut.cmd` in the repository root. Review the included scripts if desired before running them. This creates **Image Studio (Local)** on your desktop.
3. Double-click the shortcut to open your local `docs/index.html`, or drag supported images from File Explorer onto the shortcut. One image opens in the editor; multiple images open in the gallery.
4. To remove the shortcut, double-click `Remove-Desktop-Shortcut.cmd`. If you move the repository, run the installation script again from the new location.

The shortcut uses Windows PowerShell 5.1, already included with Windows 10/11. The setup and launch commands use a process-scoped execution-policy bypass for these scripts only; they do not change the system policy. Organization policy may still prevent execution. No registry association or default-app changes are made.

Double-clicking without images opens the normal local HTML file. Dropping images launches a temporary loopback-only HTTP connection on a random port, with a one-time random token for selected files; the helper shuts down after transfer or timeout. No permanent server, uploaded image or temporary image copy is required. The local bridge supports up to 20 files, 150 MB per file and 512 MB total. Ordinary local HTML usage does not have those bridge limits. A launched file does not grant source-folder access; use Download or reopen the folder separately. The temporary browser origin has separate preferences and folder permissions, and refreshing it after the helper stops will not reload the app. Optional CDN libraries and extended-format decoders still need internet access when not cached. Windows drag-and-drop requires real-device validation.

#### Option 2: Hosted desktop app (PWA)

1. Open [Image Studio](https://chris-hanscom.github.io/imagestudio/) in desktop Chrome or Edge after the updated site has been published.
2. Click **Install app** when offered, or use the browser's app installation menu (Chrome: Cast, save and share; Edge: Apps, depending on version).
3. Choose the desktop shortcut option if offered, or find Image Studio in the Windows Start menu.
4. Right-click a supported image in File Explorer, choose **Open with**, and select Image Studio if listed. Approve the file-handling permission when prompted. One file opens in the editor; multiple files delivered in one launch open in the gallery. Windows/browser versions may launch separate windows for multiple files.

The PWA requests a new window to protect existing edits. Files are read locally; file association launches do not grant source-folder access. Dragging onto a PWA desktop icon depends on Windows and the browser and is not guaranteed; drag into the open application or use **Open with** instead. The hosted PWA uses GitHub Pages and does not add an offline cache or bundle external decoders. Uninstall it through the browser's installed-app management menu. The regular online and local HTML workflows remain available without installation.

See [Microsoft's PWA file handling documentation](https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps-chromium/how-to/handle-files) for browser-specific details.

## Photo editing

Select a tool from the left toolbar and adjust its settings on the right. The central canvas displays your image, with global editing controls above and zoom and export controls below.

### Auto Improve

Open **Adjust → Auto Improve** to analyze and correct a photograph with one click. The engine evaluates color balance, tonal distribution and photographic detail, choosing image-specific corrections rather than applying a fixed preset.

| Mode | Processing |
| --- | --- |
| Auto Improve | Conventional color and tonal corrections, adaptive noise reduction, sharpening and optional AI restoration when appropriate |
| Color & Tone Only | Color balance, tonal range, midtone gamma and restrained saturation recovery, without sharpening, noise reduction or AI restoration |

The native engine uses neutral-patch and regional analysis, adaptive tonal curves, tone-dependent color correction, candidate evaluation and clipping protection. It can leave an image unchanged when corrections are not justified. The engine works with rendered sRGB images rather than camera RAW calibration; difficult lighting and intentional color casts may require manual adjustment.

Processing status and a correction summary indicate what happened. Adjust **Strength** to control the result, use **Compare** to inspect the original, or Undo the operation. The information icon beside Color & Tone Only explains the restricted mode.

#### Automatic adjustment layer

Auto Improve evaluates the working base photograph before manual adjustments and overlays. Its result appears as an independent layer that can be hidden, deleted or selected to adjust strength. Running Auto Improve again replaces the previous automatic correction instead of stacking it.

Automatic black point, midtone and white point settings are calculated internally. Manual adjustments remain independent. Editable projects retain the automatic correction and accepted AI raster. Crop, resize, rotate and flip preserve these settings when an automatic correction exists and no legacy masks are present. Retouching, perspective correction and other raster commits can bake adjustments; Undo restores the previous state.

#### Optional AI restoration

For suitable opaque images up to 1.5 megapixels, full Auto Improve can request pretrained MAXIM denoising or deblurring through TensorFlow.js and UpscalerJS. AI results are blended conservatively with the photograph, and the summary identifies whether restoration was accepted, skipped, rejected or unavailable. Native corrections remain available if a model fails or its result exceeds quality bounds.

The first use requires internet access to download the runtime and model weights. Inference runs locally and can take considerable time. This feature does not reconstruct missing details, repair scratches or colorize images. Actual model inference requires real-device validation.

Model references: [MAXIM denoising](https://upscalerjs.com/models/available/denoising/maxim-denoising/) · [MAXIM deblurring](https://upscalerjs.com/models/available/deblurring/maxim-deblurring/) · [TensorFlow.js](https://www.tensorflow.org/js).

### Manual color and tonal adjustments

The Adjust panel provides light and color sliders, sharpening, clarity, noise reduction, vignette, Levels, tone curves and an HSL mixer. Double-click a slider label to reset its value.

- **Levels:** Drag the black, gray and white triangular handles beneath the histogram or enter numeric values. Double-click a handle or use Reset to restore defaults. The histogram represents the corrected photograph before overlays, with a faint input reference when manual Levels are active. Manual Levels add a further correction to Auto Improve.
- **Tone curves:** Choose RGB or an individual color channel, add and move points, or double-click an interior point to remove it.
- **HSL:** Adjust hue, saturation and luminance in overlapping color ranges.
- **Looks:** Choose from 34 thumbnails, including Original, adaptive auto enhancement, exposure, contrast and white balance, and portrait, landscape, film and monochrome styles. Adjust intensity or fine-tune in Adjust. Clear look resets global sliders.

### Crop, resize and transform

**Manual crop** opens in Free crop initially and remembers the last selected mode or aspect ratio during the session. Choose Free crop, Square (1:1), Landscape (16:9), Photo (4:3), Portrait (4:5) or Vertical (9:16). Draw a selection, move it or resize it with eight handles. Floating Apply crop and Cancel controls appear beside the selection. Enter applies; Escape cancels. Applying, cancelling, Undo and Redo keep the crop tool ready.

**Smart Crop** detects visually prominent subjects using native JavaScript image analysis. Select Smart under Crop, choose a suggested subject and apply the crop. Click a subject, use previous/next controls or select it from the dropdown; choose All subjects to frame multiple subjects together. Adjust the margin (20 px by default), move or resize the box, or reset it to the suggested bounds. Smart uses free subject bounds rather than a fixed manual ratio.

Smart Crop combines background connectivity, color and texture contrast, multi-scale region grouping and boundary expansion on a preview up to 384 pixels along its longest side. Cropping uses the full-resolution image. Detection needs no AI model or internet connection; complex backgrounds or overlapping subjects may require manual adjustment.

**Resize** provides custom dimensions, an aspect ratio lock between width and height, and proportional Fit into previews. **Transform** provides rotation, flipping, straightening and four-corner perspective correction.

### Creative tools and layers

| Tool | Usage |
| --- | --- |
| Select | Move, resize or delete objects; double-click text to edit |
| Frames | Apply a frame immediately and edit style, color, thickness and opacity; choose None to remove it |
| Text | Pick a style and click an empty area to place text. Click an existing layer to select, drag to move, use handles to resize, or double-click to edit in place. |
| Watermark | Add text or an imported image with adjustable position, size and opacity |
| Elements | Add arrows, lines, rectangles, ellipses, callouts, markers and highlights |
| Draw | Create freehand strokes as editable layers |
| Privacy | Paint blur or pixelation over sensitive details |

The Text tool includes 17 visual presets for YouTube thumbnails, reels, titles and captions. Choose clean editorial and accent titles, bold outlines, thumbnail pop, drop shadows, sticker text, caption bars, contoured multiline pill captions, highlights, retro depth, neon glow or outline-only lettering. The visual gallery groups presets by titles, captions and expressive styles. Pick a preset before placing text or apply it live to an existing unlocked text layer. Adjust font, size, text color, effect color, subtitle and opacity; each layer stays editable, and presets use the same Canvas renderer for previews, exports, projects and Actions. Font availability varies by operating system; native fallback fonts require no downloads.

New text starts at approximately 8% of the image's shorter edge. Line spacing and connected caption contours follow the measured lettering, including when individual lines use different font sizes.

Text editing stays at the rendered position on the image. Double-click the title or subtitle (or press F2/Enter on a selected text layer) to edit it directly. Enter finishes editing, Ctrl+Enter or Shift+Enter adds a line break to the title, and Escape cancels. Double-click a word or drag across characters to select a range; use the compact flyout to change only the selected font, size or text color, even across lines. Reset removes the selected range’s overrides. Ctrl+Z/Ctrl+Y while editing undo/redo local text and formatting changes. Drag a selected text layer or its handles for proportional resizing; click empty space once to deselect before placing another layer. Preset, background/effect color, opacity and base font controls stay in the sidebar and affect the layer; explicitly formatted characters retain their overrides. Multiline pills connect into one rounded silhouette. Character ranges remain editable in projects, resize proportionally and use the same renderer for export and Actions. The bar, caret, selection highlight and grips are editor-only and are not exported.

Select an editable text layer and choose **Smart Text** to optimize the text for the current photo. It evaluates contrast, visual detail, possible subject regions and other editable layers, then adjusts placement, size, contrast colors and backing style where useful. All processing is local, and Undo restores the previous design. The original photo and wording are unchanged. Subject detection is heuristic, not face recognition.

Use the circular rotation grip for free rotation. Hold Shift to snap to 15° increments, or press Escape during rotation to cancel. Add new lines directly on the canvas instead of using a separate subtitle field; existing project subtitles can still be edited in place.

The Layers dock supports selection, reordering, visibility, locking, duplication, editing and deletion of overlays. It can be collapsed or scrolled independently. The background photograph is separate. Selected resizable objects have eight handles.

Privacy strokes modify the working raster. Verify exported results when obscuring sensitive information; opaque covering is safer than light blur.

Frame settings appear above the style gallery when a frame is selected. Adjust color, thickness and opacity live; Filmstrip also supports horizontal and vertical orientation.

### Workspace, comparison and history

- Use the mouse wheel to zoom around the cursor, Fit to recenter, or 100% for actual size. Hold H, toggle the hand button or use the middle mouse button to pan. Escape exits Pan mode.
- Drag from the top or left ruler to create guides. Move guides by dragging, or remove them by dragging outside the workspace or pressing Delete while focused. Crop edges, text and watermarks can snap to guides, image edges and the center.
- Use View to toggle rulers, guides, rule-of-thirds grid and snapping. Workspace guides and comparison overlays are never exported.
- Compare displays a draggable before/after divider, aligned through affine geometry changes. Comparison is unavailable during an active crop or after nonlinear perspective correction; Undo perspective correction to restore it.
- Undo and Redo restore editing states. Adjustment history stores parameters and canvas references; raster operations create checkpoints. Perspective correction flattens overlays after confirmation. Large images use smaller interactive previews and full working resolution for export.

Closing the editor prompts for confirmation if edits or previews are unsaved. Apply or cancel pending previews before export. When editing from a library, previous and next controls beside the filename navigate between images.

## Actions and batch processing

Actions automate repeatable sequences of editing and export operations. Open **Actions** in the editor or library, create a named workflow, add operations, configure their settings and arrange their execution order.

For example, a website image workflow could run Auto Improve, resize to a maximum width of 1400 px, apply a watermark, set WebP output and export the result.

Actions support adaptive enhancement, fixed adjustments, curves, HSL, Levels, Smart Crop, transformations, resizing, frames, watermarks, titles, metadata and export settings. Output settings control format, quality, naming and optional target file size. Export must be the last operation.

- **Create action from current edits:** Capture reusable adjustments, Auto Improve, Levels, visible overlays and frames. Previously baked crop, resize and retouch operations must be added separately.
- **Current Color Adjustments:** Automatically snapshot manual adjustment values, curves, HSL and Levels when added to an Action. The captured settings are reused unchanged. Remove and re-add the step to capture new values. New snapshots require an open image.
- **Manage Actions:** Inspect ordered steps and settings, run, edit custom workflows, duplicate, delete or restore built-in Actions. Import and export Actions as JSON.

Run Actions against selected library images to process them as a batch, exporting a ZIP by default. Basic conversion and resizing are also available through Batch. Originals are preserved during batch export.

Actions are stored in preferences and library backups. The previous Recipes system is replaced without migration. Action execution in the editor flattens the current image and overlays, with pixel Undo available; exported files and metadata changes are not undone. Action recording is not included.

## Image information and metadata

Click the information icon beside the editor filename to view and edit titles, descriptions, keywords, alternative text, author, copyright, credit and supported EXIF camera fields.

JPEG, PNG and WebP exports embed XMP and a sanitized EXIF subset. GPS and unsupported tags are omitted; Strip all metadata also removes descriptive metadata. Existing IPTC-IIM and maker notes are not read or preserved.

Optional AI metadata generation uses the quantized Xenova ViT-GPT2 captioning model through Transformers.js. Titles and keywords are derived from the generated caption. Suggestions remain editable and should be reviewed for accuracy. Model files require an initial internet download; inference runs locally. Actual inference has not been validated in the build environment.

## Image library and editable projects

### Organizing images

Open a main folder, add files from other folders or add loose images without moving originals. Use the folder tree, breadcrumbs, grid or list views, thumbnail sizing, Shift-click selection and right-click actions to navigate. Organize images with favorites, ratings, tags, notes and collections.

### Catalogs and preferences

Image Studio stores organization and preferences in `image-studio.json`. With folder write access, it saves this catalog in the main folder; otherwise browser caching or a downloaded backup is used. Use Save library JSON or Load library JSON under Quick actions to save or restore a catalog manually. Opening a folder loads its catalog automatically when accessible.

Library settings include appearance, default export format and quality, Smart Crop margin and portable JSON import/export. Download portable catalog backup creates `image-studio-backup.json` for transferring or safeguarding the catalog.

Catalogs do not contain photographs. Keep original filenames and relative paths intact, back up images separately and open the corresponding folder before restoring a catalog. Loading a catalog replaces current catalog information and collections.

### Editable projects

Use **Project → Save project** to download a portable `.istudio` file containing the original image, working raster, global adjustments, editable layers and guides. Reopen it from the Project menu or the welcome screen. Projects contain image data and may be large; they do not contain Undo/Redo history.

## Saving and exporting

Choose JPEG, PNG or WebP and the desired quality in the editor.

| Option | Result |
| --- | --- |
| Download | Saves an edited copy through the browser |
| Save to folder | Saves a separate edited copy alongside the original when folder write access is available |
| Overwrite original | Available from the Save to folder dropdown; explicitly replaces a JPEG, PNG or WebP in its original format after confirmation |
| Export ZIP | Packages multiple processed images together |

Browse a folder and grant read/write permission to enable direct saving. Reopen last and Save to folder request write access when necessary. Individual file imports cannot grant access to their source directory; Download is the fallback when folder access is unavailable. Original files remain unchanged unless you explicitly overwrite them.

## Browser compatibility and privacy

Image Studio runs in the browser using local image processing. It does not upload selected images to an Image Studio server.

Chrome and Edge offer the best desktop folder-access experience. Other browsers may support editing and downloading but have different folder permissions and clipboard capabilities. Direct folder saving may require the hosted application. Browser preferences and permissions may differ between online and local copies.

Some icons, ZIP export and optional AI functionality use third-party scripts or model downloads. Review these dependencies before working with sensitive images. If the ZIP library is unavailable, up to 20 selected images can be downloaded individually instead. Native Smart Crop and conventional image correction do not require downloaded AI models.

## Development and testing

Image Studio uses HTML, CSS, JavaScript and browser Canvas processing. The application is served as static files through GitHub Pages, with Node.js used only for development and automated testing.

### Repository structure

```text
.github/workflows/   GitHub Actions regression workflow
docs/                Browser application
  assets/css/        Stylesheets
  assets/js/         Editor, library and processing modules
screenshots/         README screenshots
tests/               Regression tests and testing tools
Run-Regression-Tests.bat
REGRESSION-TESTING.md
CHANGELOG.md
LICENSE
```

### Automated regression testing

With Node.js installed, run the following from the repository root:

```sh
node tests/run-regression.cjs
```

On Windows, double-click `Run-Regression-Tests.bat` or execute it in PowerShell:

```powershell
.\Run-Regression-Tests.bat
```

No npm dependencies are required. The runner checks JavaScript syntax and regression suites covering Auto Improve, AI selection and blending, Smart Crop, crop workflow and subject switching, Action capture and resize previews. It generates an HTML results report.

### Photographic and browser validation

| Tool | Purpose |
| --- | --- |
| [Photographic testing lab](tests/photo-lab.html) | Compare native correction results and export diagnostic measurements |
| [Release checklist](tests/release-checklist.html) | Record browser interaction and compatibility checks |
| [Regression testing guide](REGRESSION-TESTING.md) | Full testing procedure and release checklist |

Automated tests protect expected behavior but do not replace live browser checks, photographic quality review or actual AI inference testing.

### Continuous integration

The [GitHub Actions regression workflow](https://github.com/chris-hanscom/imagestudio/actions/workflows/regression.yml) runs on pushes and pull requests and can also be triggered manually. Results and downloadable HTML reports are available from the workflow page. The README status badge reflects the workflow's status.

## Feedback and contributions

Bug reports, feature suggestions and contributions are welcome through [GitHub Issues](https://github.com/chris-hanscom/imagestudio/issues) and pull requests. Include reproduction steps and browser details when reporting a bug. Run the regression suite before submitting code changes and add tests for new behavior or bug fixes where practical.

## License

Image Studio is open source under the [MIT License](LICENSE).

Copyright © 2026 Chris Hanscom (Veign).

