# Image Studio

A browser-based image library, photo editor and batch-processing workspace for local images. No application server, account or database is required.

**[Open Image Studio](https://chris-hanscom.github.io/imagestudio/)**

## Screenshots

### Gallery

Browse a folder, select images for batch work, and inspect file details alongside the grid.

![Image Studio gallery showing a trail photo collection and the image details panel](screenshots/gallery.webp)

### Image editor

Crop, rotate, and adjust a photo, then download it or save it back to a folder.

![Image Studio editor showing a trail photo with crop, transform, and color adjustment controls](screenshots/image-edit.webp)

## Features

- Browse folders and loose images; search, sort, rate, favorite, tag and organize collections.
- Inspect image dimensions, file details and supported JPEG EXIF camera/date metadata.
- Find duplicates and preview images.
- Crop, resize, rotate, flip, adjust color and tone, apply looks, add frames and text.
- Undo and redo edits, compare with the original, download results and export batches as ZIP archives.
- Save and restore catalog JSON and preferences.

## Run Image Studio

Open `docs/index.html` in a modern browser, or serve the `docs` directory over HTTP on localhost:

```sh
python -m http.server 8000 --directory docs
```

Visit http://localhost:8000/. For the fullest folder access, use a current desktop Chrome or Edge browser. Other browsers can use the folder/file importer and downloads, subject to browser support. Folder write access requires permission and a supported secure context (HTTPS or localhost). Keep backups of important images and catalog JSON.

## Host on GitHub Pages

1. Publish this repository to GitHub.
2. Open Settings > Pages.
3. Choose Deploy from a branch, select `main` and `/docs`, then Save.
4. After deployment, open the URL shown under Settings > Pages. For a repository named `imagestudio`, it normally has the form `https://YOUR-USERNAME.github.io/imagestudio/`.

Push changes to `docs/index.html` to update the hosted app. No build step is needed.

## Privacy and dependencies

The supplied application processes selected files locally in the browser; it does not implement an image-upload backend. It uses localStorage and IndexedDB for preferences and supported folder handles. Browser storage and permissions are origin-specific: switching from a local file to the hosted site may require reopening folders or importing a saved catalog. The application loads Bootstrap 5.3.3, Bootstrap Icons 1.11.3 and JSZip 3.10.1 from jsDelivr; an internet connection is needed for those dependencies to load reliably. External scripts execute in the page, so review dependency trust before using sensitive images.

## Repository layout

- `docs/index.html`: complete HTML, CSS and JavaScript application.
- `docs/.nojekyll`: serves the static site without Jekyll processing.
- `screenshots/` contains the gallery and editor screenshots.
- `CHANGELOG.md`: repository packaging history.

## License

Image Studio is released under the [MIT License](LICENSE).

Copyright (c) 2026 Chris Hanscom (Veign).
