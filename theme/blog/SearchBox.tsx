import { useEffect, useMemo, useRef, useState } from 'react';
import summariesData from '../data/summaries.json';
import type { ArticleSummary } from './types';
import { SearchIcon } from './icons';

const articles = summariesData as ArticleSummary[];

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function scoreArticle(article: ArticleSummary, terms: string[], phrase: string) {
  const title = article.title.toLowerCase();
  const description = article.description.toLowerCase();
  const category = article.category?.name?.toLowerCase() || '';
  const tags = article.tags.map((tag) => tag.name.toLowerCase()).join(' ');

  let score = 0;
  for (const term of terms) {
    const inTitle = title.includes(term);
    const inTags = tags.includes(term);
    const inDescription = description.includes(term);
    const inCategory = category.includes(term);
    if (!inTitle && !inTags && !inDescription && !inCategory) return 0;

    if (inTitle) score += title.startsWith(term) ? 12 : 8;
    if (inTags) score += 4;
    if (inDescription) score += 3;
    if (inCategory) score += 2;
  }
  if (title.includes(phrase)) score += 10;
  return score;
}

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return <>{text}</>;
  const pattern = terms
    .slice()
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join('|');
  const matcher = new RegExp(`(${pattern})`, 'gi');
  const normalizedTerms = terms.map((term) => term.toLowerCase());

  return (
    <>
      {text.split(matcher).map((part, index) =>
        normalizedTerms.includes(part.toLowerCase()) ? <mark key={index}>{part}</mark> : part,
      )}
    </>
  );
}

export function SearchBox() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const terms = useMemo(
    () => normalizedQuery.split(/\s+/).filter(Boolean),
    [normalizedQuery],
  );
  const hits = useMemo(() => {
    if (!terms.length) return [];
    return articles
      .map((article) => ({ article, score: scoreArticle(article, terms, normalizedQuery) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.article);
  }, [terms, normalizedQuery]);

  useEffect(() => {
    setActiveIndex(0);
  }, [normalizedQuery]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  const close = () => setOpen(false);
  const showResults = open && normalizedQuery.length > 0;

  const openArticle = (url: string) => {
    setOpen(false);
    window.location.href = url;
  };

  return (
    <div className="kite-search" ref={containerRef}>
      <form
        className="kite-search-box"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (hits[activeIndex]) openArticle(hits[activeIndex].url);
          else if (hits[0]) openArticle(hits[0].url);
        }}
      >
        <SearchIcon className="kite-search-icon" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          placeholder="搜索文章、标签…"
          aria-label="搜索文章"
          aria-expanded={showResults}
          autoComplete="off"
          spellCheck={false}
          maxLength={50}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setOpen(false);
              event.currentTarget.blur();
            } else if (event.key === 'ArrowDown' && hits.length) {
              event.preventDefault();
              setOpen(true);
              setActiveIndex((index) => Math.min(index + 1, hits.length - 1));
            } else if (event.key === 'ArrowUp' && hits.length) {
              event.preventDefault();
              setActiveIndex((index) => Math.max(index - 1, 0));
            }
          }}
        />
        {query && (
          <button
            type="button"
            className="kite-search-clear"
            aria-label="清空搜索"
            onClick={() => {
              setQuery('');
              setOpen(false);
              inputRef.current?.focus();
            }}
          >
            ×
          </button>
        )}
      </form>

      {showResults && (
        <div className="kite-search-panel" role="listbox" aria-label="搜索结果">
          {hits.length > 0 ? (
            <>
              <div className="kite-search-count">共 {hits.length} 篇相关文章</div>
              {hits.map((article, index) => (
                <a
                  key={article.id}
                  href={article.url}
                  role="option"
                  aria-selected={index === activeIndex}
                  className={`kite-search-result${index === activeIndex ? ' is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={close}
                >
                  <div className="kite-search-result-title">
                    <Highlight text={article.title} terms={terms} />
                  </div>
                  <div className="kite-search-result-desc">
                    <Highlight text={article.description} terms={terms} />
                  </div>
                  <div className="kite-search-result-meta">
                    <span>{article.category?.name}</span>
                    <span>{article.date.slice(0, 10)}</span>
                    {article.tags.slice(0, 2).map((tag) => (
                      <span key={tag.id} className="kite-search-tag">
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </>
          ) : (
            <div className="kite-search-empty">没有找到相关文章，换个关键词试试。</div>
          )}
        </div>
      )}
    </div>
  );
}
