import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomeWritings from "./home-writings";
import type { PostData } from "@/lib/posts";

const posts: PostData[] = Array.from({ length: 4 }, (_, index) => ({
  slug: `post-${index + 1}`,
  title: `Post ${index + 1}`,
  date: `2026-07-2${6 - index}`,
  excerpt: `Excerpt ${index + 1}`,
  readTime: `${index + 2} min read`,
  year: "2026",
  color: index === 0 ? "#2563EB" : undefined,
}));

describe("HomeWritings", () => {
  it("renders nothing when there are no posts", () => {
    const { container } = render(<HomeWritings posts={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("links directly to a single post with its date and reading time", () => {
    render(<HomeWritings posts={posts.slice(0, 1)} />);
    const entry = screen.getByRole("link");
    expect(entry).toHaveAttribute("href", "/article/post-1");
    expect(entry).toHaveTextContent("Post 1");
    expect(entry).toHaveTextContent("2026.07.26");
    expect(entry).toHaveTextContent("2 分钟");
    expect(entry).toHaveClass("home-entry");
    expect(entry.querySelector("img")).toBeNull();
  });

  it("uses a single featured card when the only post has a cover", () => {
    render(<HomeWritings posts={[{ ...posts[0], cover: "/photos/cover.webp" }]} />);
    const entry = screen.getByRole("link");
    expect(entry).toHaveClass("home-featured-post--single");
    expect(entry).toHaveAttribute("href", "/article/post-1");
    expect(entry.querySelector("img")).toBeInTheDocument();
    expect(entry).toHaveTextContent("Excerpt 1");
  });

  it("renders one compact row when there are two posts", () => {
    const { container } = render(<HomeWritings posts={posts.slice(0, 2)} />);
    const compact = container.querySelector(".home-writings-items");

    expect(compact).not.toBeNull();
    expect(within(compact as HTMLElement).getByText("Post 2")).toBeVisible();
    expect(within(compact as HTMLElement).queryByText("Post 3")).toBeNull();
  });

  it("keeps the latest post featured and the next three compact", () => {
    const { container } = render(<HomeWritings posts={posts} />);
    const featured = container.querySelector(".home-featured-post");
    const compact = container.querySelector(".home-writings-items");

    expect(within(featured as HTMLElement).getByText("Post 1")).toBeVisible();
    expect(within(compact as HTMLElement).getByText("Post 2")).toBeVisible();
    expect(within(compact as HTMLElement).getByText("Post 3")).toBeVisible();
    expect(within(compact as HTMLElement).getByText("Post 4")).toBeVisible();
    expect(featured).toHaveStyle({
      "--post-card-visual": "#2563EB",
      "--post-card-accent": "var(--accent-color)",
    });
  });
});
