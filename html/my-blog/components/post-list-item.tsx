import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PostData } from "@/lib/posts";

export default function PostListItem({ post }: { post: PostData }) {
  return (
    <Link href={`/article/${post.slug}`} className="post-row group relative flex items-start justify-between">
      <span className="mt-1 w-28 shrink-0 text-sm font-bold uppercase leading-[22px] tracking-widest text-muted md:w-36">
        {post.date}
      </span>
      <div className="flex-1 min-w-0 pr-4 md:pr-8 flex flex-col gap-1.5">
        <h3 className="article-list-title truncate text-base font-bold leading-6 text-foreground transition-colors duration-150 group-hover:text-accent group-focus-visible:text-accent md:text-lg md:leading-7">
          {post.title}
        </h3>
        <p className="font-noto-serif-sc line-clamp-1 text-sm leading-[22px] text-muted md:line-clamp-2">
          {post.excerpt}
        </p>
      </div>
      <div className="mt-1 flex shrink-0 items-center gap-2 text-sm font-medium leading-[22px] text-muted">
        <span>{post.readTime}</span>
        <span className="text-accent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity duration-150" aria-hidden="true">
          <ArrowRight size={24} strokeWidth={2} />
        </span>
      </div>
      <span
        className="absolute bottom-0 left-0 h-[var(--divider-size)] w-full bg-foreground/10"
        aria-hidden="true"
      />
    </Link>
  );
}
