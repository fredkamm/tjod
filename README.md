# Thomas J. O'Donnell Handyman Services

Static Astro site for [tjodhandyman.com](https://tjodhandyman.com), built for Cloudflare Pages.

## Local development

```sh
npm install
npm run dev
```

The site runs at `http://localhost:4321`. The contact form is visual only for now and does not submit. A Cloudflare Pages Function for it exists at `/api/contact` and is available after deploy (or when running the Pages Functions runtime).

## Photos and logo

Project photos live in `src/assets/images/`, in these folders:

- `additions/`
- `bathroom/`
- `carousel/`
- `decks/`
- `flooring/`
- `kitchen/`
- `walls/`
- `windows/`

Edited photos go in the `cleaned-up/` folder inside each category, for example `kitchen/cleaned-up/`.

The logo is `src/assets/brand/handyman_logo.png`.

All image choices are in `src/data/images.ts`. To swap a photo, change its import and update its `alt` text. The optional `position` value sets the CSS `object-position` used for cropping. Work photos also have a `title` and `caption`.

```ts
import heroMain from '../assets/images/carousel/kitchen_6.webp';

// inside homeImages
heroMain: {
  src: heroMain,
  alt: 'Kitchen interior',
  position: '50% 50%',
},
```

Astro optimizes these images at build time through `astro:assets`. Components display them with `src/components/Photo.astro` and `src/components/Logo.astro`.

## Deploying to Cloudflare Pages

1. Connect this repository to a Cloudflare Pages project.
2. Set the build command to `npm run build` and the output directory to `dist`.
3. Add these environment variables in the Pages project settings:
   - `RESEND_API_KEY`
   - `TURNSTILE_SECRET_KEY`
   - `PUBLIC_TURNSTILE_SITE_KEY`
   - `CONTACT_TO_EMAIL`
   - `PUBLIC_ALLOW_INDEXING`: every page includes a `noindex` tag unless this is set to `true`. Set it to `true` and rebuild when the site is ready for search engines.
4. Verify `tjodhandyman.com` in Resend so the contact form can send from `noreply@tjodhandyman.com`.
5. Point `tjodhandyman.com` at the Pages project.

See `.env.example` for the same variable names used in local configuration.
