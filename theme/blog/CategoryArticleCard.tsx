import type { ArticleSummary } from './types';
import { CommentLink } from './CommentLink';
import { ClockIcon, ViewIcon } from './icons';

function formatDate(value: string) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.slice(0, 10);
  return date.toISOString().slice(0, 10);
}

export function CategoryArticleCard({ article }: { article: ArticleSummary }) {
  return (
    <article className="kite-card category-article-card">
      <div className="category-banner" />
      <a className="category-article-title" href={article.url} title={article.title}>
        {article.title}
      </a>
      <p className="category-article-desc">{article.description}</p>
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
    </article>
  );
}
