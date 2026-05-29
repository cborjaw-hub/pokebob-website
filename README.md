# Pokebob Website

A public-ready React + Vite + Tailwind CSS website for the Pokebob personal brand.

## Where To Put Your Images

Add your real images inside:

`public/images/`

Use these exact file names:

- `pokebob-logo.png` - your main Pokebob logo.
- `pokebob-logo-transparent.png` - generated transparent-background logo used by the website.
- `pokebob-logo-cropped.png` - cropped transparent logo used in the top navigation.
- `pokebob-cover.png` - your website cover / hero image.
- `pokebob-card-feature.jpg` - optional featured card, product, or box opening image.
- `pokebob-profile.jpg` - creator profile image used in the home page feature card.

The website already points to those locations, so no code change is needed after you add the files.

## Files You Will Most Likely Edit

- `src/App.jsx` - website text, social links, sections, and placeholder content cards.
- `src/styles.css` - Tailwind component styles and visual polish.
- `public/images/` - your logo and cover images.
- `public/videos/` - your featured website video.
- `index.html` - SEO title, description, and social sharing image.

## Update Social Links

Open `src/App.jsx` and edit this block near the top:

```js
const socials = {
  youtube: 'https://www.youtube.com/@pokebob6',
  instagram: 'https://www.instagram.com/pokebob6',
  tiktok: 'https://www.tiktok.com/@pokebob6',
  facebook: 'https://www.facebook.com/profile.php?id=61573338998793',
  xhs: 'https://www.xiaohongshu.com/search_result?keyword=Pokebob6',
  whatsapp: 'https://wa.me/601128770158',
};
```

Replace the placeholders with your real social links and WhatsApp. For 小红书, use your exact profile URL when you have it.

## Run Locally

Install dependencies:

```bash
npm install
```

Start the local website:

```bash
npm run dev
```

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Build For Deployment

Create the production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The final website output is created in:

```text
dist/
```

## Deploy To Vercel

1. Push this project to a GitHub repository.
2. Go to [Vercel](https://vercel.com/).
3. Click **Add New Project**.
4. Import your GitHub repository.
5. Vercel should detect Vite automatically.
6. Confirm these settings:
   - Build command: `npm run build`
   - Output directory: `dist`
7. Click **Deploy**.
8. Vercel will give you a public URL like `https://your-project.vercel.app`.

This repo includes `vercel.json` with the correct Vite deployment settings.

## Deploy To Netlify

1. Push this project to a GitHub repository.
2. Go to [Netlify](https://www.netlify.com/).
3. Click **Add new site**.
4. Import your GitHub repository.
5. Confirm these settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click **Deploy site**.
7. Netlify will give you a public URL like `https://your-site.netlify.app`.

This repo includes `netlify.toml` with the correct Vite deployment settings.

## Connect A Custom Domain Later

### Vercel

1. Open your project in Vercel.
2. Go to **Settings** → **Domains**.
3. Add your domain, for example `pokebob.com`.
4. Vercel will show DNS records to add at your domain provider.
5. Add the records, then wait for verification.

### Netlify

1. Open your site in Netlify.
2. Go to **Domain management**.
3. Add your custom domain.
4. Netlify will show DNS records to add at your domain provider.
5. Add the records, then wait for verification.

## Notes

Pokémon is owned by Nintendo, Game Freak, Creatures, and The Pokémon Company. This website includes a footer disclaimer saying Pokebob is a fan content brand and is not affiliated with those companies.
