# Muhammed Musthafa K P — Portfolio

A responsive React + Vite portfolio with kinetic type, GSAP/ScrollTrigger reveals, Lenis scrolling, Framer Motion transitions, and replaceable local media.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Replace the placeholders

- **Hero portrait:** replace `public/images/portrait-placeholder.svg` with your photo and update `portraitImage` in `src/components/Hero.jsx`.
- **About image:** replace `public/images/about-studio.svg` and keep the same filename, or update the `img` path in `src/components/About.jsx`.
- **Project covers and copy:** replace the files under `public/images/project-*.svg`; edit each project entry in `src/data.js` to use your media, titles, descriptions, year, and credits. For a video preview, add a `video: '/videos/your-film.mp4'` field to that project and put the file under `public/videos/`.
- **Contact details:** update the email and Instagram placeholders in `src/components/Contact.jsx`. The WhatsApp number, link, and prefilled message are already connected.

## Motion and accessibility

GSAP and SplitType animate the actual headings and copy. The hero portrait uses an entrance mask and subtle scroll parallax. Framer Motion powers the loader, project filtering, and detail preview. Scroll smoothing and decorative motion are reduced when the visitor requests reduced motion.
