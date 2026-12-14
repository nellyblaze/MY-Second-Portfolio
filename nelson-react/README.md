# Nelson — React portfolio

React 19, TypeScript, Tailwind CSS 4 and Vite. The V6 artwork and visual design are retained; custom CSS handles the detailed animation and branding while Tailwind utilities handle shared layout and accessibility.

## Run locally
Use Node.js 22 LTS or newer.

```sh
npm install
npm run dev
```
Open the URL printed by Vite. For a production build run `npm run build`, then `npm run preview`. Deploy the `dist` directory to a static host.

## Customize
- `src/data/profile.ts`: skills, projects and GitHub link. Add project images to `public/` and use their filenames in the project data.
- `src/components/`: navigation, hero, work, about, stack, contact, footer and interactive widgets.
- `src/index.css`: theme, responsive design and animations.
- `public/`: original logo artwork and favicon.

The original portfolio is the only listed project. Its preview is conceptual. No email, CV or LinkedIn URL has been invented. The terminal is a local interactive demo, not a shell.

Dependency installation and browser/build testing were not possible in the generation environment. Run the build locally before deployment.
