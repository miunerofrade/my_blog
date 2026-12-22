"use client";

import { motion } from "framer-motion";
import { CupertinoSection } from "@/components/cupertino";
import PageIntro from "@/components/page-intro";
import HomeWritings from "@/components/home-writings";
import HomeRepositories from "@/components/home-repositories";
import type { GitHubRepository } from "@/lib/github";
import type { PostData } from "@/lib/posts";

export default function HomePage({
  repositories,
  recentPosts,
}: {
  repositories: GitHubRepository[];
  recentPosts: PostData[];
}) {
  return (
    <div className="cupertino-page">
      <PageIntro title="Miunerofrade" subtitle="写点代码，记点想法，不定时悲伤。" />

      {recentPosts.length > 0 && (
        <CupertinoSection className="home-latest">
          <h2>最近写下</h2>
          <HomeWritings posts={recentPosts} />
        </CupertinoSection>
      )}

      {repositories.length > 0 && (
        <CupertinoSection className="cupertino-focus">
          <div className="cupertino-focus-content">
            <motion.header
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="cupertino-focus-header"
            >
              <p className="cupertino-section-label">GITHUB</p>
              <h2 className="cupertino-focus-title">
                Recent focus<span className="cupertino-period">.</span>
              </h2>
            </motion.header>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12 } },
              }}
              className="cupertino-repository-grid"
            >
              <HomeRepositories repositories={repositories} />
            </motion.div>
          </div>
        </CupertinoSection>
      )}
    </div>
  );
}
