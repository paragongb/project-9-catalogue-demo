# BUS-01 | Company profile

## Open the demo

Extract the ZIP first. Open `index.html` in a modern browser with JavaScript enabled. Everything needed to display the site is in this folder. You can work offline. No package installation or build step is required.

Strata is a fictional demo. The photos are AI-generated, and the company history, statistics, testimonials and project records are illustrative. Replace them with approved material before using this site for a real company.

## Customise a copy

1. Duplicate the folder for each new client. Keep the original as a master.
2. Open `config.js` in a text editor. Change the text inside quotation marks. Keep the commas, brackets and quotation marks in place. Save in UTF-8 and refresh the browser.
3. Set the short brand name, legal name, office, hours and accent colour. Use a bright accent for contrast with the dark button text. Replace `assets/mark.svg` with the client's symbol or change the logo path. The sample symbol has its own orange fill.
4. Edit the headline and introduction. Use two short lines for the headline. The template adds the final full stop. Bilingual fields accept an English and Malay pair or one string for both languages. Set `language` to `"ms"` for Malay by default. Set `showLanguageSwitch` to `false` for a single language.
5. Update the four statistics, company story and services. Each service also appears in the enquiry selector. To hide the testimonial, replace the entire testimonial object with `null` and keep the comma after it.
6. Add your images to `assets/` and enter their relative paths and alternative text. Use wide project images around 1920 × 820 with the subject on the right and a light, quiet area on the left. Choose a 4:3 image for the company story. Keep at least one project. The first project is the opening image.
7. Edit interface labels in `site.js` if needed. Layout and colours are in `styles.css`. The structure is in `index.html`.

## Enable enquiries

Leave `whatsapp` and `email` empty for a private preview. Add either destination or both to enable contact links. Use international digits for WhatsApp, including the country code and omitting the local leading zero. Use a public business address for email. All settings are visible to site visitors. Never add passwords or API keys.

Visitors review their enquiry and open WhatsApp or their email app with a prepared draft. They must send it there. The website has no database or automatic email delivery. WhatsApp needs an internet connection and email drafts need a configured mail app. The company phone and email also appear in the contact section when set.

## Publish and check

Upload `index.html`, `config.js`, `site.js`, `styles.css` and the complete `assets` folder to the public root of a static web host. Preserve file names and capitalisation. Keep a separate backup of the customised folder.

- Check the site on a phone and a desktop in each enabled language.
- Check every project, service and image. Confirm all claims and contact details with the company.
- Review the message draft in each enabled app and confirm its recipient.
- If text disappears after editing, open the browser console and check the reported line of `config.js` for a missing comma or quotation mark.

## Font

DM Sans is bundled locally under the SIL Open Font License. Keep `assets/OFL.txt` with the font when distributing this template.
