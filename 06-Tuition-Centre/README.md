# BUS-06 | Tuition centre

Extract the ZIP into a new folder, then open `index.html` in a modern browser with JavaScript enabled. No package installation or build step is required. The fonts, scripts and images are local.

## Classroom walkthrough

Open the home page and use the navy bar to change roles. Keep a walkthrough in one browser tab. These are public demonstration views with fictional records. Never enter real pupil or payment details. There is no sign-in, cloud storage or payment service. Session storage keeps changes on refresh when available. Reset demo restores the original examples. Reloading on another Kuala Lumpur date starts a new sample day.

- **Student** opens the current pupil's classes. Select Mathematics, open Classwork and turn in Fractions at lunch. Select Review as teacher, open the same assignment, choose Review beside Sofia Lim, then enter a mark and feedback. Return to Student and select Progress to see the result. Use the name selector to try another pupil.
- **Teacher** opens all classes. Pick a class, post an announcement in Stream, then publish assignments or reading material under Classwork. Comments appear on the same post in both roles. Review work from To-do and mark attendance by date. The progress view counts late arrivals as attended.
- **Admin** shows trial requests, enrolments, class rosters, teachers, times and monthly fees. Confirm a trial, enrol the student and use View as student to see their classes. Add a new subject under Classes and assign students to it under Students. Tutor and fee edits apply across the groups for that subject. Each class time is independently editable. Open a class to manage its teaching activities.
- **Fees** is a sample month for current enrolments. Filter by student, record a payment and check Student → Progress. Undo payment restores the outstanding balance. This demonstration does not keep financial history when enrolments change.

Entry points include `index.html#student`, `index.html#teacher` and `index.html#admin`. The interactive screens live in `classroom.js` and `classroom.css`. Set `classroomDemo: false` to use the original enquiry-only trial workflow. Adapt the sample pupils and lessons in `seed()` if you replace the example subjects or years.

## Make a client copy

Keep an untouched master folder. Duplicate it for each client. Edit `config.js` in a text editor, preserve the punctuation and quotes, save as UTF-8 and refresh the page. If content disappears, check the browser console for a missing comma or quote. The business, content, prices and imagery are examples. Replace the AI-generated demo visuals and example data with approved client material before publishing.

Set `language` to `"en"` for English or `"ms"` for Bahasa Melayu. Text pairs list English first. Change the English and Malay page labels in `index.html` and `site.js` as needed. Use the `whatsapp` field for an international number with country code and digits only. Enter a public email address in `email` to enable the email button. Leave both fields empty to preview without contacting anyone.

In enquiry-only mode, visitors review and send their own messages in WhatsApp or email. The site does not automatically send messages or store requests. No API keys are needed. Verify the contact details on the customer's device before launch.

## Lessons, fees and trial requests

Use one `subjects` entry per subject. The `fee` is a monthly RM amount. Available icons are sum, letters, atom and book. The illustration uses `assets/learn.webp`. Replace it with another 3:2 landscape illustration or update the filename stem in `illustration`.

Each timetable entry follows the pattern below.

```js
[[3,4], 1, 5, "4:30 – 5:45 pm"]
```

This example offers the second subject to Years 3 and 4 on Friday. Subject numbers start at zero, weekdays run from 1 for Monday through 7 for Sunday. Keep these numbers in sync when reordering subjects. Include at least one class. Update the age range in the introduction, group size, FAQ, location and free trial terms to match the centre.

Check the year and subject filters, the monthly fee and the request summary. Parents can choose a class without entering children's personal details. Enquiry-only mode leaves trial confirmations to the centre. Demo mode includes sample attendance and fee records in the browser. Neither mode collects real payments or connects to a student database.

## Publish

Upload the HTML, CSS and JavaScript files and the entire `assets` folder together to a static host. Keep all filenames and their case unchanged. Everything in the public directory is visible to visitors. Never place passwords or private records here. Contact links need a suitable app or network connection.

The bundled fonts are distributed under the SIL Open Font License. Keep all font licence files under `assets` with your copy.
