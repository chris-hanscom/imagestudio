# Image Studio

[![Regression tests](https://github.com/chris-hanscom/imagestudio/actions/workflows/regression.yml/badge.svg?branch=main)](https://github.com/chris-hanscom/imagestudio/actions/workflows/regression.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Live app](https://img.shields.io/badge/Live%20app-Open%20Image%20Studio-blue.svg)](https://chris-hanscom.github.io/imagestudio/)

**Version 3.6.17**

**Organize, edit, and process your images right in your browser.**

Image Studio brings an image library, photo editor, and batch-processing tools together in one workspace. Browse your photos, make adjustments, organize collections, and export finished images without installing a photo-editing application or creating an account.

**[Open Image Studio](https://chris-hanscom.github.io/imagestudio/)**

## Editing convenience

Frames apply immediately as editable layers. Select a frame style, adjust its color, thickness or opacity, or choose None to remove it. Resize includes aspect-preserving fit presets and a lock icon. Hold H or toggle the hand button to pan; Fit recenters the image.

## Auto Improve

In the editor, open **Adjust** and click **Auto Improve**. Image Studio analyzes the photograph, then applies conservative, image-specific color, tonal and detail corrections. Check **Color & Tone Only** for conventional color balance, tonal range, midtone gamma and conservative saturation recovery, without noise reduction, sharpening or AI restoration. The information icon beside Color & Tone Only provides contextual help on hover or click. Processing status appears while the operation runs. Adjust **Strength** afterward, use the existing top-toolbar **Compare**, or Undo the operation. The original is preserved; corrections are stored with editable projects and retained through basic geometry operations; other raster operations can bake them into the working image. Color correction uses likely neutral patches and luminance-based tonal correction rather than assuming the entire scene should be gray. It may intentionally leave some photographs unchanged. For suitable opaque images up to 1.5 megapixels, Auto Improve can request pretrained MAXIM denoising or deblurring via TensorFlow.js and UpscalerJS. The first use requires internet access for the runtime and model weights; model loading or inference may take considerable time. If a model fails or its output exceeds conservative quality bounds, native corrections remain available. No image is uploaded. AI eligibility includes moderate noise and softness, and the result summary identifies accepted, skipped, rejected or unavailable restoration. AI results use a stronger but bounded luminance-only blend, included in Strength and saved with editable projects. Color & Tone Only never loads AI. This does not reconstruct missing details, repair scratches or colorize.

**Levels:** Drag the black, gray and white triangular handles below the current photo histogram or enter values directly. Double-click a handle or use the reset icon to restore defaults. The histogram shows the corrected photo, including manual Levels, before editable overlays. A faint input trace is shown when manual Levels are active, using the same scale as the output histogram. Manual Levels are independent of Auto Improve; moving their handles adds a further correction. Changes are undoable.

Optional model references: [MAXIM denoising](https://upscalerjs.com/models/available/denoising/maxim-denoising/), [MAXIM deblurring](https://upscalerjs.com/models/available/deblurring/maxim-deblurring/), [TensorFlow.js](https://www.tensorflow.org/js). Third-party scripts execute in the page; review their trust before working with sensitive images. The optional model path requires real-device validation.

## Getting started

There are two easy ways to use Image Studio:

**Use it online**

Open **[Image Studio](https://chris-hanscom.github.io/imagestudio/)** in your browser and select the images or folder you want to work with.

**Run it from your computer**

1. Download this repository as a ZIP file using **Code → Download ZIP** on GitHub.
2. Extract the ZIP file to a folder on your computer.
3. Open the `docs` folder and double-click `index.html`.

Image Studio opens in your default web browser. Keep the `assets` folder alongside `index.html`. No Python, installation, or local server is required.

## Start editing or browsing

Choose **Edit an image** to open a photo directly in the editor, or drop a single image onto that card. Dropping multiple images opens the gallery. You can also paste an image with Ctrl+V (Cmd+V on Mac), or use **Paste image** if your browser supports clipboard access.

Choose **Browse a folder** to open a library. The welcome screen also offers recent folders, project opening and library JSON loading. Recent folders may require reselecting the folder to grant access again. Use the home icon to return to the welcome screen without closing your library.

The library supports grid and list views, expandable subfolders, breadcrumb paths, Shift-click range selection, resizable and collapsible sidebars, thumbnail sizing and right-click image actions. When editing from a gallery, use the previous and next controls beside the filename to move between images.

## What you can do

- **Browse and organize:** Open image folders or individual photos, then search, sort, rate, favorite, and tag your images.
- **View image details:** Check dimensions, file information, and supported JPEG camera and date metadata.
- **Find duplicates:** Identify duplicate images and preview files before taking action.
- **Edit photos:** Smart Crop, manual crop, resize, perspective correction, color and tone adjustments, one-click looks, retouching, local masks and transparency tools.
- **Create visual content:** Add editable titles, captions, arrows, callouts, shapes, freehand strokes, frames and watermarks.
- **Save editable projects:** Continue editing from a portable `.istudio` project, and reuse Actions for batch work.
- **Work with confidence:** Undo and redo changes, and compare your edits with the original image.
- **Process multiple images:** Select photos for batch work and export results together as a ZIP file.
- **Keep your organization:** Save and restore your image catalog and preferences.

## A look inside

### Image library

Browse a collection, select photos for batch processing, and view image information alongside your gallery.

![Image Studio gallery showing a trail photo collection and the image details panel](screenshots/gallery.webp)

### Photo editor

Make adjustments, preview your results, and export your finished photos.

![Image Studio editor showing a trail photo with crop, transform, and color adjustment controls](screenshots/image-edit.webp)

## Photo editing workspace

Choose a tool from the left toolbar; its controls appear on the right. Icons have readable labels underneath and the toolbar scrolls when needed. Click the active tool again or use the settings-panel toggle to expand the canvas. The top toolbar contains Undo, Redo, Compare, Reset and View. The Close editor (×) button stays at the far right, even in narrow windows. If you have unsaved edits or a pending preview, closing prompts for confirmation. The bottom toolbar provides zoom, Fit, 100%, output format and export controls.

- **Select:** Click an existing object to edit, move or resize it. Press Delete to remove it; double-click text to edit directly.
- **Adjust:** RGB histogram, automatic enhancement, light and color sliders, sharpening, clarity, noise reduction, vignette, channel tone curves and HSL color mixer. Double-click a slider label to reset that adjustment.
- **Crop:** Manual and Smart Crop with adjustable handles.
- **Transform:** Rotate, flip, straighten, or select four corners to correct perspective.
- **Resize:** Custom dimensions, aspect ratio lock and long-edge presets.
- **Looks:** 34 thumbnail choices, including Original, four adaptive automatic enhancements, portrait, landscape, film and monochrome styles. Click a look once to apply; adjust intensity or fine-tune in Adjust. Click Clear look to reset the global sliders.
- **Frames:** Preview and add decorative borders, including Polaroid, as editable layers.
- **Text:** Click on the image and type. Enter finishes editing, Shift+Enter inserts a line break, and Escape cancels. Choose a text style, size, color or opacity in the right panel.
- **Watermark:** Add text or an imported image, then adjust its position, size and opacity.
- **Elements:** Add arrows, lines, rectangles, ellipses, callouts, leader lines, numbered markers or highlights.
- **Draw:** Paint freehand strokes as separate editable layers.
- **Privacy:** Paint blur or pixelation over sensitive details. Undo removes the last stroke.
- **Layers:** Select, reorder, hide, lock, duplicate, edit or delete overlays. Drag them on the image; selected resizable overlays have eight handles. The background photograph is separate.
The folder menu at the far left of the editor header opens or saves projects. Layers are pinned to the bottom of the right sidebar. Expand or collapse the dock as needed; its compact list shows up to four rows and scrolls independently. Select a layer to edit its properties above.

Scroll the mouse wheel over the image to zoom around the cursor. Use the zoom controls or drag the image to pan when zoomed in. Click **Compare** to show a draggable divider directly on the image. The original is aligned to affine geometry changes such as crop, resize, rotate, flip and straighten. Comparison is temporarily unavailable during active crop selection or after perspective correction, which changes the geometry nonlinearly. Undo a perspective correction to restore aligned comparison.

Global adjustments and editable overlays retain their settings while switching tools. Adjustment history stores parameters and canvas references rather than copying the entire photograph for each slider change. Geometry and retouching operations still create raster checkpoints and bake the current global photo adjustments; perspective correction also flattens overlays after confirmation. The original file remains unchanged. Pending previews such as an unapplied crop should be applied or cancelled before exporting. Large images use smaller interactive adjustment previews; exports process the full working resolution.

### Looks and local editing

Open **Looks**, choose a category and click a thumbnail. Auto enhance, Auto exposure, Auto contrast and Auto white balance analyze the current working photograph before setting adjustment values. Other looks provide preset adjustment combinations. Use the intensity control to soften the effect. The Adjust panel keeps the values available for further changes.

In **Adjust**, expand Tone curve to choose an RGB or individual color channel. Click to add a point, drag to move it, and double-click an interior point to remove it. The HSL mixer adjusts hue, saturation and luminance in overlapping color ranges.

In **Privacy**, choose Blur or Pixelate, set the brush diameter, and paint over the area to obscure. These operations modify the working raster without changing the original file. For sensitive information, verify the exported result; opaque covering is safer than light blur.

### Editable projects and Actions

Choose **Project → Save project** to download an `.istudio` file containing the original image, current working raster, editable global adjustments, layers and guides. Open it again from **Project → Open project** or **Open editing project** under the library's Quick actions. Projects are portable but can be large. They are separate from the library catalog JSON, and do not include the undo/redo history.

Choose **Actions** in the editor or library. Create a named workflow by adding and reordering steps. Use **Create action from current edits** at the top of the editor Actions dialog to capture reusable manual adjustments, curves, HSL, Auto Improve, Levels, visible overlays and frames. Auto Improve runs adaptively on each target image. Previously baked raster edits (including crop, resize and retouch) are not captured; add their operations separately. Add **Current Color Adjustments** in the editor to automatically snapshot the open image’s adjustment values, curves, HSL and Levels. The captured values are shown in readable form and reused unchanged; to replace the snapshot, remove and re-add the step. Existing captured steps can run from the library, but new snapshots require an open image. Run, Duplicate and Delete use icon buttons with hover tooltips; custom actions retain Edit. Expand any saved action to inspect its ordered operations and settings before running it. Delete custom or built-in actions; restore hidden built-ins from the Actions dialog. Resize, Auto Improve, Smart Crop, frames, watermarks, metadata and export are separate operations. Use Output settings for format, quality, naming and optional target size; Export must be last. Library Actions operate on selected images, export a ZIP by default, and preserve originals. The action editor supports JSON import/export and built-in actions can be duplicated. Actions are stored in preferences and library backups. Old recipes are not migrated. Actions flatten the current editor image and overlays into a single raster, with pixel Undo available; exported files and metadata changes are not undone. Action recording is not included.

### Image information

Click the information icon beside the editor filename to edit title, description, keywords, alt text, author, copyright, credit and supported EXIF camera fields. JPEG, PNG and WebP exports embed XMP and a sanitized EXIF subset; GPS and unsupported tags are intentionally omitted, and Strip all metadata removes descriptive metadata too. Existing IPTC-IIM and maker notes are not read or preserved. Original files are unchanged. AI generation uses the optional quantized Xenova ViT-GPT2 model through Transformers.js; the first use downloads model files, and image inference is local. Titles and keywords are derived from the generated caption; review suggestions for accuracy. The model requires internet for initial setup and inference has not been validated in this build environment.

### Rulers and guides

Pixel rulers along the top and left of the workspace follow zoom and pan. They show the current image coordinates, cursor position and crop selection extents. Drag from the top ruler to create a horizontal guide, or from the left ruler to create a vertical guide. Drag an existing guide to reposition it; drag it outside the workspace to remove it, or focus it and press Delete. Crop edges, crop moves, text and watermarks can snap to guides, image edges and the center. Fixed-ratio crops retain their aspect ratio.

Use **View** to show or hide rulers, guides or a rule-of-thirds grid, enable snapping, clear guides, fit the image or switch to actual size. View preferences are saved with your library settings; guides themselves are temporary unless saved in an editable project. Rulers, guides, grid and comparison overlays are never exported.

## Smart Crop

Automatically find visually prominent subjects in a photo and crop around the subject you want, with as little as two clicks after opening the editor.

1. Click **Smart** under **Crop**. Image Studio analyzes the photo and automatically selects the top suggested subject.
2. Click **Apply crop** to crop the image.

To choose a different subject, click its outline or image area, use the previous/next buttons, or select it from the subject dropdown. When several subjects are found, choose **All subjects** to crop around them together.

- **Adjust the crop:** Drag any of the eight grips to resize the selected box, or drag inside to move it. Manual fixed aspect ratios remain locked. **Reset crop box** restores the detected suggestion. Selecting a new subject or changing the margin restores automatic framing. Manual crops also have grips.
- **Margin (px):** Adds space around the subject in original image pixels. The default is 20 px; adjust it to see the crop preview change immediately.
- **Manual aspect ratio:** Choose Free crop, Square (1:1), Landscape (16:9), Photo (4:3), Portrait (4:5), or Vertical (9:16). Smart uses free subject bounds; the manual aspect ratio selector is hidden while Smart is active.
- **Select crop:** Start a manual crop at any time. Drag on the image, adjust the grips and click the same **Apply crop** button. Use the floating **Cancel** control or Escape to clear the selection. Enter applies a valid selection.
- **Undo:** Restore the previous image if the crop is not what you wanted.

Smart Crop uses native JavaScript image analysis with no AI model, external detection library, or internet connection required for detection. It analyzes a small preview and crops the full-resolution image. The detector combines background connectivity, color contrast, texture analysis and multi-scale region grouping, regional contrast and consensus-based boundary expansion to prioritize complete foreground subjects over isolated details. It uses a small preview (up to 384 pixels on the longest side), preserves the full-resolution image for cropping, and suppresses weak or overlapping suggestions. Busy backgrounds, low contrast, or overlapping subjects may produce imperfect suggestions; use Select crop when needed.

The editor screenshot shows the earlier v3 interface; select **Crop** in the left toolbar to access Smart Crop.

## Managing your image library

### Opening folders and images

- **Open folder:** Choose your main image folder, including its subfolders. Opening a different main folder switches libraries.
- **Add folder files:** Bring images from another folder into your current library without moving the original files.
- **Add loose images:** Select individual images, or drag and drop image files into Image Studio.
- **Reopen last:** Return to your previous folder when supported by your browser. This button may display the folder name instead.

Use **Favorites**, ratings, **Tags**, and **Notes** to organize your images. Create collections using the plus button next to **Collections**, then select an image and click **Add to collection**.

### Saving your library

Image Studio remembers your tags, notes, favorites, ratings, collections, and preferences in a catalog file named `image-studio.json`.

With folder write permission, Image Studio automatically saves this file in your main image folder. Otherwise, it caches your changes in the browser when possible.

To save manually, click **Save library JSON** under **Quick actions** in the left sidebar. Image Studio saves the file directly in your main folder when permitted, or downloads it for you to keep.

### Loading your library

1. Click **Open folder** and select your original image folder, or use **Reopen last** when available.
2. If `image-studio.json` is already in the root of that folder, Image Studio loads it automatically when accessible.
3. If you saved the catalog elsewhere, click **Load library JSON** under **Quick actions** and select your saved JSON file.

Keep your original image filenames and relative folder paths intact so the saved catalog information can match your images. Loading a catalog replaces the current catalog and collections; it does not import the images themselves.

### Settings and portable backups

Click the **Settings** icon in the top toolbar to open **Library settings**. Choose **Appearance** (Dark, Light or System). The preference applies to the library and editor and is included in the JSON settings. Here you can also choose your **Default export format** (JPEG, PNG, or WebP) and **Default export quality**. Set **Default Smart Crop margin (px)** to your preferred crop buffer. This preference is included in your saved catalog.

The settings window also provides three options:

- **Download portable catalog backup:** Downloads `image-studio-backup.json` to keep as a separate backup or transfer to another computer.
- **Export JSON settings + catalog:** Saves your catalog and preferences to `image-studio.json`, directly in your main folder when permitted or as a download.
- **Import JSON settings + catalog:** Restores your catalog and preferences from a saved JSON file.

Library catalog JSON files contain your organization and preferences, not the actual photos or edited image files. Portable `.istudio` projects are separate and do contain image data. Back up your images separately. If you switch browsers or computers, open the corresponding image folder before importing your catalog.

### Saving edited images

Select an image and click **Edit image**, or double-click its thumbnail to open the editor. Choose JPEG, PNG, or WebP as the output format, then use:

- **Download:** Download an edited copy of the image.
- **Save to folder:** Save an edited copy alongside the original when folder write access is available. With read-only imports, Image Studio uses a download instead.

To resize or convert multiple images at once, select them in the gallery, click **Batch**, choose your output settings, and click **Export ZIP**.

Your original images are preserved when exporting edited copies or processing images in batches.

## Browser and privacy notes

Image Studio works with your selected images locally in your browser; it does not upload them to an Image Studio server. For the best folder-access experience, use a recent desktop version of Chrome or Edge. Other browsers may offer different folder access and saving options.

When opened directly from your computer, you can still edit images and download your results. Saving changes directly back into a folder depends on browser support and permissions and may require using the hosted version instead.

Some interface icons and ZIP export rely on libraries loaded over the internet. If the ZIP library is unavailable, Image Studio can download up to 20 batch-selected images individually instead. Browser preferences and folder permissions may be separate between the downloaded and online versions.

## Development and regression testing

Image Studio includes automated regression tests for image correction, AI restoration selection and blending, crop workflows, action capture and resize previews. The runner also checks JavaScript syntax.

- **Windows:** Double-click `Run-Regression-Tests.bat` to run the checks and open the HTML report.
- **Any platform:** With Node.js installed, run `node tests/run-regression.cjs` from the repository root. No npm dependencies are required.
- **Photographic quality:** Open `tests/photo-lab.html` to compare native correction results and export diagnostic measurements.
- **Browser compatibility:** Open `tests/release-checklist.html` to record manual interaction and compatibility checks.

GitHub Actions runs the regression workflow on pushes and pull requests, and supports manual execution. Results and downloadable HTML reports are available in the [Actions tab](https://github.com/chris-hanscom/imagestudio/actions/workflows/regression.yml). Automated checks do not replace live browser testing or actual AI model inference validation.

See [Regression testing documentation](REGRESSION-TESTING.md) for the complete testing process and release checklist.

## License

Image Studio is open source under the [MIT License](LICENSE).

Copyright © 2026 Chris Hanscom (Veign).

### Saving to the source folder
Use Browse a folder and grant read/write access. Reopen last and Save to folder request write access when necessary. Individual file imports cannot access their source directory; editor export falls back to Download if folder access is unavailable.

### Save and crop shortcuts

Use the arrow beside **Save to folder** to explicitly overwrite the original JPEG, PNG or WebP in its original format. Confirmation and folder write access are required. The primary button still saves a separate copy. A floating Apply crop / Cancel control appears near manual and Smart Crop selections; there are no duplicate sidebar buttons. Crop opens in Free crop initially and remembers the last manual ratio or Smart mode during the session. Undo and Redo restore the crop tool to that mode. Applying or cancelling clears the selection without leaving Crop.

### Auto Improve adjustment layer

Automatic correction is evaluated on the working base photograph, before manual adjustments and overlays, and appears in Layers. Hide or delete the correction independently, or click its name to adjust strength. Color & Tone Only excludes all automatic spatial/detail processing and AI; its automatic black point, midtone gamma and white point are calculated internally; manual Levels remain independently editable. Older saved color-only project plans retain their original behavior. Re-running replaces the automatic adjustment rather than stacking it. Editable projects retain the correction and any accepted AI raster. Crop, resize, rotate and flip preserve the automatic correction layer and manual photo settings when an automatic correction exists and no legacy masks are present. Retouch, perspective and other raster commits can still bake adjustments; Undo restores the pre-commit state. Actions executed in the editor still flatten their results. The native engine uses conservative rendered-sRGB heuristics, not camera RAW calibration; intentional casts and difficult lighting may require manual adjustment.
