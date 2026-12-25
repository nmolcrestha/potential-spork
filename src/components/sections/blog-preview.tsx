import { PostList } from "@/components/blog/post-list";
import { Section } from "@/components/ui/section";
import { getPosts } from "@/lib/posts";

const PREVIEW_COUNT = 3;

export async function BlogPreview() {
  const posts = await getPosts();

  return (
    <Section
      id="blog"
      title="Blog posts, currently in review"
      intro="The reviewer is me. I have left a lot of comments."
    >
      <PostList posts={posts.slice(0, PREVIEW_COUNT)} />
    </Section>
  );
}
