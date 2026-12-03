import type { ArticleSummary } from './types';
import { CommentLink } from './CommentLink';
import { LazyImage } from './LazyImage';
import { ClockIcon, ViewIcon } from './icons';

function formatDate(value: string) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.slice(0, 10);
  return date.toISOString().slice(0, 10);
}

export function ArticleCard({ article }: { article: ArticleSummary }) {
  const hasImage = article.images.length > 0;
  const bannerStyle = article.category.picture
    ? { backgroundImage: `url(${article.category.picture})` }
    : undefined;

  return (
    <article className="kite-card article-card">
      <div className={`article-card-body${hasImage ? ' with-image' : ''}`}>
        {hasImage && (
          <a
            className="article-cover"
            href={article.url}
            title={article.title}
          >
            <LazyImage src={article.images[0]} alt={article.title} />
          </a>
        )}
        <div className="article-card-content">
          <div className={`article-banner${hasImage ? ' is-wide' : ''}`} style={bannerStyle} />
          <a className="article-card-title" href={article.url} title={article.title}>
            {article.title}
          </a>
          <p className="article-card-desc">{article.description}</p>
          <div className="article-meta">
            <span>
              <ClockIcon />
              {formatDate(article.date)}
            </span>
            <span>
              <ViewIcon />
              {article.views}阅读
            </span>
            <CommentLink article={article} />
            <span className="article-author">{article.author}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
