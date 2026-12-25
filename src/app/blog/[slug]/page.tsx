import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/format-date";
import { getPosts, isReadable, loadPost } from "@/lib/posts";

// Only the posts listed below exist. Anything else is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.filter(isReadable).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await loadPost((await params).slug);
  if (!post) return {};
  return { title: post.metadata.title, description: post.metadata.summary };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await loadPost((await params).slug);
  if (!post || !isReadable(post.metadata)) notFound();

  const { default: Content, metadata } = post;

  return (
    <article className="max-w-170">
      <Link
        href="/blog"
        className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-brand"
      >
        All posts
      </Link>
      <h1 className="mt-4 text-heading font-bold text-balance">
        {metadata.title}
      </h1>
      <p className="mt-4 text-[1.0625rem] text-muted">
        {metadata.topic},{" "}
        {metadata.date ? (
          <time dateTime={metadata.date}>{formatDate(metadata.date)}</time>
        ) : (
          "draft"
        )}
      </p>
      <div className="mt-10">
        <Content />
      </div>
    </article>
  );
}
