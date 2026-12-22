# My Blog

一个基于 Next.js 16 的个人博客，使用 App Router、React 19、Tailwind CSS 4 和本地 Markdown 内容。

## 功能

- 响应式文章列表、标签页和文章目录
- 深色模式与页面过渡动画
- Markdown、GFM、数学公式和 Mermaid 图表
- Shiki 代码高亮与图片缩放

## 技术栈

- Next.js 16.2.3（App Router）
- React 19.2.4
- Tailwind CSS 4
- Framer Motion

## 本地运行

需要 Node.js 20.9 或更高版本。项目使用 pnpm 锁定依赖；已安装 Node.js 自带的 Corepack 时，无需单独全局安装 pnpm。

```powershell
cd html/my-blog
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

打开 <http://localhost:3000>。

## 常用命令

```powershell
corepack pnpm dev
corepack pnpm build
corepack pnpm start
corepack pnpm lint
```

博客文章存放在 `html/my-blog/content/posts`，添加 Markdown 文件即可新增文章。

## 写一条「阵雨」

[查看阵雨](https://miunerofrade.com/rain) · [直接在 GitHub 编辑](https://github.com/miunerofrade/my_blog/edit/main/html/my-blog/content/rain.md)

纯文字只需修改 [rain.md](html/my-blog/content/rain.md)。在文件开头的说明注释结束标记 `-->` 下方添加内容，每条以 `## 年-月-日 时:分` 开头，下一行写正文。日期、时间补足两位，使用 24 小时制。可以在末尾追加，例如

```md
## 2026-12-22 19:30
下雨了，刚好在家。

## 2026-12-22 20:15
雨停了。
窗台上还有一小片水。
```

- 支持换行、加粗、链接和图片。每行开头的 `## ` 专门用来分隔条目。时间按填写的值显示，最新在上。未来时间也会立即公开。
- 网页编辑后点 **Commit changes**，提交到 `main`。Vercel 部署成功后刷新页面即可。用 GitHub 网页写过内容后，本地继续写之前先运行 `git pull --ff-only`。
- 本地预览可按上面的步骤启动开发服务器，打开 <http://localhost:3000/rain>。在仓库根目录发布纯文字的命令如下。

```sh
git add html/my-blog/content/rain.md
git commit -m "更新阵雨"
git push origin main
```

本地照片放进 `html/my-blog/public/rain/`，正文写 `![窗外](/rain/window.jpg)`，提交前同时执行 `git add html/my-blog/public/rain/window.jpg`。

修改或删除一条，编辑对应的时间行和正文后重新提交即可。仓库是公开的，删除页面内容不会清除 Git 历史。请不要把私密日记或草稿写进仓库。

## 修改 Featured 仓库

首页 GitHub Recent focus 会显示一个 Featured 主项目和最多三个紧凑项目。修改 `html/my-blog/lib/site-config.ts` 中的仓库名即可更换主项目：

```ts
export const siteConfig = {
  github: {
    featuredRepository: "SEU-CVStream",
  },
} as const;
```

`featuredRepository` 必须与 GitHub 上的仓库名完全一致。配置的仓库会优先保留在首页数据中；如果没有找到，则自动使用最近更新的第一个仓库。

文章 metadata、主题色、封面和其他内容管理说明参见 [`html/my-blog/README.md`](html/my-blog/README.md)。

## 关于个人网站的部署

 托管在[Vercel](htts://vercel.com)再购买域名即可。[我的网站](https://miunerofrade.com)
