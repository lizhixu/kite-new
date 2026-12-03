import { useMemo, useRef } from 'react';
import { useLocation } from '@rspress/core/runtime';
import summariesData from '../data/summaries.json';
import siteData from '../data/site.json';
import type { ArticleSummary, SiteConfig } from './types';
import { BlogShell } from './BlogShell';
import { ArticleCard } from './ArticleCard';
import { TagCloudCard } from './Sidebar';
import { useStickySidebar } from './useStickySidebar';

const summaries = summariesData as ArticleSummary[];
const site = siteData as SiteConfig;
const siteOrigin = (site.url || 'https://lizhixu.cn').replace(/\/$/g, '');

export function TagsPage({ tagId }: { tagId?: number }) {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const queryId = Number(params.get('id') || 0);
  const id = tagId ?? queryId;
  const name = params.get('name') || '';
  const tag = site.tags.find((item) => item.id === id);
  const canonical = queryId && tag?.slug ? `/tag/${tag.slug}` : undefined;

  const articles = useMemo(() => {
    const list = id ? summaries.filter((article) => article.tags.some((item) => item.id === id)) : summaries;
    return [...list].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [id]);
  const sidebarRef = useRef<HTMLElement>(null);
  useStickySidebar({
    ref: sidebarRef,
    innerSelector: '.tags-sidebar-inner',
  });

  const pagePath = tag?.slug ? `/tag/${tag.slug}` : '/tags';
  const pageUrl = `${siteOrigin}${pagePath}`;
  const pageName = tag ? `${tag.name}标签` : '全部标签';
  const description = `${tag?.name || name || '全部'}相关的技术文章`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#page`,
    url: pageUrl,
    name: pageName,
    description,
    inLanguage: 'zh-CN',
    isPartOf: { '@type': 'WebSite', '@id': `${siteOrigin}/#website`, url: `${siteOrigin}/`, name: site.title },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: articles.length,
      itemListElement: articles.map((article, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${siteOrigin}${article.url}`,
        name: article.title,
      })),
    },
  };

  return (
    <BlogShell
      title={`${tag?.name || name || ''}标签`}
      description={description}
      canonical={canonical}
      keywords={tag ? `${tag.name},技术博客,爱的飞行日记` : undefined}
      structuredData={structuredData}
    >
      <main className="kite-main tags-main">
        <h1 className="sr-only">{tag?.name || name || '全部标签'}</h1>
        <div className="tags-content">
          <div className="kite-card tag-intro-card">
            <h2>{tag?.name || name || '全部标签'}</h2>
            <p>共 {articles.length} 篇相关文章</p>
          </div>
          <button type="button" className="total-articles">
            共 {articles.length} 篇文章
          </button>
          {articles.map((article) => (
            <ArticleCard article={article} key={article.id} />
          ))}
          {articles.length === 0 && <div className="kite-card empty-card">暂无文章</div>}
        </div>
        <aside className="tags-sidebar" ref={sidebarRef}>
          <div className="tags-sidebar-inner">
            <TagCloudCard />
          </div>
        </aside>
      </main>
    </BlogShell>
  );
}
