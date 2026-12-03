import { type ReactNode } from 'react';
import { useHead, usePage } from '@rspress/core/runtime';
import { BlogHeader } from './BlogHeader';
import type { SiteConfig } from './types';
import site from '../data/site.json';

interface BlogShellProps {
  children: ReactNode;
  active?: 'home' | 'special' | 'tags';
  title?: string;
  description?: string;
  canonical?: string;
  type?: 'website' | 'article';
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string;
  noindex?: boolean;
  structuredData?: Record<string, unknown>;
}

const siteConfig = site as SiteConfig;
const siteOrigin = (siteConfig.url || 'https://lizhixu.cn').replace(/\/$/g, '');
const titleSuffix = siteConfig.seo.title || '爱的飞行日记';

function normalizeRoutePath(value: string) {
  let route = String(value || '/').trim();
  route = route.replace(/\.mdx?$/i, '').replace(/\/index$/i, '/');
  if (route === 'index') route = '/';
  if (!route.startsWith('/')) route = `/${route}`;
  return route.replace(/\/{2,}/g, '/');
}

function absoluteAsset(url = '') {
  if (!url) return `${siteOrigin}/logo.png`;
  if (url.startsWith('//')) return `https:${url}`;
  if (url.startsWith('/')) return `${siteOrigin}${url}`;
  return url;
}

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}

export function BlogShell({
  children,
  active,
  title,
  description,
  canonical,
  type = 'website',
  image,
  publishedTime,
  modifiedTime,
  keywords,
  noindex = false,
  structuredData,
}: BlogShellProps) {
  const { page } = usePage();
  const routePath = normalizeRoutePath(canonical || page?.pagePath || '/');
  const canonicalUrl = `${siteOrigin}${routePath === '/' ? '/' : routePath}`;
  const pageTitle = title ? `${title} - ${titleSuffix}` : titleSuffix;
  const pageDescription = description || siteConfig.seo.description || '';
  const pageKeywords = keywords || siteConfig.seo.keywords || '';
  const pageImage = absoluteAsset(image);

  useHead({
    title: pageTitle,
    link: [{ rel: 'canonical', href: canonicalUrl }],
    meta: [
      { name: 'description', content: pageDescription },
      { name: 'keywords', content: pageKeywords },
      { name: 'robots', content: noindex ? 'noindex, nofollow' : 'index, follow' },
      { property: 'og:type', content: type },
      { property: 'og:title', content: pageTitle },
      { property: 'og:description', content: pageDescription },
      { property: 'og:url', content: canonicalUrl },
      { property: 'og:site_name', content: titleSuffix },
      { property: 'og:image', content: pageImage },
      { property: 'og:image:alt', content: title || titleSuffix },
      { property: 'og:locale', content: 'zh_CN' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: pageTitle },
      { name: 'twitter:description', content: pageDescription },
      { name: 'twitter:image', content: pageImage },
      ...(type === 'article' && publishedTime
        ? [{ property: 'article:published_time', content: publishedTime }]
        : []),
      ...(type === 'article' && modifiedTime
        ? [{ property: 'article:modified_time', content: modifiedTime }]
        : []),
    ],
  });

  return (
    <div className="kite-app">
      {structuredData && <JsonLd data={structuredData} />}
      <BlogHeader site={siteConfig} active={active} />
      {children}
    </div>
  );
}
