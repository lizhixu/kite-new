import { useEffect, useRef, useState } from 'react';
import type { ArticleSummary } from './types';
import { ChatIcon } from './icons';

const API = 'https://cy-api.kuaizhan.com/api/v1/topic/liteload';
const APP_ID = 'cyx6aSIDq';
const cache = new Map<number, number>();
const pending = new Map<number, Promise<number | null>>();

function fetchCount(article: ArticleSummary) {
  if (cache.has(article.id)) return Promise.resolve(cache.get(article.id)!);
  const existing = pending.get(article.id);
  if (existing) return existing;

  const params = new URLSearchParams({
    app_id: APP_ID,
    source_id: String(article.id),
    url: new URL(article.url, 'https://lizhixu.cn').toString(),
    title: article.title,
    page: '1',
    size: '1',
  });

  const request = fetch(`${API}?${params.toString()}`)
    .then(async (response) => {
      if (!response.ok) return null;
      const payload = await response.json();
      const total = Number(payload?.data?.total ?? payload?.data?.topic?.commentCount);
      if (!Number.isFinite(total)) return null;
      cache.set(article.id, total);
      return total;
    })
    .catch(() => null)
    .finally(() => pending.delete(article.id));

  pending.set(article.id, request);
  return request;
}

export function CommentLink({ article }: { article: ArticleSummary }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [count, setCount] = useState<number | null>(() =>
    cache.has(article.id) ? cache.get(article.id)! : null,
  );

  useEffect(() => {
    if (cache.has(article.id)) {
      setCount(cache.get(article.id)!);
      return;
    }

    let cancelled = false;
    let observer: IntersectionObserver | null = null;

    const load = () => {
      fetchCount(article).then((value) => {
        if (!cancelled && value !== null) setCount(value);
      });
    };

    if (typeof IntersectionObserver !== 'undefined' && ref.current) {
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries[0]?.isIntersecting) return;
          observer?.disconnect();
          observer = null;
          load();
        },
        { rootMargin: '200px' },
      );
      observer.observe(ref.current);
    } else {
      load();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [article.id, article.title, article.url]);

  return (
    <a ref={ref} href={`${article.url}#comment`}>
      <ChatIcon />
      {count === null ? '评论' : `${count}评论`}
    </a>
  );
}
