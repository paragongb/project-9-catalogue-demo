# BUS-04 | Car dealer

Extract the ZIP into a new folder, then open `index.html` in a modern browser with JavaScript enabled. No package installation or build step is required. The fonts, scripts and images are local.

## Make a client copy

Keep an untouched master folder. Duplicate it for each client. Edit `config.js` in a text editor, preserve the punctuation and quotes, save as UTF-8 and refresh the page. If content disappears, check the browser console for a missing comma or quote. The business, content, prices and imagery are examples. Replace the AI-generated demo visuals and example data with approved client material before publishing.

Set `language` to `"en"` for English or `"ms"` for Bahasa Melayu. Text pairs list English first. Change the English and Malay page labels in `index.html` and `site.js` as needed. Use the `whatsapp` field for an international number with country code and digits only. Enter a public email address in `email` to enable the email button. Leave both fields empty to preview without contacting anyone.

Visitors review and send their own messages in WhatsApp or email. The site does not automatically send messages or store requests. No API keys are needed. Verify the contact details on the customer's device before launch.

## Inventory and estimates

Add or remove entries in `cars`. Give each car a distinct permanent `id` so that saved choices keep pointing at the same vehicle. Keep at least one listing. Set prices in RM and odometer values in kilometres as numbers without thousands separators. Use a 3:2 WebP photo in `assets`. For example, use `image:"roadster"` for `assets/roadster.webp`. Demo car images are illustrations and may differ from actual models.

Make and body filters follow the inventory automatically. The maximum price control rounds the inventory maximum up to the next RM 1,000. Saved vehicles use this browser’s local storage, falling back to memory if storage is blocked. They do not sync across devices.

The optional payment calculator uses the displayed price less the deposit, with equal monthly instalments on a reducing balance. It divides the assumed annual percentage by 1,200 to get the monthly rate and uses 12 payments per year. Zero interest divides the principal evenly. Fees and insurance are excluded. Edit the three example assumptions in `config.js`. Estimates are illustrative. The template has no lender integration.

Test a saved car, a filter with no matching results and the reset button. Check the stock reference in a test-drive draft. The dealership confirms appointments manually.

## Publish

Upload the HTML, CSS and JavaScript files and the entire `assets` folder together to a static host. Keep all filenames and their case unchanged. Everything in the public directory is visible to visitors. Never place passwords or private records here. Contact links need a suitable app or network connection.

The bundled fonts are distributed under the SIL Open Font License. Keep all font licence files under `assets` with your copy.
