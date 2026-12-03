import { useEffect, useRef, useState } from 'react';
import summariesData from '../data/summaries.json';
import siteData from '../data/site.json';
import type { ArticleSummary, SiteConfig } from './types';
import { BlogShell } from './BlogShell';
import { FeaturedCards } from './FeaturedCards';
import { ArticleCard } from './ArticleCard';
import { useStickySidebar } from './useStickySidebar';
import {
  CopyrightCard,
  FriendsCard,
  HotListCard,
  WxCodeCard,
} from './Sidebar';

const summaries = summariesData as ArticleSummary[];
const site = siteData as SiteConfig;
const siteOrigin = site.url || 'https://lizhixu.cn';
const PAGE_SIZE = 10;
const websiteStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.title,
  alternateName: site.seo.title || site.title,
  url: siteOrigin,
  description: site.seo.description || '',
  inLanguage: 'zh-CN',
  publisher: {
    '@type': 'Organization',
    name: site.title,
    logo: {
      '@type': 'ImageObject',
      url: `${siteOrigin}/logo.png`,
    },
  },
};

function sortByDate(list: ArticleSummary[]) {
  return [...list].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function HomePage() {
  const ordered = sortByDate(summaries);
  const chosen = ordered.filter((article) => article.chosen).slice(0, 6);
  const featured =
    chosen.length >= 6
      ? chosen
      : [...chosen, ...ordered.filter((article) => !article.chosen)].slice(0, 6);
  const [count, setCount] = useState(PAGE_SIZE);
  const sidebarRef = useRef<HTMLElement>(null);
  useStickySidebar({
    ref: sidebarRef,
    innerSelector: '.home-sidebar-inner',
  });

  useEffect(() => {
    const onScroll = () => {
      if (count >= ordered.length) return;
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 200) {
        setCount((value) => Math.min(value + PAGE_SIZE, ordered.length));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [count, ordered.length]);

  return (
    <BlogShell
      active="home"
      keywords="技术博客,PHP,前端,Vue,MySQL,运维,Rust,CSS,Java,Go"
      structuredData={websiteStructuredData}
    >
      <main className="kite-main home-main">
        <h1 className="sr-only">爱的飞行日记 - 分享技术知识的博客</h1>
        <div className="home-content">
          <FeaturedCards articles={featured} />
          {ordered.slice(0, count).map((article) => (
            <ArticleCard article={article} key={article.id} />
          ))}
          {count >= ordered.length && <div className="end-line">到底线了</div>}
        </div>
        <aside className="home-sidebar" ref={sidebarRef}>
          <div className="home-sidebar-inner">
            <WxCodeCard />
            <HotListCard />
            <FriendsCard />
            <CopyrightCard />
          </div>
        </aside>
      </main>
    </BlogShell>
  );
}
