import Link from "next/link";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import ArticleDropdown from "./article-dropdown";

const post = { title: "测试文章", slug: "test", date: "2026-07-22", year: "2026", excerpt: "摘要" };

function setup() {
  render(
    <ArticleDropdown posts={[post]}>
      <Link href="/article">文章</Link>
    </ArticleDropdown>,
  );
  return screen.getByRole("button", { name: "最近文章" });
}

describe("article dropdown", () => {
  it("keeps the archive link and restores keyboard focus on Escape", async () => {
    const user = userEvent.setup();
    const trigger = setup();
    expect(screen.getByRole("link", { name: "文章" })).toHaveAttribute("href", "/article");
    trigger.focus();
    await user.keyboard("{Enter}{Tab}");
    expect(screen.getByRole("link", { name: "全部文章" })).toHaveFocus();
    expect(screen.getByRole("link", { name: /测试文章/ })).toHaveAttribute("href", "/article/test");
    await user.keyboard("{Escape}");
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("dismisses on outside pointer down", () => {
    const trigger = setup();
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    fireEvent.pointerDown(document.body);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
