import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getPosts } from "@/lib/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();

  return [
    { url: site.url },
    { url: `${site.url}/blog` },
    ...posts
      .filter((post) => !post.draft)
      .map((post) => ({
        url: `${site.url}/blog/${post.slug}`,
        lastModified: post.date,
      })),
  ];
}
