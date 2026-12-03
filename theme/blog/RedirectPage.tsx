import { useEffect } from 'react';
import { useHead } from '@rspress/core/runtime';

export function RedirectPage({ to }: { to: string }) {
  useHead({
    title: '页面已迁移',
    meta: [
      { name: 'robots', content: 'noindex' },
    ],
    link: [{ rel: 'canonical', href: `https://lizhixu.cn${to}` }],
  });

  useEffect(() => {
    window.location.replace(to);
  }, [to]);

  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <p>
        页面已迁移，正在前往 <a href={to}>{to}</a>
      </p>
    </>
  );
}
