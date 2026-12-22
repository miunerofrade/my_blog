import { z } from "zod";

const timestamp = z.iso.datetime({ local: true, precision: -1 });

export function parseRain(source: string) {
  const text = source.replace(/<!--[\s\S]*?-->/g, "").trim();
  if (!text) return [];

  return text.split(/(?=^##[ \t]+)/m).map((block) => {
    const [heading, ...lines] = block.split(/\r?\n/);
    const date = heading.trim().replace(/^##[ \t]+/, "").replace(/[ \t]+/, "T");
    if (!heading.startsWith("##") || !timestamp.safeParse(date).success || date.length !== 16) {
      throw new Error(`content/rain.md 时间格式错误「${heading}」，请使用 ## YYYY-MM-DD HH:mm`);
    }
    const body = lines.join("\n").trim();
    if (!body) throw new Error(`content/rain.md 的 ${heading} 下方缺少正文`);
    return { date, body };
  }).sort((a, b) => b.date.localeCompare(a.date));
}
