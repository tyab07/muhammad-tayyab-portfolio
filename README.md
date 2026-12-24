# Muhammad Tayyab — portfolio

This Astro site generates a homepage and five project pages. All page content and icons are rendered at build time. JavaScript handles theme persistence, mobile navigation, active links and copying the email address.

## Local use

Use Node.js 24 and run `npm ci`, then `npm run dev`. For a production preview, run `npm run build` followed by `npm run preview`.

## Publishing and search

Deploy from the project root with `npm run build` and publish the `dist/` directory at the root of the domain. Set the build environment variable `SITE_URL` to the public HTTPS origin, including the scheme. Use the preferred custom domain if you have one. The config also recognizes production domains supplied by Vercel, Netlify and Cloudflare Pages.

The build uses this origin for canonical URLs, Open Graph previews, structured data, and the XML sitemap. Without a domain the site still works locally and omits the origin-dependent fields. After deployment, check `/robots.txt` and `/sitemap-index.xml` on the live site. Verify domain ownership in Google Search Console and submit the sitemap there.

## Editing

- Edit the projects, roles and profile links in `src/data.ts`.
- Edit the introduction and availability in `src/pages/index.astro` and the footer in `src/components/Layout.astro`.
- The résumé is the unchanged [PDF from the public résumé repository](https://github.com/tyab07/resume_10-2026/blob/main/public/Muhammad_Tayyab_Resume_2026.pdf). Replace `public/Muhammad-Tayyab-Resume.pdf` to update the download.
- The project previews are CSS illustrations of the workflows. They link to the full project write-ups.
- UI sources include [GitHub Clipboard Copy](https://github.com/github/clipboard-copy-element), [Lucide](https://github.com/lucide-icons/lucide) and [Simple Icons](https://github.com/simple-icons/simple-icons). Fontsource packages provide locally served Inter and IBM Plex Mono.
