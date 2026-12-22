import Link from "next/link";
import RainCloud from "@/components/rain-cloud";

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] flex-col items-center justify-center gap-6 px-4! py-12! text-center">
      <div className="w-48"><RainCloud crying /></div>
      <h1 className="font-playfair text-7xl font-bold tracking-tight">
        404<span className="text-accent">.</span>
      </h1>
      <p className="font-noto-serif-sc text-lg">这页找不到了，云也没忍住。</p>
      <Link href="/" className="inline-flex min-h-11 items-center rounded-[var(--radius-button)] border border-border bg-surface px-5! hover:border-accent hover:text-accent">
        回到首页
      </Link>
    </section>
  );
}
