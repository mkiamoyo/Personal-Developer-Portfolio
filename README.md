# Mari Krisha Iana Amoyo | Personal Developer Portfolio

WebProg Midterm Project (Asia Pacific College). A northern-lights themed personal developer portfolio built as a Single Page Application with React, Vite, and Tailwind CSS, using the APC blue (`#003366`) and gold (`#F2A900`) colors.

**Live site:** https://mkiamoyo.github.io/Personal-Developer-Portfolio/

## Tech Stack

- React + Vite
- Tailwind CSS
- React Router (`react-router-dom`)
- GitHub Pages (deployed with GitHub Actions)

## Features

- Responsive navbar with mobile menu toggle
- Persistent dark / light mode (`useState` + `useEffect` + `localStorage`)
- Projects showcase with category filter, search, and details modal
- Gallery with category filter and keyboard-accessible lightbox
- Contact / Guestbook form with controlled inputs and validation
- Content stored in data arrays and rendered with `.map()`, unique `key` props, and props destructuring
- Mobile-first layout tested on phone, tablet, and desktop

## Pages

- `/` Home (Hero, About, Skills, Projects, Gallery, and Contact previews)
- `/about` About
- `/skills` Skills
- `/projects` Projects
- `/gallery` Gallery
- `/contact` Contact / Guestbook

## Run locally

```bash
npm install
npm run dev      # development
npm run build    # production build
```

## Deployment

Pushing to the `personal-profile` branch triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

## Resources

React, Vite, Tailwind CSS, React Router, react-icons, Google Fonts.

## Note

This project is a WebProg recreation based on my earlier MOBPROG portfolio: https://github.com/mkiamoyo/Personal-Portfolio