# Rashidul Islam: personal portfolio

A static website (HTML, CSS, JavaScript). No build step.

## Preview
Double-click `index.html`, or run `python -m http.server` in this folder and open http://localhost:8000.

## Projects
Three AI videos (Rashed Creations) and two tutorials (Rashed TechLab). Each is one `<li class="project">` in `index.html`.

- **Title, description, link:** edit the card's `<h3>`, `<p class="summary">` and `href`. Also update the title in its `aria-label`s and image `alt`.
- **Thumbnail:** AI Videos 01–03 use frames you supplied; the tutorial cards use branded covers, not video frames. To use a real frame, save a 16:9 WebP (1280 × 720) in `assets/images/thumbnails/` and update the card's `src` and `alt`.
- **New card:** copy an existing `<li>` and change the details above.

## Other content
- **Email:** rashidulislamr892@gmail.com. To change it, replace it everywhere in `index.html` and `js/script.js`.
- **Creative journey:** add earlier milestones in `index.html`.
- **About, Expertise, Collaboration:** review the short default text and keep only what is true for you.
- **Site address and sharing image:** edit the commented block in `<head>`.

The contact form uses `mailto:`. It opens the visitor's email app; nothing is sent or stored by the website.

## Deploy to GitHub Pages
1. Create a public repository. Name it `<username>.github.io` for a root address, or any name.
2. Choose **Add file > Upload files** and upload the *contents* of this folder, so `index.html` is at the top level.
3. Open **Settings > Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. Wait a few minutes and open the address shown there.

`.nojekyll` is a hidden file. It is helpful but not required for this site.

Everything in a published site is public, so only add files you want people to see.

## Notes
- No YouTube link: add one only when you have a channel.
- Fonts (Inter, Space Grotesk) are included under the SIL Open Font License; see `assets/fonts/`.

## Business sections (Services, Pricing, Why Me, Process, Reviews)
- **Quote buttons** are normal `mailto:` links that prefill the subject and message. No payment system or backend is used.
- **Services and pricing text:** edit the cards in `index.html`. When you decide on prices, replace "Contact for Pricing" in the Pricing cards.
- **Client reviews:** the section shows a "coming soon" box. Follow the comment in `index.html` to add real reviews, only with the client's permission.
