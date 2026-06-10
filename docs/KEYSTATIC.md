# Keystatic CMS

This blog uses [Keystatic](https://keystatic.com/) as a local content editor. Posts and pages are still stored as Markdown files in the repo — there is no separate database.

## Quick start

```bash
pnpm cms
# or: pnpm dev
```

Open the admin UI at **http://127.0.0.1:4321/keystatic**

Keystatic is enabled only during local development (`pnpm dev` / `pnpm cms`). Production builds (`pnpm build`) remain fully static and do not include the CMS routes.

While the CMS is running, the site temporarily uses `trailingSlash: "never"` so `/keystatic` works correctly. Production builds still use `trailingSlash: "always"` for your blog URLs.

## What you can edit

| Section | What it manages |
|---------|-----------------|
| **Posts** | Blog posts in `src/content/posts/` (title, body, tags, category, draft, cover, etc.) |
| **About Page** | `src/content/spec/about.md` |
| **Guestbook Page** | `src/content/spec/guestbook.md` |
| **Tags & Categories** | Preset lists in `src/content/taxonomy.yaml` |

### Notes

- **Tags** are set on each post. The **Tags & Categories** singleton is a reference list of names you use when writing.
- **Friends page** (`src/content/spec/friends.mdx`) contains custom MDX/JSX layout code — edit that file in your IDE, not in Keystatic.
- **Site settings** (navbar, sidebar, theme, profile) live in `src/config/*.ts` and are not managed by Keystatic.

## Creating a post

1. Go to **Posts** → **Create entry**
2. Fill in title, published date, category, tags, and content
3. Save — Keystatic writes a `.md` file to `src/content/posts/`
4. Commit and push to publish

## Images in posts

Images uploaded in the editor are saved to `public/assets/images/posts/` and served from `/assets/images/posts/`.

## Production editing (optional)

By default, Keystatic uses **local storage** (files on disk). For editing on a deployed site, switch to **GitHub storage**:

1. Create a [GitHub OAuth App](https://github.com/settings/applications/new)
   - Callback URL: `https://your-domain.com/api/keystatic/github/oauth/callback`
2. Copy `.env.example` to `.env` and fill in the values
3. Deploy with an SSR-capable host (Cloudflare Pages, Vercel, Netlify) and an Astro adapter

See the [Keystatic + Astro deployment guide](https://keystatic.com/docs/installation-astro#deploying-keystatic--astro).

## References

- [Keystatic documentation](https://keystatic.com/docs)
- [Astro + Keystatic guide](https://docs.astro.build/en/guides/cms/keystatic/)
