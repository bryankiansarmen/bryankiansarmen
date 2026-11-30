# Portfolio

Run `npm ci`, then `npm run dev` to use the checked-in public fixture. Run `npm run lint`, `npm test`, and `npm run build` before release. Node 24 is the intended build runtime.

## Set up publishing

1. The standalone Studio lives in the sibling folder `../studio-portfolio` and targets Portfolio (`rvu0lzko`), dataset `production`. From that folder, run `npm ci` and `npm run dev`. Use the Sanity CLI from that folder to deploy the schema or host the Studio.
2. Review the public fixture against the local master résumé. Run `node scripts/seed.mjs` with `SANITY_PROJECT_ID`, `SANITY_DATASET`, and a temporary `SANITY_WRITE_TOKEN`. The seed creates the singleton if it is missing. Revoke the temporary token after checking the content in Studio.
3. For a local CMS-backed build, copy `.env.example` to `.env.local`, set the read-only token, and run `npm run build`. Set `SANITY_PROJECT_ID`, `SANITY_DATASET`, and `SANITY_READ_TOKEN` in the existing Vercel project. Use a read-only token. Keep `VITE_WEB3FORMS_ACCESS_KEY` configured for the existing contact form. Verify an Astro preview before production promotion.
4. After the migration is live, create a Vercel Deploy Hook targeting the production branch. In Sanity, create a POST webhook for create, update, and delete, with drafts disabled and the GROQ filter `before()._id == "portfolio" || after()._id == "portfolio"`. Store the hook URL only in Sanity. Publish an approved edit and confirm the Vercel deployment from the same Git revision.

## Editing and recovery

Edit the Portfolio content document in Studio and click Publish. A public PDF is optional. Upload only an approved PDF, then publish it to generate `/resume.pdf`. Keep the private master résumé outside Sanity and source control. The certifications section appears when it has published entries.

If a build fails, review the deployment log, correct the content or configuration, and publish again. The previous successful deployment keeps serving. For a bad live edit, restore the previous content and publish. For a broken release, roll back in Vercel, then verify a fix in preview before promoting it.
