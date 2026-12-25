import { readdir } from "node:fs/promises";
import path from "node:path";
import type { ComponentType } from "react";

/** The `metadata` object every file in src/content/posts exports. */
export type PostMetadata = {
  title: string;
  topic: string;
  summary?: string;
  /** ISO date, such as "2027-01-15". Required once a post is published. */
  date?: string;
  draft?: boolean;
};

export type Post = PostMetadata & { slug: string };

type PostModule = { default: ComponentType; metadata: PostMetadata };

const POSTS_DIR = path.join(process.cwd(), "src/content/posts");

/** Drafts can be previewed with `pnpm dev`, but are never part of a build. */
export function isReadable(post: PostMetadata) {
  return !post.draft || process.env.NODE_ENV === "development";
}

export async function getPostSlugs() {
  const files = await readdir(POSTS_DIR);
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export async function loadPost(slug: string): Promise<PostModule | null> {
  const slugs = await getPostSlugs();
  if (!slugs.includes(slug)) return null;
  return import(`@/content/posts/${slug}.mdx`);
}

/** All posts, newest first, with drafts at the end. */
export async function getPosts(): Promise<Post[]> {
  const slugs = await getPostSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const { metadata }: PostModule = await import(
        `@/content/posts/${slug}.mdx`
      );
      return { slug, ...metadata };
    }),
  );
  return posts.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}
