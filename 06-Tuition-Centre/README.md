# BUS-06 | Tuition centre

Extract the ZIP into a new folder, then open `index.html` in a modern browser with JavaScript enabled. No package installation or build step is required. The fonts, scripts and images are local.

## Make a client copy

Keep an untouched master folder. Duplicate it for each client. Edit `config.js` in a text editor, preserve the punctuation and quotes, save as UTF-8 and refresh the page. If content disappears, check the browser console for a missing comma or quote. The business, content, prices and imagery are examples. Replace the AI-generated demo visuals and example data with approved client material before publishing.

Set `language` to `"en"` for English or `"ms"` for Bahasa Melayu. Text pairs list English first. Change the English and Malay page labels in `index.html` and `site.js` as needed. Use the `whatsapp` field for an international number with country code and digits only. Enter a public email address in `email` to enable the email button. Leave both fields empty to preview without contacting anyone.

Visitors review and send their own messages in WhatsApp or email. The site does not automatically send messages or store requests. No API keys are needed. Verify the contact details on the customer's device before launch.

## Lessons, fees and trial requests

Use one `subjects` entry per subject. The `fee` is a monthly RM amount. Available icons are sum, letters, atom and book. The illustration uses `assets/learn.webp`. Replace it with another 3:2 landscape illustration or update the filename stem in `illustration`.

Each timetable entry follows the pattern below.

```js
[[3,4], 1, 5, "4:30 – 5:45 pm"]
```

This example offers the second subject to Years 3 and 4 on Friday. Subject numbers start at zero, weekdays run from 1 for Monday through 7 for Sunday. Keep these numbers in sync when reordering subjects. Include at least one class. Update the age range in the introduction, group size, FAQ, location and free trial terms to match the centre.

Check the year and subject filters, the monthly fee and the request summary. Parents can choose a class without entering children's personal details. The centre confirms the first lesson and places manually. There is no student database, fee collection or attendance tracking.

## Publish

Upload the HTML, CSS and JavaScript files and the entire `assets` folder together to a static host. Keep all filenames and their case unchanged. Everything in the public directory is visible to visitors. Never place passwords or private records here. Contact links need a suitable app or network connection.

The bundled fonts are distributed under the SIL Open Font License. Keep all font licence files under `assets` with your copy.
