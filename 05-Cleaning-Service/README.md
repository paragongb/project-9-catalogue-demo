# BUS-05 | Neatday cleaning service

Extract the ZIP into its own folder. Open `index.html` in a modern browser with JavaScript enabled. The demo uses local fonts, photos and scripts. No build step is required.

## Prepare a client copy

1. Duplicate the folder and keep the original master. Edit `config.js` in a text editor. Preserve the quotation marks, commas and brackets. Save as UTF-8 and refresh the page.
2. Replace the sample company name, hours, service areas, descriptions, FAQ and rates. Text pairs use English first and Bahasa Melayu second. Set `language` to `"ms"` to open in Malay. Interface text lives in `index.html`, `site.js` and `utilities.js`. Adjust the palette in `styles.css`.
3. Add the business WhatsApp number in international digits, including the country code. Set `email` to a public enquiry address if desired. Leave both blank for a preview with no outgoing links. Never store credentials or customer data in the site files.
4. Replace the AI-generated demonstration images with approved material, particularly genuine before-and-after work. The template uses a 4:5 portrait named `assets/hero.webp` and two square files named `assets/before.webp` and `assets/after.webp`. Use the same angle and framing for both comparison photos. If you use alternative names, update the filename stems in the config.
5. Upload the HTML, CSS, JavaScript and entire assets folder to the public root of a static host. Keep file names and case unchanged. Keep the SIL Open Font License in `assets/OFL.txt` with DM Sans.

## Prices and enquiries

The calculator uses the selected package rate for the chosen home size, plus each selected extra once. Each package needs one rate in Malaysian ringgit per size in the same order. Use positive numbers without the RM prefix. The opening price badge uses the lowest configured base rate.

For example, the demo deep clean for 801–1,200 square feet costs RM 250. Adding the fridge for RM 35 and balcony for RM 25 gives RM 310 per visit. No automatic taxes or travel fees apply. Update the FAQ if your largest size or service policy changes.

Keep at least one package, size, area and time slot. Set `extras` to an empty array to remove optional services. The first eligible date is tomorrow in Kuala Lumpur. All weekdays are selectable. If the business has closed days, confirm dates manually or customise the schedule in `site.js`.

The guest reviews a request and chooses WhatsApp or email. They send it in the external app. The website does not store submissions, check live availability, collect payment or reserve slots. Confirm the final price and appointment directly.

Before launch, test the slider on a phone, check every package and rate, and review the draft recipient, selected date, extras and price in each enabled messaging app.
