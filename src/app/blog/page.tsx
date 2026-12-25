import type { Metadata } from "next";
import { PostList } from "@/components/blog/post-list";
import { SectionHeading } from "@/components/ui/section-heading";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on building with AI, React and Next.js, and career lessons.",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="flex flex-col gap-13">
      <SectionHeading
        as="h1"
        title="Blog"
        intro="Notes on building with AI, React and Next.js, and career lessons from Kathmandu."
      />
      <PostList posts={posts} />
    </div>
  );
}
