# Coquina Leadership — Website

The live website for Coquina Leadership. It's plain HTML, CSS and JavaScript:
nothing to install or build, and Vercel serves it as-is.

## What's here

| File | What it is |
|---|---|
| `index.html` | Home page: hero, Steve & Dan, contact form, Team Model, Our Foundation |
| `team-assessment.html` | The 30-statement Team Assessment |
| `leader-assessment.html` | The 35-statement Leader Assessment (self-rating) |
| `css/styles.css` | All colours, fonts and layout |
| `js/config.js` | **Settings: where form messages go** |
| `js/site.js`, `js/assessment.js` | How the forms and assessments work |
| `images/` | Photos, shell logo and site icons |

## Before launch: one small job

The logo (the Original Shell mark) is already in `images/`: `logo-light.svg` for large spots, `logo-light-small.svg` (heavier lines) for the header and footer, `logo-gold.svg` for light backgrounds, plus favicon and phone-icon PNGs.

### Make the contact form deliver to your inbox
1. Create a free account at **formspree.io** using info@coquinaleadership.com.
2. Click **New form**, name it "Coquina website", and copy the form URL (like `https://formspree.io/f/abcdwxyz`).
3. Open `js/config.js`, paste it between the quotes after `FORM_ENDPOINT:`, and save.

After that:
- Contact form messages arrive in your inbox.
- Every completed assessment sends you the person's name, email and layer scores (and, for the Leader Assessment, their own-words answers).

Until it's set up, the contact form opens the visitor's own email app with their message ready to send to info@coquinaleadership.com, so no inquiry is lost.

## Making changes later
Edit a file on GitHub (or ask Claude), commit, and Vercel updates the live site within about a minute.
