# 爱的飞行日记 · Rspress 版

用 Rspress 重建的「爱的飞行日记」博客，保留下原站点的内容结构与视觉样式：

- 首页：精选文章、文章流、公众号 / 热门文章 / 友链 / 版权侧栏
- 文章详情：`/article/:slug` 语义化地址，Markdown 正文、标签、相关推荐、目录、版权声明、畅言评论
- 专栏页 `/special/:slug`、标签页 `/tag/:slug`、全部文章 `/tags`
- 全站星空连线背景、固定顶部导航、导航下滑线动画、文章搜索、回到顶部
- 旧的 `/article_detail/:id`、`/special/:id` 会跳转到对应的语义化地址，并标记 `noindex`
- SEO：拼音 ASCII slug、canonical、Open Graph / Twitter Card、文章与列表 JSON-LD、绝对地址 sitemap、robots.txt

站点工程已经提到项目根目录，`content/`、`theme/`、`docs/`、`scripts/` 都直接位于根目录下。

## 开发

```bash
npm install
npm run dev
```

`npm run dev` 会先根据 `content/` 生成本地数据与 MDX 路由，再启动 Rspress。构建期不访问 Strapi，也不需要登录。

## 构建

```bash
npm run build
npm run preview
```

构建同样只读本地 `content/`。产物在 `doc_build/`，为纯静态站点，可直接部署到原站使用的 COS/CDN。

## 添加文章

1. 在 `content/posts/` 新建一个 `.md` 文件，文件名随意，建议用英文。
2. 在 frontmatter 里填写文章信息，正文直接写在第二个 `---` 下面。
3. 运行 `npm run dev` 或 `npm run build`，脚本会自动生成文章页、列表数据、标签页和 sitemap。

模板：

```md
---
title: "文章标题"
slug: "article-url-slug"
description: "文章摘要，列表和 SEO 会用到"
date: "2026-11-27"
published: "2026-11-27"
updated: "2026-11-27"
category: "qian-duan"
tags: ["Vue", "CSS"]
author: "JacyLi"
views: 0
featured: false
legacyId: null
---

## 正文标题

正文内容，支持 Markdown/MDX。图片继续使用 CDN 地址即可。
```

字段说明：

- `slug`：文章 URL，发布后不要改，否则旧链接会失效。新文章建议手填。
- `date`：排序与展示日期，ISO 格式。
- `category`：必须先在 `content/site.json` 的 `categories` 里存在，可填分类 `slug`、`name` 或 `id`。
- `tags`：标签名称数组。已有的自动匹配；没有的标签会在构建时自动注册，slug 由名称生成。
- `views`：静态浏览量。没有服务端计数，保留历史值即可。
- `featured`：是否进入首页精选。
- `legacyId`：旧站数字文章 ID，仅用于生成 `/article_detail/:id` 跳转；新文章留空。
- `cover`：可选，显式封面图。不填时取正文第一张图。

图片不放进 Git，继续用 `images.lizhixu.cn` 等 CDN 地址。文章正文中的第一张图会作为列表封面。

## 内容与主题结构

- `content/posts/`：唯一内容源，55 篇 `.md` 文章。
- `content/site.json`：站点配置、分类、标签、友链；新增分类时改这里。
- `scripts/build-content.mjs`：读取 Markdown，生成本地 `theme/data` 与 `docs/` 路由。
- `scripts/prune-sitemap.mjs`：构建后从 sitemap 移除旧文章、旧专栏与 404 地址，只保留可索引的语义化 URL。
- `theme/blog/`：页面与业务组件（首页、文章、专栏、标签、导航、侧栏）。
- `theme/index.css`：从原 `src/assets/main.css`、`src/assets/markdown.scss` 迁移的样式。
- `components/`：全站星空背景与回到顶部。
- `docs/`：Rspress 的 MDX 路由入口，全部由 `build-content.mjs` 生成，不要手改。

Strapi 与旧 Vue SPA 已删除，内容生产与构建只依赖 `content/` 和 Rspress；构建产物为纯静态文件。
