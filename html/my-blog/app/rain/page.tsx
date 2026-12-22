import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import RainCloud from "@/components/rain-cloud";
import { parseRain } from "@/lib/rain";
import "./rain.css";

export const metadata: Metadata = {
  title: "阵雨 | Miunerofrade",
  description: "一些没写成文章的念头。",
};

export default function RainPage() {
  const entries = parseRain(readFileSync(path.join(process.cwd(), "content/rain.md"), "utf8"));

  return (
    <div className="rain-page">
      <header className="rain-header">
        <div>
          <h1>阵雨<span className="text-accent">.</span></h1>
          <p>一些没写成文章的念头。</p>
        </div>
        <RainCloud />
      </header>
      {entries.length === 0 ? (
        <div className="rain-empty">
          <svg viewBox="0 0 160 76" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
            <path d="M80 6q-13 17 0 18Q93 23 80 6Z" fill="var(--accent-color)" stroke="none" />
            <ellipse cx="80" cy="49" rx="23" ry="5" />
            <path d="M48 40c-45 12 15 23 59 18m5-19c25 4 25 12 8 16M29 38c-45 14 4 32 56 30m13-1c52-3 71-20 41-28" />
          </svg>
          <p>还没下雨。</p>
        </div>
      ) : (
        <ol className="rain-list" aria-label="阵雨时间线">
          {entries.map(({ date, body }, index) => (
            <li key={index}>
              <time dateTime={date}>
                {date.slice(0, 10).replaceAll("-", ".")}
                <span>{date.slice(11)}</span>
              </time>
              <div className="rain-body prose prose-neutral dark:prose-invert">
                <MDXRemote source={body} options={{ mdxOptions: { format: "md" } }} />
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
