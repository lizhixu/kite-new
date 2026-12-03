import { type ReactNode, useEffect, useRef } from 'react';
import summariesData from '../data/summaries.json';
import siteData from '../data/site.json';
import type { ArticleDetail as ArticleDetailType, ArticleSummary, SiteConfig } from './types';
import { BlogShell } from './BlogShell';
import { ArticleTagCard } from './Sidebar';
import { useStickySidebar } from './useStickySidebar';
import { ArrowRightIcon, ViewIcon } from './icons';

const summaries = summariesData as ArticleSummary[];
const site = siteData as SiteConfig;
const siteOrigin = site.url || 'https://lizhixu.cn';

function absoluteAsset(url = '') {
  if (!url) return `${siteOrigin}/logo.png`;
  if (url.startsWith('//')) return `https:${url}`;
  if (url.startsWith('/')) return `${siteOrigin}${url}`;
  return url;
}

function categoryHref(id: number) {
  const category = site.categories.find((item) => item.id === id);
  return `/special/${category?.slug || id}`;
}

function formatDateTime(value: string) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const pad = (input: number) => String(input).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function CommentBox({ id }: { id: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.setAttribute('sid', String(id));
    const init = () => {
      const changyan = (window as any).changyan;
      if (changyan?.api?.config) {
        changyan.api.config({
          appid: 'cyx6aSIDq',
          conf: 'prod_f539c5de4359f3e1215cfc4e744b2604',
        });
      }
    };
    const existing = document.getElementById('changyan_pc_js');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'changyan_pc_js';
      script.src = 'https://cy-cdn.kuaizhan.com/upload/changyan.js';
      script.async = true;
      script.onload = init;
      document.head.appendChild(script);
    } else {
      init();
    }
  }, [id]);

  return (
    <div className="article-comment">
      <div className="comment-view">
        <h3>评论</h3>
        <div id="SOHUCS" ref={ref} />
      </div>
    </div>
  );
}

export function ArticlePage({
  article,
  children,
}: {
  article: ArticleDetailType;
  children?: ReactNode;
}) {
  const { previous, next } = article;
  const bodyRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  useStickySidebar({
    ref: sidebarRef,
    innerSelector: '.article-sidebar-inner',
  });
  const related = summaries
    .filter(
      (item) =>
        item.id !== article.id &&
        item.tags.some((tag) => article.tags.some((current) => current.id === tag.id)),
    )
    .slice(0, 10);
  const articleUrl = `${siteOrigin}${article.url}`;
  const cover = absoluteAsset(article.images[0]);
  const keywords = [
    article.title,
    article.category.name,
    ...article.tags.map((tag) => tag.name),
    '技术博客',
  ].join(',');
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        headline: article.title,
        name: article.title,
        description: article.description,
        url: articleUrl,
        mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
        image: [cover],
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        inLanguage: 'zh-CN',
        isAccessibleForFree: true,
        articleSection: article.category.name,
        keywords,
        author: { '@type': 'Person', name: article.author },
        publisher: {
          '@type': 'Organization',
          name: site.title,
          logo: {
            '@type': 'ImageObject',
            url: `${siteOrigin}/logo.png`,
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${articleUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: siteOrigin },
          {
            '@type': 'ListItem',
            position: 2,
            name: article.category.name,
            item: `${siteOrigin}${categoryHref(article.category.id)}`,
          },
          { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl },
        ],
      },
    ],
  };

  useEffect(() => {
    const container = bodyRef.current;
    if (!container) return;
    container.querySelectorAll('img').forEach((image) => {
      if (!image.hasAttribute('loading')) image.setAttribute('loading', 'lazy');
      if (!image.hasAttribute('decoding')) image.setAttribute('decoding', 'async');
    });
    const buttons: HTMLButtonElement[] = [];
    container.querySelectorAll('pre').forEach((pre) => {
      if (pre.querySelector('.copy-button')) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'copy-button';
      button.textContent = '复制';
      button.addEventListener('click', async () => {
        const code = pre.querySelector('code')?.textContent || '';
        try {
          await navigator.clipboard.writeText(code);
          button.textContent = '已复制';
          window.setTimeout(() => {
            button.textContent = '复制';
          }, 1500);
        } catch {
          button.textContent = '复制失败';
        }
      });
      pre.appendChild(button);
      buttons.push(button);
    });
    return () => buttons.forEach((button) => button.remove());
  }, [article.id]);

  return (
    <BlogShell
      title={article.title}
      description={article.description}
      canonical={article.url}
      type="article"
      image={cover}
      publishedTime={article.datePublished}
      modifiedTime={article.dateModified}
      keywords={keywords}
      structuredData={structuredData}
    >
      <main className="kite-main article-main">
        <div className="article-content">
          <div className="kite-card article-detail-card">
            <nav className="article-breadcrumb" aria-label="面包屑">
              <a href="/">首页</a>
              <ArrowRightIcon />
              <a href={categoryHref(article.category.id)}>{article.category.name}</a>
              <ArrowRightIcon />
              <span>正文</span>
            </nav>
            <h1 className="article-detail-title">{article.title}</h1>
            <div className="article-author-line">
              <span>{article.author}</span>
              <span>
                <ViewIcon />
                {article.views}
              </span>
            </div>
            {article.description && <div className="article-lead">{article.description}</div>}
            <div className="markdown-body" ref={bodyRef}>
              {children}
            </div>

            <div className="privacy-box">
              <div className="privacy-inner">
                <p>版权声明：</p>
                <p>作者：{article.author}</p>
                <p>
                  链接：<a href={`https://lizhixu.cn${article.url}`}>{`https://lizhixu.cn${article.url}`}</a>
                </p>
                <p>文章版权归作者所有，转载请标明出处。</p>
              </div>
            </div>

            <div className="article-updated">
              最后更新时间：{formatDateTime(article.date)}
            </div>
          </div>

          <div className="kite-card prev-next-card">
            <div className="prev-next-item">
              <span>上一篇：</span>
              {previous ? <a href={previous.url}>{previous.title}</a> : <span>没有上一篇了</span>}
            </div>
            <div className="prev-next-split" />
            <div className="prev-next-item is-right">
              <span>下一篇：</span>
              {next ? <a href={next.url}>{next.title}</a> : <span>没有下一篇了</span>}
            </div>
          </div>

          <CommentBox id={article.id} />
        </div>

        <aside className="article-sidebar" ref={sidebarRef}>
          <div className="article-sidebar-inner">
            <ArticleTagCard tags={article.tags} />
            {related.length > 0 && (
              <div className="kite-card related-card">
                <h3 className="kite-section-title">相关推荐</h3>
                <div className="related-timeline">
                  {related.map((item) => (
                    <div className="related-item" key={item.id}>
                      <span className="related-dot" />
                      <div>
                        <a href={item.url} title={item.title}>
                          {item.title}
                        </a>
                        <span className="related-time">
                          {formatDateTime(item.date)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {article.headings.length > 0 && (
              <div className="kite-card catalog-card">
                <h3 className="kite-section-title">目录</h3>
                <ul className="catalog-list">
                  {article.headings.map((heading) => (
                    <li key={heading.id} style={{ paddingLeft: `${(heading.level - 2) * 16}px` }}>
                      <a href={`#${heading.id}`}>{heading.text}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </main>
    </BlogShell>
  );
}
