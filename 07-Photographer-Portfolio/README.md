# BUS-07 | Photographer portfolio

Extract the ZIP into a new folder, then open `index.html` in a modern browser with JavaScript enabled. No package installation or build step is required. The fonts, scripts and images are local.

## Make a client copy

Keep an untouched master folder. Duplicate it for each client. Edit `config.js` in a text editor, preserve the punctuation and quotes, save as UTF-8 and refresh the page. If content disappears, check the browser console for a missing comma or quote. The business, content, prices and imagery are examples. Replace the AI-generated demo visuals and example data with approved client material before publishing.

## Curate the reel

This portfolio is in English. Edit `artist` in `config.js` to set your display name, city, time zone, bio and public email. The clock uses a time zone such as Asia/Kuala_Lumpur. Leave the email empty for a private preview. Contact opens a draft in the visitor’s email app after review. Nothing is sent automatically or saved to a server.

Replace the demo work with photographs you own or can display. Add WebP images to `assets` and put them in exhibition order in `works`. For `assets/portrait.webp`, use `file:"portrait"`. Use at least three entries. Each entry supplies the artwork title, genre, place, year and a useful alt description. Keep titles short. The layout italicises the final word. A horizontal 3:2 frame of around 1600 pixels wide works well.

The reel crops photos to fit different screens. Select the central image to see the complete frame. Adjust `.frame img` in `styles.css` if the phone crop needs to move. Test the adjacent photographs, arrow keys, phone swipe, index grid and full-size view. Escape closes dialogs. Reduced motion follows the viewer’s system setting. The sequence and contact logic live in `reel.js`.

## Publish

Upload the HTML, CSS and JavaScript files and the entire `assets` folder together to a static host. Keep all filenames and their case unchanged. Everything in the public directory is visible to visitors. Never place passwords or private records here. Contact links need a suitable app or network connection.

The bundled fonts are distributed under the SIL Open Font License. Keep all font licence files under `assets` with your copy.
