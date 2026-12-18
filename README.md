# Ashutosh Lamsal

Research and professional portfolio for [alamsal.com.np](https://alamsal.com.np/). Built with Astro and the Cloudflare adapter. The pages, research feed, BibTeX citation and sitemap are generated at build time. The published site serves its own images and fonts.

## Edit the site

| Change | File |
| --- | --- |
| Name, email, social links, CV URL, citation and career timeline | `src/consts.ts` |
| Introduction, bio, expertise and contact section | `src/pages/index.astro` |
| Project descriptions, study results, methods and code links | `src/projects.ts` |
| Project card and detail page layouts | `src/components/Card.astro` and `src/pages/research/[slug].astro` |
| Navigation, social links and general page metadata | `src/components/Header.astro`, `src/components/Social.astro` and `src/layouts/Site.astro` |
| Typography, spacing, colors and responsive breakpoints | `src/styles/global.css` |
| Portrait and project illustrations | `public/images/` |
| CV download | `public/Ashutosh-Lamsal-CV.pdf` |

The first three items in `src/projects.ts` appear on the homepage. To add a new project, copy an existing entry, choose a unique lowercase slug, and add a landscape image. The archive, filters, project page, next-project links and feed update automatically. Keep existing slugs stable for external links. Set `credit` for each real photograph or figure. Otherwise the detail page labels the graphic as an illustration.

Keep the CV suitable for public distribution. Remove personal phone numbers and referees’ contact information before replacing it. The citation is generated from the publication record in `src/consts.ts`.

## Run locally

Use Node.js 22 or 24 with npm. In the project root run the following commands.

```sh
npm ci
npm run dev
```

Use the URL shown in the terminal. For a production check, stop the development server and run `npm run check`. This builds the project, runs TypeScript, inspects the generated pages and internal links, and performs a Wrangler deployment dry run. For a local Worker preview, run `npm run preview`.

## Deploy through the existing Cloudflare Worker

Review the production settings under **Workers & Pages → your current Worker → Settings → Build**.

| Setting | Value for this repository |
| --- | --- |
| Production branch | `main` |
| Root directory | Repository root |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Wrangler config | `wrangler.json` |
| Worker entry point | `./dist/_worker.js/index.js` |
| Static assets | `./dist` |

The checked-in Worker name is `astro-blog-starter-template`. Keep it aligned with the name shown in the Cloudflare dashboard. Check that **Settings → Domains & Routes** lists `alamsal.com.np` on this Worker. Merging a pull request into the connected production branch triggers the build when Workers Builds is enabled. Look for a successful deployment of the merge commit and check the homepage, CV and a project page at the custom domain. A preview URL may appear on the pull request if preview builds are enabled.

### Rename the GitHub repository

After the first successful deployment, rename the repository in GitHub under **Settings → General → Repository name**. A suitable name is `ashutosh-lamsal-portfolio`. Keep the existing Cloudflare Worker, custom domain and Wrangler name. Update any local HTTPS clone from inside the project directory.

```sh
git remote set-url origin https://github.com/arsonaj27/ashutosh-lamsal-portfolio.git
git remote -v
```

In the existing Worker's build settings, verify that the Git connection resolves to the renamed repository. If it loses access, check the Cloudflare GitHub app's repository access and reconnect the renamed repository to the same Worker. Confirm the next push to the production branch appears in build history. A repository rename alone requires no DNS changes.

To roll back the redesign, revert the merged pull request in GitHub and merge the revert. Check the resulting Cloudflare deployment.

## Sources and assets

- [NCALM's alumni directory](https://ncalm.cive.uh.edu/gses/past-students) supplied the portrait.
- [Kulekhani project](https://github.com/arsonaj27/surface_water_mapping_using_SAR) supplied the reservoir photograph and the full-resolution radar analysis. [The comparison workflow](https://github.com/arsonaj27/surfacewatermapping) documents the monsoon limitation.
- The Himalayan landscape and the other five project covers are AI-generated illustrations. They do not represent site measurements or model output. Use photographs and figures from the corresponding projects when available.
- [The journal's article record](https://civil.pcampus.edu.np/journal/index.php/njce/article/view/4.1-1) gives the publication title and author order.
- DM Sans and Newsreader are served locally with their SIL Open Font Licenses in `public/fonts/`.

## Documentation

- [Cloudflare Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
- [Cloudflare production branches and preview builds](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/)
- [GitHub repository renaming](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository)
