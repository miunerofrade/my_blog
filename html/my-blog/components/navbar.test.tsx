import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import Navbar from "./navbar";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ push: vi.fn() }),
}));
vi.mock("./theme-toggle", () => ({ default: () => null }));

it("unlocks scrolling when an open mobile drawer switches to desktop", async () => {
  const desktop = Object.assign(new EventTarget(), { matches: false });
  const original = window.matchMedia;
  window.matchMedia = (query) =>
    query === "(min-width: 768px)" ? (desktop as unknown as MediaQueryList) : original(query);
  const previous = document.body.style.overflow;
  try {
    const user = userEvent.setup();
    render(<Navbar searchPosts={[]} />);
    await user.click(screen.getByRole("button", { name: "打开导航菜单" }));
    expect(document.body.style.overflow).toBe("hidden");
    act(() => {
      desktop.matches = true;
      desktop.dispatchEvent(new Event("change"));
    });
    await waitFor(() => expect(document.body.style.overflow).toBe(previous));
    expect(screen.getByRole("button", { name: "打开导航菜单" })).toHaveAttribute("aria-expanded", "false");
  } finally {
    window.matchMedia = original;
  }
});
