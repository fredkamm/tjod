# Thomas J. O'Donnell Handyman Services

Static Astro site for [tjodhandyman.com](https://tjodhandyman.com), built for Cloudflare Pages.

## Local development

```sh
npm install
npm run dev
```

The site runs at `http://localhost:4321`. The contact form posts to `/api/contact`, which is a Cloudflare Pages Function and is available after deploy (or when running the Pages Functions runtime).

## Adding photos

Place project photos in `src/assets/images/` using the matching category folder:

- `kitchens/`
- `bathrooms/`
- `basements/`
- `carpentry/`
- `exterior/`
- `general/`

Astro optimizes images imported from `src/assets` at build time through `astro:assets`. Import a photo in a page or component like this:

```astro
---
import { Image } from 'astro:assets';
import kitchenPhoto from '../assets/images/kitchens/example.jpg';
---

<Image src={kitchenPhoto} alt="Finished kitchen remodel" />
```

Logo files belong in `src/assets/brand/` as `tjod-logo-transparent.png` and `tjod-logo-white.png`.

## Deploying to Cloudflare Pages

1. Connect this repository to a Cloudflare Pages project.
2. Set the build command to `npm run build` and the output directory to `dist`.
3. Add these environment variables in the Pages project settings:
   - `RESEND_API_KEY`
   - `TURNSTILE_SECRET_KEY`
   - `PUBLIC_TURNSTILE_SITE_KEY`
   - `CONTACT_TO_EMAIL`
4. Verify `tjodhandyman.com` in Resend so the contact form can send from `noreply@tjodhandyman.com`.
5. Point `tjodhandyman.com` at the Pages project.

See `.env.example` for the same variable names used in local configuration.
