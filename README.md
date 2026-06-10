# Pentest Journey Blog

> A personal blog documenting my journey toward becoming a **junior penetration tester**.

![Node.js >= 22](https://img.shields.io/badge/node.js-%3E%3D22-brightgreen)
![pnpm >= 9](https://img.shields.io/badge/pnpm-%3E%3D9-blue)
![Astro](https://img.shields.io/badge/Astro-6.4.4-orange)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue)

## 🎯 Purpose

This is my personal blog where I record everything I learn on the road to becoming a junior penetration tester. It's part public notebook, part progress log. Expect:

- **Write-ups** — walkthroughs of CTF challenges and practice machines
- **Notes** — concepts, tools, and techniques in offensive security
- **Resources** — courses, books, labs, and certifications that helped me
- **Reflections** — what worked, what didn't, and what's next

The goal is to learn in public, stay accountable, and hopefully help others walking a similar path.

## 🧰 Tech stack

The site is a static blog built with the [Firefly](https://github.com/CuteLeaf/Firefly) Astro theme (based on [Fuwari](https://github.com/saicaca/fuwari)).

- [Astro](https://astro.build)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org/)

## 🚀 Getting started

### Requirements

- Node.js ≥ 22
- pnpm ≥ 9

### Local development

```bash
# Install pnpm if you don't have it
npm install -g pnpm

# Install dependencies
pnpm install

# Start the dev server (http://localhost:4321)
pnpm dev
```

### Configuration

Edit the files under `src/config/` to customize the blog (site title, profile, sidebar, navbar, etc.). Write posts as Markdown/MDX files in `src/content/posts/`.

### Content editor (Keystatic CMS)

Run `pnpm dev` and open **http://127.0.0.1:4321/keystatic** to create and edit posts, pages, and tag/category presets through a web UI. Content is saved as Markdown files in the repo.

See [docs/KEYSTATIC.md](docs/KEYSTATIC.md) for full usage.

## 🧞 Commands

All commands are run from the project root:

| Command                    | Action                                          |
|:---------------------------|:------------------------------------------------|
| `pnpm install`             | Install dependencies                            |
| `pnpm dev`                 | Start the dev server at `localhost:4321`        |
| `pnpm build`               | Build the site to `./dist/`                     |
| `pnpm preview`             | Preview the built site locally                  |
| `pnpm check`               | Check the code for errors                       |
| `pnpm format`              | Format code with Biome                          |
| `pnpm new-post <filename>` | Create a new post                               |

## 🙏 Credits

Built on the [Firefly](https://github.com/CuteLeaf/Firefly) theme by [CuteLeaf](https://github.com/CuteLeaf), which is based on [Fuwari](https://github.com/saicaca/fuwari) by [saicaca](https://github.com/saicaca).

## 📝 License

This project follows the [MIT license](https://mit-license.org/). See the [LICENSE](./LICENSE) file for details.

- Copyright (c) 2024 [saicaca](https://github.com/saicaca) — [fuwari](https://github.com/saicaca/fuwari)
- Copyright (c) 2025 [CuteLeaf](https://github.com/CuteLeaf) — [Firefly](https://github.com/CuteLeaf/Firefly)
