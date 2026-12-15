# BUS-03 | Car rental

Extract the ZIP into a new folder, then open `index.html` in a modern browser with JavaScript enabled. No package installation or build step is required. The fonts, scripts and images are local.

## Show the rental system to a client

1. In **Rent a car**, pick the branch and dates, then select **Check availability**. The initial dates show available cars, an existing hire and scheduled maintenance. Choose a busy vehicle to try its next available dates.
2. For a quick example, keep the original dates and choose the Honda Jazz. Add a child seat. The three-day rental is RM405 plus a refundable RM200 deposit.
3. Select **Driver details** and keep the sample name. Submit the request and follow its progress in **My rentals**.
4. Use **View as operator** to approve, then **View as driver** to simulate payment. A request can be cancelled before payment.
5. Switch back to the operator. Select **Hand over keys** and confirm the sample odometer reading. Use **Return vehicle** to record the final reading, see distance travelled and simulate a full deposit refund.
6. Open **Fleet manager** to see the weekly schedule. Scroll sideways on a phone. Select a rental to manage it, use a + to schedule maintenance, or select an existing maintenance block to reopen the dates. **Reservations** supports search and status filters.
7. Choose **Reset demo** to restore the samples. Direct links are `index.html#manage`, `index.html#manage/schedule` and `index.html#rentals`.

This is a client demonstration. Both roles are public. Use fictional names only. No credentials, customer database, licence scans, bank connections, actual bookings or payments are involved. Changes use session storage in one browser tab, falling back to memory if storage is unavailable. The examples refresh when the page is reloaded on another Kuala Lumpur date. Future handovers and returns can be simulated immediately. Completed rentals retain their original dates in the schedule.

## Make a client copy

Keep an untouched master folder. Duplicate it for each client. Edit `config.js` in a text editor, preserve the punctuation and quotes, save as UTF-8 and refresh the page. If content disappears, check the browser console for a missing comma or quote. The business, content, prices and imagery are examples. Replace the AI-generated demo visuals and example data with approved client material before publishing.

Set `language` to `"en"` for English or `"ms"` for Bahasa Melayu. Text pairs list English first. Change the English and Malay page labels in `index.html` and `site.js` as needed. Use the `whatsapp` field for an international number with country code and digits only. Enter a public email address in `email` to enable the email button. Leave both fields empty to preview without contacting anyone.

The interactive version uses `rentalDemo: true`. Set it to `false` for the original enquiry calculator. In enquiry mode, visitors review and send their own drafts in WhatsApp or email. No API keys are needed. Verify contact details before launch.

## Fleet and rates

Each entry in `cars` describes a vehicle, including daily rate in RM, seats, bags, transmission and image. The first car opens by default. Put each vehicle photograph on a white background in `assets`. A 3:2 landscape crop works best. For `assets/compact.webp`, use `image:"compact"`. Keep at least one car in the list.

Edit branch names in `locations`, the pickup and return time in `handover` and the two paragraphs in `terms`. Each car is one unit shared across the branches. Pickup and return use the same branch and time. A request holds the car from pickup up to the return date. Another rental can start on that return date. The demo assumes cars can be transferred between branches with no delay.

The calculator requires a later return date and uses Kuala Lumpur dates. Rental days multiply the sum of the daily car rate and daily extras. Set `extras: []` to remove extras. Each car's `deposit` is charged once in the simulation. Dashboard revenue excludes deposits. Edit the sample records in `initial()` in `rental.js` and the dashboard styling in `rental.css`.

Test the seat filter, blocked dates, extras, language switch and full request workflow before showing a client. The sample schedule does not sync with a live fleet or calculate insurance, fuel or damage fees.

## Publish

Upload the HTML, CSS and JavaScript files and the entire `assets` folder together to a static host. Keep all filenames and their case unchanged. Everything in the public directory is visible to visitors. Never place passwords or private records here. Contact links need a suitable app or network connection.

The bundled fonts are distributed under the SIL Open Font License. Keep all font licence files under `assets` with your copy.
