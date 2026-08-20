# Keystatic CMS

This blog uses [Keystatic](https://keystatic.com/) to edit **all site content and settings** through a web UI. Everything is saved as Markdown or YAML files in the repo — no separate database.

## Quick start

```bash
pnpm cms
# or: pnpm dev
```

Open **http://127.0.0.1:4321/keystatic**

Keystatic runs only during local development (`pnpm dev` / `pnpm cms`). Production builds (`pnpm build`) stay fully static and do not ship CMS routes.

## What you can edit in Keystatic

### Content

| Section | What it manages |
|---------|-----------------|
| **Posts** | Blog posts in `src/content/posts/` |
| **About Page** | `src/content/spec/about.md` |
| **Guestbook Page** | `src/content/spec/guestbook.md` |
| **Tags & Categories** | Preset lists in `src/content/taxonomy.yaml` |

### Site settings (YAML in `src/settings/`)

| Keystatic section | File | Controls |
|-------------------|------|----------|
| **Site Settings** | `site.yaml` | Title, URL, SEO, theme, navbar logo, page toggles, analytics, post layout |
| **Profile** | `profile.yaml` | Avatar, name, bio, social links |
| **Navigation** | `navigation.yaml` | Menu links and search method |
| **Announcement** | `announcement.yaml` | Sidebar/top announcement banner |
| **Background Wallpaper** | `wallpaper.yaml` | Banner images, home text, effects |
| **Sidebar Layout** | `sidebar.yaml` | Widget order and visibility |
| **Gallery** | `gallery.yaml` | Album metadata (photos live in `public/gallery/{id}/`) |
| **Friends** | `friends.yaml` | Friend links, page notes, “apply for link” card info |
| **Music Player** | `music.yaml` | Playlist, volume, Meting/local mode |
| **Sponsor** | `sponsor.yaml` | Sponsor methods and page options |
| **Comments** | `comment.yaml` | Twikoo, Waline, Giscus, etc. |
| **Footer** | `footer.yaml` | Custom HTML footer injection |
| **Font** | `font.yaml` | Enable custom fonts and selection |
| **Effects (Sakura)** | `effects.yaml` | Sakura particle effect |
| **Advertisements** | `ads.yaml` | Sidebar ad slots |
| **Cover Image** | `cover-image.yaml` | Post cover and random API settings |
| **License** | `license.yaml` | Default post license |
| **Expressive Code** | `expressive-code.yaml` | Code block themes and folding |
| **Pio Spine / Live2D** | `pio-spine.yaml`, `pio-live2d.yaml` | Mascot widgets |
| **PlantUML** | `plantuml.yaml` | Diagram server and themes |

### Notes

- **Gallery photos**: Upload images to `public/gallery/{album-id}/` (or use Keystatic image fields where available). Album names and metadata are in **Gallery** settings.
- **Post images**: Uploaded in the post editor → `public/assets/images/posts/`.
- **Friends page layout**: The MDX template stays in code; editable data (links, notes, site card) is in **Friends** settings.
- **UI translations** (button labels, i18n): Still in `src/i18n/languages/en.ts` — not in Keystatic yet.
- **Font catalog** (available font list): Reference data in `src/config/fontConfig.ts`; CMS edits which fonts are enabled/selected.

## Re-sync settings from code (one-time migration)

If you change defaults in TypeScript and want to regenerate YAML:

```bash
npx tsx scripts/migrate-config-to-yaml.mjs
```

(This reads the old inline values only if you temporarily restore them — normally you edit YAML via Keystatic.)

## Production editing (optional)

For editing on a deployed site, switch Keystatic to **GitHub storage**:

1. Create a [GitHub OAuth App](https://github.com/settings/applications/new)
2. Copy `.env.example` to `.env` and fill in values
3. Deploy with SSR (Node/Cloudflare/Vercel) and enable Keystatic in production

See [Keystatic + Astro deployment](https://keystatic.com/docs/installation-astro#deploying-keystatic--astro).

## References

- [Keystatic documentation](https://keystatic.com/docs)
- [Astro + Keystatic guide](https://docs.astro.build/en/guides/cms/keystatic/)
