# PER-03 | Digital business card

Extract the ZIP, open the folder and double-click `index.html` in a modern browser with JavaScript enabled. Fonts, images and scripts are included locally. No package installation or build step is required.

## Customise a copy

Keep a master copy. Open `config.js` in a text editor. Preserve the quotes, commas and brackets, save as UTF-8, then refresh your browser. All sample identities and details are illustrative. The demo artwork was generated with AI. Use approved client information and imagery when publishing.

Enter the public name, role, company, city, email and international phone number. Use digits including country code for WhatsApp. Optional links use full https:// URLs. Empty fields hide the corresponding rows. The sample email uses the reserved example.com domain. Replace the sample text and graphic before distributing a real contact card. The logo is the inline SVG in the studio element of index.html.

Tap the card or QR code button to flip it. The QR code is made locally and stores the contact itself. Save contact downloads the same vCard 3.0 data as a .vcf file. The file and QR include name, company, role, phone, email and website where configured. The social links and WhatsApp shortcut are separate web actions. Keep the fields short for easy scanning. Test the QR code and import on the intended devices after changes.

Add the published HTTPS card address to `publicURL` to share a live link. With a blank address the share action shares the contact text instead. If the browser lacks native sharing, a copy dialog is shown. If clipboard access is unavailable, select and copy the details manually. The card still flips and downloads without hosting.

The background is `assets/foil.webp`. Use an image with a dark left side to keep the text readable. This package includes qrcode-generator 1.4.4 by Kazuhiko Arase under the MIT licence. Keep the QR licence with the encoder.

## Publish

Upload the HTML, CSS, JavaScript files and the assets folder to the public root of a static web host. Keep original filenames and capitalisation. All content in the public files is visible to visitors. Never add passwords or private records. External links and messaging features require suitable apps or connectivity. Retain the included font licences with the font files.

Test the finished version on a phone and a desktop before sharing.
