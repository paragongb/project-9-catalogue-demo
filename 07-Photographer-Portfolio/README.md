# Photographer portfolio

Open `index.html` in a modern browser. All fonts, scripts and photographs are local. No build step is required.

## Add a photoshoot

1. Copy the photographs you have permission to publish into `assets/`. WebP and JPEG files work well.
2. In `config.js`, edit the photographer’s name, location, time zone and biography. Leave `email` blank to hide the email link in About.
3. Copy a complete entry in the `collections` list. Separate entries with a comma. Give the new shoot a short title, a category, an introduction and a unique `slug` using lowercase letters, digits and hyphens.
4. List the photos in display order. Use exact filenames including extensions. The first photo becomes the cover. Set its optional `focus` to control how it crops on narrow screens. The photo viewer always shows the entire image.
5. Save, refresh the page and check the collection on desktop and mobile. Empty collections stay hidden.

A sample entry for the collections list follows.

```js
{
  slug: "garden-portraits",
  title: "Garden Portraits",
  category: "Portraits",
  intro: "An afternoon among the orchids in Penang.",
  photos: [
    { file: "garden-01.webp", title: "By the Gate", place: "Penang", year: "2026", focus: "60% center", alt: "A woman in a blue dress beside a garden gate." },
    { file: "garden-02.jpg", title: "Shade", place: "Penang", year: "2026", alt: "A portrait under a canopy of leaves." }
  ]
}
```

## Share the portfolio

Publish `index.html`, `config.js`, `reel.js`, `styles.css` and the entire `assets/` folder together. Keep the font licences in `assets/` with the bundled fonts. Publish again after changing the collections or images.

Open **Collections**, select a shoot and copy the page address to share it. The example above ends in `#collection/garden-portraits`. Keep the slug unchanged so shared links keep working. All published collections and files are public.

Visitors can select any photograph to view it, use the arrow keys or swipe to move between frames, and press Escape to return to the collection.
