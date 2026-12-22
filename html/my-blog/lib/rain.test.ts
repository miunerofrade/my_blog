import { expect, it } from "vitest";
import { parseRain } from "./rain";

it("leaves the commented writing template unpublished", () => {
  expect(parseRain("<!--\n## 2026-12-22 10:00\n示例\n-->")).toEqual([]);
});

it("sorts local wall times and preserves multiple paragraphs and photos", () => {
  expect(parseRain("## 2026-12-22 08:09\r\n早\r\n\r\n## 2026-12-22 21:05\n晚\n\n![雨](/rain/a.jpg)")).toEqual([
    { date: "2026-12-22T21:05", body: "晚\n\n![雨](/rain/a.jpg)" },
    { date: "2026-12-22T08:09", body: "早" },
  ]);
});

it.each(["2026-02-30 09:00", "2026-01-01 25:61", "今天"])("flags invalid dates: %s", (date) => {
  expect(() => parseRain(`## ${date}\n正文`)).toThrow("content/rain.md");
});

it("reports missing text", () => {
  expect(() => parseRain("## 2026-12-22 09:00")).toThrow("缺少正文");
});
