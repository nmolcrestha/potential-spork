# Kathmandu, debugged

Anmol Shrestha's portfolio: projects, work history, learning and blog, told as a walk through Kathmandu.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and MDX. Every page is static.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Set `NEXT_PUBLIC_SITE_URL` to the live address when deploying (see `.env.example`).

| Command                                        | What it does                                              |
| ---------------------------------------------- | --------------------------------------------------------- |
| `pnpm build` / `pnpm start`                    | Production build, and serving it                          |
| `pnpm lint` / `pnpm typecheck` / `pnpm format` | Code checks and formatting                                |
| `pnpm illustrations`                           | Redraws `public/illustrations` from `tools/illustrations` |

## Where things live

```
src/
  app/                 Routes: homepage, blog, 404, sitemap
  components/
    ui/                Building blocks: Container, Section, SectionHeading, ButtonLink
    layout/            PageShell, SiteHeader, SiteFooter
    illustrations/     Illustration, FloatingDoodles
    bug-hunt/          The hidden bugs game
    blog/              PostList
    sections/          One file per homepage section
  content/posts/       Blog posts, one MDX file each
  data/                All homepage text and links
  lib/                 Helpers for posts and dates
public/illustrations/  Generated drawings
tools/illustrations/   Code that draws them
```

## Common changes

- **Text, projects, jobs, links:** edit the files in `src/data`.
- **New blog post:** add `src/content/posts/my-post.mdx` starting with:

  ```mdx
  export const metadata = {
    title: "My post",
    topic: "Career",
    summary: "One line for search results.",
    date: "2027-01-15",
  };
  ```

  Add `draft: true` to list a post without publishing it. Drafts open in `pnpm dev` only.

- **Colours and fonts:** the `@theme` block in `src/app/globals.css`.
