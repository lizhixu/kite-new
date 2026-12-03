import type { ComponentProps } from 'react';
import 'highlight.js/styles/stackoverflow-light.css';
import './index.css';
import { usePage } from '@rspress/core/runtime';
import { Layout as OriginalLayout } from '@rspress/core/theme-original';
import { BlogShell } from './blog/BlogShell';

export * from '@rspress/core/theme-original';

function BlogNotFound() {
  return (
    <BlogShell title="404" noindex>
      <main className="kite-main">
        <div className="not-found-page">
          <img src="/404.png" alt="页面走失了" loading="lazy" decoding="async" />
          <p>页面走失了</p>
          <a className="primary-link" href="/">
            回到首页
          </a>
        </div>
      </main>
    </BlogShell>
  );
}

export function Layout(props: ComponentProps<typeof OriginalLayout>) {
  const { page } = usePage();
  if (page.pageType === '404') {
    return <BlogNotFound />;
  }
  return <OriginalLayout {...props} />;
}
