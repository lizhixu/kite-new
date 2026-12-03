import type { ArticleSummary } from './types';
import { ClockIcon } from './icons';

function formatDate(value: string) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.slice(0, 10);
  return date.toISOString().slice(0, 10);
}

export function FeaturedCards({ articles }: { articles: ArticleSummary[] }) {
  const items = articles.slice(0, 6);
  return (
    <section className="kite-card featured-card">
      <div className="featured-grid">
        {items.map((article, index) => (
          <div className="featured-item" key={article.id}>
            <div className="featured-top">
              <span className="kite-tag">{article.category.name}</span>
              <span className="featured-date">
                <ClockIcon />
                {formatDate(article.date)}
              </span>
            </div>
            <h4>
              <a href={article.url} title={article.title}>
                {article.title}
              </a>
            </h4>
            <p>{article.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
