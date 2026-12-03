import type { ReactNode } from 'react';
import siteData from '../data/site.json';
import summariesData from '../data/summaries.json';
import type { ArticleSummary, SiteConfig, Tag } from './types';
import { HeartIcon } from './icons';

const site = siteData as SiteConfig;
const summaries = summariesData as ArticleSummary[];

function tagHref(tag: Tag) {
  const siteTag = site.tags.find((item) => item.id === tag.id);
  return `/tag/${siteTag?.slug || tag.slug || tag.id}`;
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="kite-section-title">{children}</h3>;
}

function normalizeAsset(url = '') {
  if (!url) return '';
  if (url.startsWith('//')) return `https:${url}`;
  return url;
}

export function WxCodeCard() {
  const ad = site.ad;
  if (!ad) return null;
  return (
    <div className="kite-card wx-card">
      <div className="wx-card-image">
        {ad.img && <img src={normalizeAsset(ad.img)} alt={ad.h4 || '公众号'} loading="lazy" decoding="async" />}
      </div>
      <div className="wx-card-text">
        <h4>{ad.h4}</h4>
        <p>{ad.p}</p>
      </div>
    </div>
  );
}

export function HotListCard() {
  const picks = [...summaries]
    .sort((a, b) => b.views - a.views)
    .filter((article) => article.images.length > 0)
    .slice(0, 6);
  return (
    <div className="kite-card hot-card">
      <SectionTitle>热门文章</SectionTitle>
      <div className="hot-list">
        {picks.map((article, index) => (
          <div className="hot-item" key={article.id}>
            <a className="hot-cover" href={article.url} title={article.title}>
              <span className={`hot-rank${index < 3 ? ` is-${index + 1}` : ''}`}>{index + 1}</span>
              <img src={article.images[0]} alt={article.title} loading="lazy" decoding="async" />
            </a>
            <a className="hot-title" href={article.url} title={article.title}>
              {article.title}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FriendsCard() {
  if (!site.friends.length) return null;
  return (
    <div className="kite-card friends-card">
      <SectionTitle>友链</SectionTitle>
      <div className="friends-links">
        {site.friends.map((friend) => (
          <a key={friend.id} href={friend.url} target="_blank" rel="noopener noreferrer">
            {friend.title}
          </a>
        ))}
      </div>
    </div>
  );
}

export function CopyrightCard() {
  return (
    <div className="kite-card copyright-card">
      <p>
        <HeartIcon className="heart" /> 2010-{new Date().getFullYear()} {site.title}
      </p>
      <p>
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
          {site.beian}
        </a>
      </p>
      <span className="copyright-designed">Designed By lizhixu</span>
      <p>
        <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">
          CC BY-NC-SA 4.0 DEED
        </a>
      </p>
    </div>
  );
}

function pickTags(tags: Tag[], count = 10) {
  return [...tags]
    .sort((a, b) => ((a.id * 17) % 97) - ((b.id * 17) % 97))
    .slice(0, count);
}

export function TagCloudCard() {
  return (
    <div className="kite-card tag-cloud-card">
      <SectionTitle>标签云</SectionTitle>
      <div className="tag-cloud">
        {pickTags(site.tags).map((tag) => (
          <a
            className="kite-tag is-success"
            key={tag.id}
            href={tagHref(tag)}
          >
            {tag.name}
          </a>
        ))}
      </div>
    </div>
  );
}

export function ArticleTagCard({ tags }: { tags: Tag[] }) {
  if (!tags.length) return null;
  return (
    <div className="kite-card article-tags-card">
      <SectionTitle>标签</SectionTitle>
      <div className="article-tags">
        {tags.map((tag) => (
          <a
            className="kite-round-tag"
            key={tag.id}
            href={tagHref(tag)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {tag.name}
          </a>
        ))}
      </div>
    </div>
  );
}
