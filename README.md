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
Import this directory as a GitHub repository in Vercel. Framework preset: Other. Root directory: repository root (or `portfolio` if importing a parent repository). Leave the build command unset and use `.` as output directory. The generated HTML is committed, so Python is not required on Vercel.

Alternatively, run `vercel` from this folder after authenticating with your own Vercel account. Inspect the preview, then run `vercel --prod`.

GitHub-linked projects redeploy when changes are pushed to the production branch.

## Content scope
Based on the supplied portfolio brief and CV. Reflection text is an editorial draft; no undocumented interviews, tests, adoption, or results are represented as completed. CV download is omitted until a public-safe version is ready. Contact links are email, WhatsApp, Instagram, and LinkedIn. Instagram is linked to @eduardorichie_. No backend, analytics, cookies, or third-party font requests.
