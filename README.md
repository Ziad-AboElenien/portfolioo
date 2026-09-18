# Ziad Elsayed Abo Elenien — Portfolio

A personal portfolio built with **Next.js 16**, **Tailwind CSS v4**, **Motion**, and **Magic UI**.

## Features

- Single config file to edit all content: [`src/data/resume.tsx`](./src/data/resume.tsx)
- Light/Dark mode toggle
- Animations with Motion (BlurFade)
- Profile photo with click-to-expand lightbox
- Dedicated CV page with live preview + download
- Project cards with logos
- Responsive design

## Getting Started Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Ziad-AboElenien/portfolioo
   ```

2. Move into the directory:

   ```bash
   cd portfolioo
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the dev server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000).

## Content

All personal information (name, experience, projects, skills, certifications, contact links, CV) lives in [`src/data/resume.tsx`](./src/data/resume.tsx).
Profile photo → `public/ziad.jpeg`. Project logos → `public/*.png`.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create an optimized production build
- `npm run start` — start the production server
- `npm run lint` — run ESLint

## License

Built on top of the [MIT-licensed](https://github.com/dillionverma/portfolio/blob/main/LICENSE.md) Magic UI portfolio template.