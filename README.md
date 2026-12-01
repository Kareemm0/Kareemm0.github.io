# Kareem Mohamed — Personal Portfolio Website

Modern, production-ready developer portfolio for **Kareem Mohamed (Mobile Application Developer — Flutter | Native Android | iOS)**, built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS (Dark-first with persistent Light/Dark theme toggle)
- **Motion:** Framer Motion
- **Icons:** Lucide React

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

3. **Run a production build locally:**
   ```bash
   npm run build
   npm run start
   ```

---

## Adding or Updating Content

All personal info, skills, experience timeline entries, projects, and videos/articles live in a single strongly typed file:

- `src/data/portfolio.ts`

### Adding a New Project
1. Drop any screenshots into `public/images/apps/<app-name>/`.
2. Append a new `ProjectItem` object to the `projects` array in `src/data/portfolio.ts`.
3. Set `featured: true` for flagship placement, `techOrgProject: true` for Tech Org collaborations, or leave both `false` to display automatically in the filterable archive.

### Adding a New Video or Article
1. Append a `ContentInsightItem` to `videosAndArticles` in `src/data/portfolio.ts`.
2. Set `type: "video"` or `type: "article"`.
3. Provide `externalUrl` (YouTube, Medium, LinkedIn, Google Drive) **or** `articleBody` to open directly inside the built-in Article Reader modal.

### Updating Your CV
Replace `public/cv/Kareem_Mohamed_CV.pdf` with your updated PDF (keeping the same filename) and all **Download CV** buttons across the site will serve the new file automatically.

---

## Deploying to Vercel

1. Push this repository to GitHub (`https://github.com/Kareemm0/...`).
2. Visit [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the default Next.js settings (`Build Command: next build`, `Output Directory: .next`) and click **Deploy**.
4. *(Optional)* Update `metadataBase` and `baseUrl` in `src/app/layout.tsx`, `src/app/sitemap.ts`, and `src/app/robots.ts` once your custom domain or final `.vercel.app` URL is assigned.
