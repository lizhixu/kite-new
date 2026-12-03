import { useMemo, useRef, useState } from 'react';
import siteData from '../data/site.json';
import summariesData from '../data/summaries.json';
import type { ArticleSummary, SiteConfig } from './types';
import { BlogShell } from './BlogShell';
import { CategoryArticleCard } from './CategoryArticleCard';
import { HotListCard, TagCloudCard } from './Sidebar';
import { useStickySidebar } from './useStickySidebar';

const site = siteData as SiteConfig;
const summaries = summariesData as ArticleSummary[];
const siteOrigin = (site.url || 'https://lizhixu.cn').replace(/\/$/g, '');
const PAGE_SIZE = 20;

export function SpecialPage({ categoryId }: { categoryId: number }) {
  const [page, setPage] = useState(1);
  const category = site.categories.find((item) => item.id === categoryId);
  const articles = useMemo(
    () =>
      summaries
        .filter((article) => article.category.id === categoryId)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [categoryId],
  );
  const totalPage = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));
  const current = articles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const sidebarRef = useRef<HTMLElement>(null);
  useStickySidebar({
    ref: sidebarRef,
    innerSelector: '.special-sidebar-inner',
  });
  const pageUrl = `${siteOrigin}/special/${category?.slug || categoryId}`;
  const pageName = `${category?.name || ''}专栏`;
  const description = category?.describe || `${pageName}文章列表`;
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

  function goPage(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <BlogShell
      active="special"
      title={pageName}
      description={description}
      keywords={`${category?.name || ''},专栏,技术博客,爱的飞行日记`}
      structuredData={structuredData}
    >
      <main className="kite-main special-main">
        <h1 className="sr-only">{category?.name || ''}专栏</h1>
        <aside className="special-categories">
          <div className="special-categories-inner">
            <ul>
              {site.categories.map((item) => (
                <li className={item.id === categoryId ? 'is-active' : ''} key={item.id}>
                  <a href={`/special/${item.slug || item.id}`}>
                    <span>#</span>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="special-content">
          {current.length > 0 ? (
            current.map((article) => <CategoryArticleCard article={article} key={article.id} />)
          ) : (
            <div className="kite-card empty-card">暂无文章</div>
          )}
          {totalPage > 1 && (
            <div className="pagination">
              {Array.from({ length: totalPage }).map((_, index) => (
                <button
                  type="button"
                  key={index}
                  className={page === index + 1 ? 'is-active' : ''}
                  onClick={() => goPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        <aside className="special-sidebar" ref={sidebarRef}>
          <div className="special-sidebar-inner">
            <TagCloudCard />
            <HotListCard />
          </div>
        </aside>
      </main>
    </BlogShell>
  );
}
