# NexShield
**Secure Today, Protect Tomorrow.**

Cybersecurity website built with Node.js, Express, EJS, CSS and vanilla JavaScript.

## Run
```
npm install
npm start
```
Open http://localhost:3001 (set `PORT` to change it).

## Structure
- `app.js`: Express server, serves `/`
- `views/nexshield.ejs`: the single-page site
- `data/content.js`: all editable content (services, projects, articles, contact details)
- `public/css/nexshield.css`, `public/js/nexshield.js`: styles, terminal, navigation, form validation

## Notes
- The contact form validates on the client only. No backend is connected, so nothing is sent yet.
- Security testing is performed only with explicit authorization and within an agreed scope.
