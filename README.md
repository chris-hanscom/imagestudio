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

Image Studio opens in your default web browser.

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

Click the **Settings** icon in the top toolbar to open **Library settings**. Here you can choose your **Default export format** (JPEG, PNG, or WebP) and **Default export quality**.

The settings window also provides three options:

- **Download portable catalog backup:** Downloads `image-studio-backup.json` to keep as a separate backup or transfer to another computer.
- **Export JSON settings + catalog:** Saves your catalog and preferences to `image-studio.json`, directly in your main folder when permitted or as a download.
- **Import JSON settings + catalog:** Restores your catalog and preferences from a saved JSON file.

JSON files contain your organization and preferences, not the actual photos or edited image files. Back up your images separately. If you switch browsers or computers, open the corresponding image folder before importing your catalog.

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

## License

Image Studio is open source under the [MIT License](LICENSE).

Copyright © 2026 Chris Hanscom (Veign).
