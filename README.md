# RE.ZUME – Resume Builder

A multi-page website for creating a professional resume quickly. Built with plain HTML, CSS and JavaScript. No frameworks, no build step, no server.

## How to run

1. Unzip the folder and keep the files together (the `img` folder must sit next to the HTML files).
2. Open `index.html` in any modern browser.

An internet connection is only needed to load the Itim font from Google Fonts. Without it the site falls back to system fonts.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Landing page: hero, features, About Us, Vision, Mission, Core Values, call to action, footer |
| `create.html` | Resume builder. Step 1 shows the intro and personal information form |
| `create.html?s=2` to `?s=8` | Steps 2 to 8 (same file, different step) |
| `templates.html` | Choose a resume design (Classic, Modern, Minimal) |
| `preview.html` | Finished resume, template switcher, Download PDF |
| `about.html` | About Us, Vision, Mission, Core Values |

### Builder steps

1. Personal Information
2. Professional Summary
3. Educational Background
4. Work Experience
5. Skills
6. Certifications and Achievements
7. Projects and Activities
8. References (optional)

## Project structure

```
index.html
create.html
templates.html
preview.html
about.html
style.css      all styling (layout, builder, resume templates, print rules)
script.js      navigation/footer, builder steps, validation, resume rendering
img/           mascot, testimonial photo, blog photos, customer logos
README.md
```

## How it works

- **Shared navigation and footer** are inserted by `script.js` into `<div id="nav">` and `<div id="foot">`. Edit them once in `script.js` to change every page.
- **Builder:** the steps are defined in the `STEPS` array in `script.js`. To add or rename a field, edit that array.
- **Saving:** answers are stored in the browser's `localStorage` under the key `rezume` as you type. Nothing is uploaded anywhere. To start over, clear the site's data in your browser or run `localStorage.removeItem('rezume')` in the console.
- **Validation:** step 1 requires a first name, last name, valid phone number, valid email and an address.
- **Templates:** the three designs are CSS classes (`.t-classic`, `.t-modern`, `.t-minimal`) in `style.css`, rendered by the `resume()` function in `script.js`.
- **PDF download:** the button calls `window.print()`. In the print dialog choose "Save as PDF". Print styles hide the navigation, footer and buttons.

## Customizing

- **Colors:** change the variables at the top of `style.css` (`--pink`, `--rose`, `--bg`, `--dark`).
- **Images:** replace the files in `img/` with your own, keeping the same names.
- **Add a template:** add a CSS class in `style.css` and an entry in the `TPL` array in `script.js`.
- **Add a field:** add it to `blank()` and to the relevant step in `STEPS` in `script.js`, then show it in `resume()`.

## Known limitations

- The stats beside "About Us" (8 steps, 3 templates, 1 click) are added content. Edit them in `index.html` and `about.html`.
- The "Contact us" link jumps to a short contact note on the About page. Add a real email or form there.
- The Download PDF button depends on the browser's print dialog.
- Data lives in one browser on one device. There are no accounts.
