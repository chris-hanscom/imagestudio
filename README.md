# Image Studio

**Organize, edit, and process your images right in your browser.**

Image Studio brings an image library, photo editor, and batch-processing tools together in one workspace. Browse your photos, make adjustments, organize collections, and export finished images without installing a photo-editing application or creating an account.

**[Open Image Studio](https://chris-hanscom.github.io/imagestudio/)**

## Getting started

There are two easy ways to use Image Studio:

**Use it online**

Open **[Image Studio](https://chris-hanscom.github.io/imagestudio/)** in your browser and select the images or folder you want to work with.

**Run it from your computer**

1. Download this repository as a ZIP file using **Code → Download ZIP** on GitHub.
2. Extract the ZIP file to a folder on your computer.
3. Open the `docs` folder and double-click `index.html`.

Image Studio opens in your default web browser. You don't need Python, a web server, or any additional setup.

## What you can do

- **Browse and organize:** Open image folders or individual photos, then search, sort, rate, favorite, and tag your images.
- **View image details:** Check dimensions, file information, and supported JPEG camera and date metadata.
- **Find duplicates:** Identify duplicate images and preview files before taking action.
- **Edit photos:** Crop, resize, rotate, flip, fine-tune color and tone, apply looks, and add frames or text.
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

## Managing your image library

### Opening folders and images

Open an entire folder to browse your image collection, or select individual images to work with. Use ratings, favorites, tags, and collections to keep your library organized. Chrome and Edge offer the best experience when working directly with folders.

### Saving and loading your catalog

Image Studio lets you save your catalog as a JSON file so you can return to your organized library later.

1. Open your image folders and organize your images.
2. Export your catalog as a JSON file and save it somewhere easy to find.
3. When returning to Image Studio, import your saved JSON catalog to restore your organization.
4. Reopen your image folders or grant folder access again if prompted by your browser.

Your catalog stores library information, not copies of your images. Keep your original image folders and JSON catalog files backed up separately. Export an updated catalog after making changes to your library that you want to keep.

### Settings and preferences

Image Studio saves preferences in your browser. The downloaded and online versions may maintain separate settings and folder permissions. If you switch browsers or computers, use your saved catalog to restore your library and reopen the associated image folders.

### Saving edited images

Download individual edited images, export multiple images together as a ZIP file, or save directly to a folder when your browser supports it and you have granted permission. Keep backups of original images when saving changes to existing files.

## Browser and privacy notes

Image Studio works with your selected images locally in your browser; it does not upload them to an Image Studio server. For the best folder-access experience, use a recent desktop version of Chrome or Edge. Other browsers may offer different folder access and saving options.

When opened directly from your computer, you can still edit images and download your results. Saving changes directly back into a folder depends on browser support and permissions and may require using the hosted version instead.

An internet connection is needed to load some interface and ZIP-export libraries, including when opening the HTML file from your computer. Browser preferences and folder permissions may be separate between the downloaded and online versions. 

## License

Image Studio is open source under the [MIT License](LICENSE).

Copyright © 2026 Chris Hanscom (Veign).
