# BUS-02 | Homestay website

Extract the ZIP into its own folder and open `index.html` in a current browser with JavaScript enabled. The website works locally, including the gallery and price calculator. Map and messaging links need the appropriate app or internet connection.

Rimba House is a fictional demo. The five images were generated with AI. Replace the property details, rates, policies, logo and photos with the host's approved materials before launch.

## Walk a client through the demo

1. Open **Rooms** for tonight’s availability, or use **Check rooms** to pick dates and filter by room type. Compare capacity and full stay prices. Choose **Next available** to find the next opening of the same duration. Select a room or the entire villa and review the price.
2. Continue to guest details. Keep the sample name, optionally add a note and select **Request booking**. The new reference appears under **My stays**.
3. Select **View as host** and **Approve booking**. Then use **View as guest** to simulate payment. No bank or card details are needed.
4. Switch back with **View as host**. Check the guest in and out. You can simulate these steps even for future dates.
5. In **Host dashboard**, open **Reservations** to search by guest, room or reference and filter by status. In **Calendar**, choose the bedroom, then select a booked night to see its details. Select a free night to block it, then select it again to reopen it. Nights blocked in the configuration stay locked.
6. Use **Reset demo** on the dashboard or in My stays to restore the sample data. You can also start directly at `index.html#host` or `index.html#trips`.

Use fictional data only. The guest and host screens are open to everyone in the demo, with no accounts, server, real inventory, notifications or payment processing. Keep the walkthrough in one tab. The demo uses session storage when available and memory otherwise. It starts fresh on a new day in Kuala Lumpur when reopened. Requested dates are held immediately. Cancelling before payment releases them. Completed stays remain in the history and calendar.

## Set up a property

1. Make a copy of the folder and open `config.js` in a text editor. Keep the punctuation around the values. Save in UTF-8, then refresh your browser.
2. Edit the short name, location, headline, description, bedroom and bathroom counts, maximum guests, arrival and departure times. Set a dark green or other dark colour that works with white lettering. The mark is a light symbol on a transparent background.
3. Use `language: "ms"` to start in Bahasa Melayu or `"en"` for English. Use `bilingual: false` to hide the switch. Text pairs are in English and Malay order. Keep both versions of house rules and the sleeping arrangements consistent.
4. Add images to `assets/` and change their file paths and captions. The first photo fills the opening screen. Use a wide landscape image with space on the left for white type. The second and fourth photos also illustrate the property and location sections. Keep at least two images, ideally five.
5. Edit amenities, frequently asked questions, directions and `mapQuery`. The example opens a village search on Google Maps. To show the actual property, use the correct business name or coordinates and update the directions.
6. Keep `reservationDemo: true` for client walkthroughs. For an enquiry-only website, set it to `false` and enter a host's public WhatsApp number including country code, using digits only. You may also set a public email address. Everything in these files is public. Never store passwords, private booking information or API keys here.

## How prices and availability work

- Each entry in `rooms` represents one physical room. Keep a unique ID for each and reserve the ID `villa` for the entire property. Set names, bed descriptions, guest limits and prices per room. The `photo` number indexes the gallery starting at 0. The demo uses the pool and living area as illustrations for two rooms. Replace them with the client's actual room photos.
- A single room must be free for every night. A room booking blocks that bedroom and the entire-villa option. A villa booking blocks every bedroom. A reservation covers one room or the entire villa.
- Top-level rates apply to the whole villa. All rates are in Malaysian ringgit. Set `standard` for Sunday through Thursday nights and `weekend` for Friday and Saturday nights. Use identical rates for a flat price.
- The calculator counts each night up to, but excluding, checkout. It adds `cleaning` once. Set this to 0 to omit it. A Thursday to Sunday stay at the demo rates costs RM 850 + RM 1,050 + RM 1,050 + RM 80 = RM 3,030.
- Set `minNights` and `guests` to positive whole numbers. The guest selector enforces capacity. Guest count does not change the nightly price. No extra taxes or deposits are calculated.
- Edit the top-level `blocked` array to close the property, or add `blocked` to an individual room entry to close only that room. For a booking from 1 to 3 September 2027, use `blocked: ["2027-09-01", "2027-09-02"],`. Guests can depart on 1 September or arrive on 3 September. Past dates use Kuala Lumpur time.
- In enquiry mode, update the blocked nights and republish after every confirmed change. The calendar has no booking platform connection. Guests can open a prepared message with dates, guest count and price and send it themselves. The host handles availability, terms and payment.

## Publish

Upload `index.html`, both CSS files, all four JavaScript files and the entire `assets` folder to a static host. Preserve file names and case. No build step is needed. The demo screens and sample records are in `reservations.js` and their styling is in `reservations.css`.

Test weekdays and weekends, a blocked night, both languages, guest limits, the map destination and the prepared message recipient before sharing. The site layout is in `styles.css`, interface strings and gallery in `site.js` and calendar logic in `booking.js`.

DM Sans and Newsreader are bundled under the SIL Open Font License. Keep both licence files in the assets folder when distributing the website.
