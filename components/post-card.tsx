import Link from "next/link";

export interface PostCardData {
  href: string;
  category: string;
  date: string;
  readingMinutes: number;
  title: string;
  description: string;
}

export function PostCard({ post }: { post: PostCardData }) {
  return (
    <Link href={post.href} className="post-row">
      <span className="post-row-date">{post.date}</span>
      <span className="post-row-main">
        <h3 className="post-row-title">{post.title}</h3>
        <span className="post-row-desc">{post.description}</span>
      </span>
      <span className="post-row-meta">
        <span className="post-row-cat">{post.category}</span>
        <span>{post.readingMinutes} min read</span>
      </span>
    </Link>
  );
}
