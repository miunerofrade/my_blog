import type { ReactNode } from "react";
import PageIntro from "@/components/page-intro";

export default function AboutPageContent({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="cupertino-page about-page">
      <PageIntro title={title} subtitle={subtitle} />
      <div className="about-content prose prose-lg prose-neutral dark:prose-invert">
        {children}
      </div>
    </div>
  );
}
