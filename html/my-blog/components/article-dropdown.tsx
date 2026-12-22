"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { PostData } from "@/lib/posts";
import "./article-dropdown.css";

export function RecentArticles({ posts, onNavigate }: {
  posts: PostData[];
  onNavigate: () => void;
}) {
  return (
    <section className="recent-articles" aria-label="最近写下">
      <div className="recent-heading">
        <span>最近写下</span>
        <Link href="/article" onClick={onNavigate}>
          全部文章 <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      {posts.map((post, index) => (
        <Link key={post.slug} href={`/article/${post.slug}`} className="recent-entry" onClick={onNavigate}>
          <strong>{post.title}</strong>
          {index === 0 && post.excerpt && <span className="recent-excerpt">{post.excerpt}</span>}
          <span className="recent-meta">
            <time dateTime={post.date}>{post.date.replaceAll("-", ".")}</time>
            {post.readTime && <span> · {post.readTime.replace(" min read", " 分钟")}</span>}
          </span>
        </Link>
      ))}
    </section>
  );
}

export default function ArticleDropdown({ posts, children }: {
  posts: PostData[];
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function close() {
    clearTimeout(timer.current);
    setOpen(false);
  }

  useEffect(() => {
    function outside(event: Event) {
      if (!root.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (root.current?.querySelector(".recent-articles :focus")) trigger.current?.focus();
      close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", close);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", close);
    };
  }, []);

  return (
    <div
      className="article-dropdown"
      ref={root}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setOpen(true), 160);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        clearTimeout(timer.current);
        if (!root.current?.querySelector(".recent-articles :focus")) {
          timer.current = setTimeout(close, 180);
        }
      }}
      onClick={(event) => {
        if ((event.target as Element).closest("a")) close();
      }}
    >
      {children}
      <button
        ref={trigger}
        type="button"
        className="article-toggle"
        aria-label="最近文章"
        aria-expanded={open}
        aria-controls="article-preview"
        onClick={() => {
          clearTimeout(timer.current);
          setOpen(!open);
        }}
      >
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      <div id="article-preview" hidden={!open}>
        <RecentArticles posts={posts} onNavigate={close} />
      </div>
    </div>
  );
}
