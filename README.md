# Richie | Product portfolio

Buildless HTML/CSS portfolio. Main projects: PinPawint, …again…again…again, Nomi.

## Preview
Run `python3 -m http.server 4173` in this folder, then visit http://localhost:4173.

## Edit
- Edit copy in `build.py`, then run `python3 build.py` to regenerate the four HTML pages.
- Edit visual styles in `assets/style.css`.
- Conceptual diagrams are explicitly labelled. Replace or supplement them with actual product screenshots when available; include useful alt text.
- Proposed validation steps are not completed work. Confirm the reflection wording reflects Richie's own views before using it in interviews.
- No fabricated metrics, clinical endorsements, or public-release claims. WhatsApp uses the number supplied in the CV, as requested.

## Vercel
Import this directory as a GitHub repository in Vercel. Framework preset: Other. Root directory: repository root (or `portfolio` if importing a parent repository). Leave the build command unset and use `public` as output directory. The generated public/ folder is committed, so Python is not required on Vercel. vercel.json already sets the output directory.

Alternatively, run `vercel` from this folder after authenticating with your own Vercel account. Inspect the preview, then run `vercel --prod`.

GitHub-linked projects redeploy when changes are pushed to the production branch.

## Content scope
Based on the supplied portfolio brief and CV. Reflection text is an editorial draft; no undocumented interviews, tests, adoption, or results are represented as completed. CV download is omitted until a public-safe version is ready. Contact links are email, WhatsApp, Instagram, and LinkedIn. Instagram is linked to @eduardorichie_. No backend, analytics, cookies, or third-party font requests.

## Tomorrow: edit and publish

1. Open `Richie-Portfolio.code-workspace` in VS Code.
2. Edit project copy in `build.py`; edit appearance in `assets/style.css`.
3. Run the VS Code build task (Cmd+Shift+B), or `python3 build.py`. This regenerates pages and refreshes `public/`.
4. Preview at http://127.0.0.1:4173 using the Preview portfolio task if the current server is stopped.
5. Review changes in Source Control, commit, and push once GitHub is connected.
6. Once the Vercel project is linked to that repository, pushes to main trigger deployment. Until then, upload an updated deployment ZIP to the existing Vercel project.

Do not edit files in public/ directly: they are generated.

Deployment project name: eduardo-richie-portfolio.
Production site: https://eduardo-richie-portfolio.vercel.app/
GitHub repository: https://github.com/eduardorichie22/eduardo-richie-portfolio
The repository is connected to Vercel. Push changes to main to deploy the generated public/ directory.
