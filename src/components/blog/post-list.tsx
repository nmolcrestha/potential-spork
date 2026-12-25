import Link from "next/link";
import { formatDate } from "@/lib/format-date";
import { isReadable, type Post } from "@/lib/posts";

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map((post) => (
        <li
          key={post.slug}
          className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-5.5"
        >
          <span className="text-[1.375rem]/snug font-semibold text-pretty">
            {isReadable(post) ? (
              <Link
                href={`/blog/${post.slug}`}
                className="transition-colors hover:text-brand"
              >
                {post.title}
              </Link>
            ) : (
              post.title
            )}
          </span>
          <span className="text-[1.0625rem] text-muted">
            {post.topic},{" "}
            {post.draft || !post.date ? "draft" : formatDate(post.date)}
          </span>
        </li>
      ))}
    </ul>
  );
}
