# Alex Morgan — Portfolio

A responsive, single-page static portfolio for a software developer. Built with semantic HTML, custom CSS, Bootstrap 5, and vanilla JavaScript. No build step, backend, or database is required.

## Run locally

Open `index.html` directly in a browser, or serve the project folder with any local static server. For example, from this folder:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize

- Replace **Alex Morgan**, the introduction, education, stats, contact details, and location in `index.html`.
- Update the sample project titles, descriptions, technology tags, and GitHub URLs in the Projects section.
- Replace `images/profile-placeholder.svg` and `images/project-1.svg` through `images/project-6.svg` with your own images. Keep the corresponding `alt` text meaningful.
- Update the social profile links in the hero, contact section, and footer. Replace the résumé link with your own file.
- Adjust the color tokens near the top of `css/style.css` to change the palette.
- The form validates locally only. A server or form service is required to deliver messages; no data is transmitted or stored by this demo.

Bootstrap, Font Awesome, and Google Fonts are loaded from CDNs, so those enhancements need an internet connection. The page content, styling, and form validation are local files.
