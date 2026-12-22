"use client";

import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { GithubIcon, QqIcon } from "./brand-icons";

const contactClass =
  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-button)] border border-border px-2! text-muted transition-colors duration-200 hover:bg-surface-hover hover:text-accent";

function FooterNote() {
  const [note, setNote] = useState("今天的云，路过这里。");

  useEffect(() => {
    const hour = new Date().getHours();
    const frame = requestAnimationFrame(() => {
      if (hour < 6) setNote("嘘，太阳还在睡。");
      else if (hour < 12) setNote("早，今天的云还没决定要不要下雨。");
      else if (hour < 18) setNote("云在午后慢慢挪了一点。");
      else setNote("今天就写到这里，晚安。");
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return <p className="font-noto-serif-sc text-sm font-normal tracking-normal">{note}</p>;
}

export default function SiteFooter() {
  const copy = (value: string) => {
    try {
      void navigator.clipboard.writeText(value);
    } catch {}
  };

  return (
    <footer className="relative z-20 flex w-full flex-col items-center justify-center gap-4 border-t border-border py-6! text-center text-xs font-bold uppercase leading-[18px] tracking-widest text-muted">
      <FooterNote />
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
        <a
          href="https://github.com/miunerofrade"
          target="_blank"
          rel="noopener noreferrer"
          className={contactClass}
        >
          <GithubIcon className="h-6 w-6" />
          GitHub
        </a>
        <button type="button" title="复制邮箱地址" className={contactClass} onClick={() => copy("miunerofrade@gmail.com")}>
          <Mail aria-hidden="true" size={24} strokeWidth={2} />
          Gmail
        </button>
        <button type="button" title="复制 QQ 号" className={contactClass} onClick={() => copy("2822425981")}>
          <QqIcon className="h-6 w-6" />
          QQ
        </button>
      </div>
      <div className="flex flex-col items-center gap-2">
        <p>© 2026 Miunerofrade. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
