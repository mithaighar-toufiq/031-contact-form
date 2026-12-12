# #31 Contact Form — Beginner

A contact form with full client-side validation and a saved-submissions inbox.

## Features
- Validation for name, email, optional phone, subject category and message (min 10 chars) with inline errors
- Live character count (1000 max)
- Subject categories dropdown
- Submissions saved to localStorage, listed newest-first, deletable, with success state

## How to run
Open `index.html` in any browser (double-click works, `file://` is fine). No internet, build step or server needed.

## Tech
Single self-contained HTML file: inline CSS and vanilla JavaScript, localStorage for data. No CDN, fonts, images or APIs.

## Limitations
Nothing is emailed or sent to a server; submissions live only in this browser's localStorage and clearing site data deletes them.

Built by MITHAIGHAR TOUFIQ
