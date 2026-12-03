import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';
import GithubSlugger from 'github-slugger';
import { pinyin } from 'pinyin-pro';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const docsRoot = path.join(projectRoot, 'docs');
const contentRoot = path.join(projectRoot, 'content');
const postsRoot = path.join(contentRoot, 'posts');
const dataRoot = path.join(projectRoot, 'theme', 'data');

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  langPrefix: 'language-',
  highlight(str, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return hljs.highlight(str, { language: lang, ignoreIllegals: true }).value;
      } catch {}
    }
    return hljs.highlightAuto(str).value;
  },
});

let headingSeq = 0;
function slugify(text) {
  const base = text
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/gi, '')
    .replace(/[`*_~]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[\s./\\]+/g, '-')
    .replace(/[^\p{L}\p{N}-]+/gu, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return `${base || 'section'}-${headingSeq++}`;
}

const HTML_TAGS = new Set([
  'a', 'audio', 'br', 'center', 'code', 'details', 'div', 'embed', 'font',
  'iframe', 'img', 'input', 'object', 'ol', 'p', 'pre', 'script', 'source',
  'span', 'strong', 'em', 'summary', 'table', 'tbody', 'td', 'th', 'thead',
  'track', 'tr', 'ul', 'video',
]);

function sanitizeInline(text) {
  return text
    .split(/(`[^`]*`)/g)
    .map((segment, index) => {
      if (index % 2 === 1) return segment;
      return segment
        .replace(/<(\/?)([A-Za-z][\w-]*)?/g, (match, slash, name) => {
          if (name && HTML_TAGS.has(name.toLowerCase())) return match;
          return `&lt;${slash || ''}${name || ''}`;
        })
        .replace(/{/g, '&#123;')
        .replace(/}/g, '&#125;');
    })
    .join('');
}

function sanitizeMdx(body) {
  const lines = body.split('\n');
  const output = [];
  let inFence = false;
  let fenceToken = '';
  for (const line of lines) {
    const fence = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      const token = fence[1][0];
      if (!inFence) {
        inFence = true;
        fenceToken = token;
      } else if (token === fenceToken) {
        inFence = false;
        fenceToken = '';
      }
      output.push(line);
      continue;
    }
    if (inFence) {
      output.push(line);
      continue;
    }
    output.push(sanitizeInline(line));
  }
  return output
    .join('\n')
    .replace(/<pre>/g, '\n```text\n')
    .replace(/<\/pre>/g, '\n```\n');
}

md.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
  const inline = tokens[idx + 1];
  const text = inline && inline.type === 'inline' ? inline.content : '';
  if (!tokens[idx].attrGet('id')) {
    tokens[idx].attrSet('id', slugify(text));
  }
  return self.renderToken(tokens, idx, options);
};

md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const href = tokens[idx].attrGet('href') || '';
  if (!href.startsWith('#')) {
    tokens[idx].attrSet('target', '_blank');
    tokens[idx].attrSet('rel', 'noopener noreferrer');
  }
  return self.renderToken(tokens, idx, options);
};

md.renderer.rules.image = (tokens, idx, options, env, self) => {
  tokens[idx].attrSet('loading', 'lazy');
  return self.renderToken(tokens, idx, options);
};

function stripMarkdown(source = '') {
  return source
    .replace(/~~~.*?~~~/gs, '')
    .replace(/```.*?```/gs, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/<[^>]+>/g, '')
    .replace(/[*_~`>#|]/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function excerpt(article) {
  if (article.description) return article.description.trim();
  const text = stripMarkdown(article.content || '');
  return text.length > 160 ? `${text.slice(0, 160)}…` : text;
}

function extractImages(content = '') {
  const images = [];
  const re = /!\[[^\]]*\]\(([^)]+)\)/g;
  let match;
  while ((match = re.exec(content)) !== null) {
    if (match[1]) images.push(match[1]);
  }
  return images;
}

function pinyinSlug(value, maxLength = 88) {
  const readable = pinyin(value, {
    toneType: 'none',
    type: 'array',
    nonZh: 'consecutive',
  }).join(' ');
  return readable
    .normalize('NFKC')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, maxLength)
    .replace(/-$/g, '');
}

function yamlString(value) {
  return JSON.stringify(value ?? '');
}

function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, 'utf8');
}

function parseHeadings(tokens) {
  const headings = [];
  const slugger = new GithubSlugger();
  for (let i = 0; i < tokens.length; i += 1) {
    if (tokens[i].type !== 'heading_open') continue;
    const inline = tokens[i + 1];
    if (!inline || inline.type !== 'inline') continue;
    const level = Number(tokens[i].tag.slice(1));
    if (level < 2 || level > 4) continue;
    const rawText = inline.content.trim();
    const text = rawText.replace(/[*_~`]/g, '');
    headings.push({
      level,
      text,
      id: slugger.slug(rawText),
    });
  }
  return headings;
}

function normalizeFenceLanguages(body) {
  const aliases = {
    git: 'bash',
    mysql: 'sql',
    vbscript: 'javascript',
    undefined: 'txt',
    sh: 'bash',
  };
  let inFence = false;
  let fenceToken = '';
  return body
    .split('\n')
    .map((line) => {
      const match = line.match(/^(\s*)(`{3,}|~{3,})(.*)$/);
      if (!match) return line;
      const token = match[2][0];
      if (!inFence) {
        inFence = true;
        fenceToken = token;
        const info = match[3].trim();
        if (!info) return line;
        const [lang, ...rest] = info.split(/\s+/);
        const mapped = aliases[lang.toLowerCase()] || lang;
        return `${match[1]}${match[2]}${mapped}${rest.length ? ` ${rest.join(' ')}` : ''}`;
      }
      if (token === fenceToken) {
        inFence = false;
        fenceToken = '';
      }
      return line;
    })
    .join('\n');
}

function stableId(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) || 1;
}

function loadSite() {
  const raw = JSON.parse(fs.readFileSync(path.join(contentRoot, 'site.json'), 'utf8'));
  const categories = raw.categories.map((item, index) => ({
    id: Number(item.id) || index + 1,
    name: item.name || '未命名分类',
    describe: item.describe || '',
    status: item.status !== false,
    picture: item.picture || '',
    slug: item.slug || pinyinSlug(item.name, 48) || `category-${index + 1}`,
  }));

  const usedTagSlugs = new Set();
  const tags = raw.tags.map((item, index) => {
    const name = item.name || `标签${index + 1}`;
    let slug = item.slug || pinyinSlug(name, 48) || `tag-${index + 1}`;
    if (usedTagSlugs.has(slug)) slug = `${slug}-${index + 1}`;
    usedTagSlugs.add(slug);
    return { id: Number(item.id) || index + 1, name, slug };
  });

  return {
    title: raw.title || '爱的飞行日记',
    url: raw.url || 'https://lizhixu.cn',
    seo: raw.seo || {},
    beian: raw.beian || '',
    ad: raw.ad || null,
    categories,
    tags,
    friends: raw.friends || [],
    totalArticles: 0,
    updatedAt: '',
  };
}

function resolveCategory(categoryRef, categories, file) {
  const normalized = String(categoryRef ?? '').trim();
  const category = categories.find(
    (item) =>
      String(item.id) === normalized ||
      item.slug === normalized ||
      item.name.toLowerCase() === normalized.toLowerCase(),
  );
  if (!category) {
    throw new Error(`[${file}] unknown category "${normalized}". Add it to content/site.json first.`);
  }
  return category;
}

function resolveTags(tagNames, site, usedTagSlugs) {
  const result = [];
  const names = Array.isArray(tagNames)
    ? tagNames
    : String(tagNames || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
  for (const rawTag of names) {
    const name = String(rawTag ?? '').trim();
    if (!name) continue;
    let tag = site.tags.find((item) => item.name.toLowerCase() === name.toLowerCase());
    if (!tag) {
      const maxId = site.tags.reduce((max, item) => Math.max(max, item.id), 0);
      let slug = pinyinSlug(name, 48) || `tag-${maxId + 1}`;
      if (usedTagSlugs.has(slug)) slug = `${slug}-${maxId + 1}`;
      usedTagSlugs.add(slug);
      tag = { id: maxId + 1, name, slug };
      site.tags.push(tag);
    } else if (usedTagSlugs.has(tag.slug)) {
      // already registered
    }
    result.push(tag);
  }
  return result;
}

function toDateString(value) {
  if (!value) return '';
  if (value instanceof Date) return value.toISOString();
  return String(value).trim();
}

function loadArticles(site) {
  if (!fs.existsSync(postsRoot)) throw new Error(`Missing content directory: ${postsRoot}`);
  const usedSlugs = new Set();
  const usedIds = new Set();
  const usedTagSlugs = new Set(site.tags.map((tag) => tag.slug));
  const articles = [];

  for (const file of fs.readdirSync(postsRoot).filter((name) => /\.mdx?$/.test(name))) {
    const source = fs.readFileSync(path.join(postsRoot, file), 'utf8');
    const parsed = matter(source);
    const data = parsed.data || {};
    const title = String(data.title || '').trim();
    if (!title) throw new Error(`[${file}] frontmatter title is required`);

    let slug = String(data.slug || '').trim();
    if (!slug) slug = pinyinSlug(title) || `post-${stableId(file)}`;
    if (usedSlugs.has(slug)) throw new Error(`[${file}] duplicate slug "${slug}"`);
    usedSlugs.add(slug);

    let id = Number(data.id ?? data.legacyId);
    if (!Number.isFinite(id) || id <= 0) id = stableId(slug);
    while (usedIds.has(id)) id += 1;
    usedIds.add(id);

    const categoryRef =
      data.category && typeof data.category === 'object'
        ? data.category.slug || data.category.name || data.category.id
        : data.category;
    const category = resolveCategory(categoryRef, site.categories, file);
    const tags = resolveTags(data.tags, site, usedTagSlugs);
    const rawContent = parsed.content.replace(/^\s*\n/, '').trimEnd();
    const content = normalizeFenceLanguages(sanitizeMdx(rawContent));
    const date = toDateString(data.date || data.published);
    if (!date) throw new Error(`[${file}] frontmatter date is required`);
    const published = toDateString(data.published || date);
    const updated = toDateString(data.updated || date);
    const images = extractImages(rawContent);
    if (data.cover && !images.includes(data.cover)) images.unshift(data.cover);
    const featured = data.featured === true || String(data.featured).toLowerCase() === 'true';

    articles.push({
      id,
      title,
      slug,
      description: excerpt({ description: String(data.description || ''), content: rawContent }),
      date,
      datePublished: published,
      dateModified: updated,
      views: Number(data.views) || 0,
      chosen: featured,
      category: {
        id: category.id,
        name: category.name,
        picture: category.picture,
      },
      author: String(data.author || 'JacyLi'),
      tags: tags.map((tag) => ({ id: tag.id, name: tag.name, slug: tag.slug })),
      images,
      content,
      legacyId: Number(data.legacyId) || null,
    });
  }

  articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime() || a.id - b.id);
  return articles;
}

function build() {
  const site = loadSite();
  const articles = loadArticles(site);
  if (!articles.length) throw new Error('content/posts contains no articles');
  const summaries = articles.map(({ content, legacyId, ...rest }) => ({
    ...rest,
    url: `/article/${rest.slug}`,
  }));

  site.totalArticles = articles.length;
  site.updatedAt =
    articles
      .map((article) => article.dateModified)
      .filter(Boolean)
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())[0] || new Date().toISOString();

  write(path.join(dataRoot, 'site.json'), JSON.stringify(site, null, 2) + '\n');
  write(path.join(dataRoot, 'summaries.json'), JSON.stringify(summaries, null, 2) + '\n');

  fs.rmSync(path.join(dataRoot, 'articles'), { recursive: true, force: true });
  for (const article of articles) {
    headingSeq = 0;
    const env = {};
    const tokens = md.parse(article.content, env);
    const headings = parseHeadings(tokens);
    const index = summaries.findIndex((item) => item.id === article.id);
    const previous = summaries[index + 1];
    const next = summaries[index - 1];
    write(
      path.join(dataRoot, 'articles', `${article.id}.json`),
      JSON.stringify(
        {
          ...summaries[index],
          headings,
          previous: previous
            ? { id: previous.id, title: previous.title, url: previous.url }
            : null,
          next: next ? { id: next.id, title: next.title, url: next.url } : null,
        },
        null,
        2,
      ) + '\n',
    );
  }

  const generatedDirs = ['article', 'article_detail', 'tag', 'special'];
  for (const dir of generatedDirs) {
    fs.rmSync(path.join(docsRoot, dir), { recursive: true, force: true });
  }
  for (const file of ['index.tsx', 'tags.tsx', '404.tsx', 'index.mdx', 'tags.mdx', '404.mdx']) {
    fs.rmSync(path.join(docsRoot, file), { force: true });
  }

  write(
    path.join(docsRoot, 'index.mdx'),
    `---
pageType: 'blank'
title: ${yamlString('首页')}
description: ${yamlString(site.seo.description || '')}
---

import { HomePage } from '../theme/blog/HomePage';

<HomePage />
`,
  );

  write(
    path.join(docsRoot, 'tags.mdx'),
    `---
pageType: 'blank'
title: ${yamlString('标签')}
description: ${yamlString('全部标签与相关文章')}
---

import { TagsPage } from '../theme/blog/TagsPage';

<TagsPage />
`,
  );

  for (const article of articles) {
    write(
      path.join(docsRoot, 'article', `${article.slug}.mdx`),
      `---
pageType: 'blank'
title: ${yamlString(article.title)}
description: ${yamlString(article.description)}
---

import article from '../../theme/data/articles/${article.id}.json';
import { ArticlePage } from '../../theme/blog/ArticlePage';

<ArticlePage article={article}>

${article.content}

</ArticlePage>
`,
    );

    if (article.legacyId) {
      write(
        path.join(docsRoot, 'article_detail', `${article.legacyId}.mdx`),
        `---
pageType: 'blank'
title: ${yamlString(article.title)}
description: ${yamlString(article.description)}
---

import { RedirectPage } from '../../theme/blog/RedirectPage';

<RedirectPage to=${yamlString(`/article/${article.slug}`)} />
`,
      );
    }
  }

  for (const tag of site.tags) {
    write(
      path.join(docsRoot, 'tag', `${tag.slug}.mdx`),
      `---
pageType: 'blank'
title: ${yamlString(`${tag.name}标签`)}
description: ${yamlString(`${tag.name}相关的技术文章`)}
---

import { TagsPage } from '../../theme/blog/TagsPage';

<TagsPage tagId={${tag.id}} />
`,
    );
  }

  for (const category of site.categories) {
    write(
      path.join(docsRoot, 'special', `${category.slug}.mdx`),
      `---
pageType: 'blank'
title: ${yamlString(`${category.name} - 专栏`)}
description: ${yamlString(category.describe || category.name)}
---

import { SpecialPage } from '../../theme/blog/SpecialPage';

<SpecialPage categoryId={${category.id}} />
`,
    );
    write(
      path.join(docsRoot, 'special', `${category.id}.mdx`),
      `---
pageType: 'blank'
title: ${yamlString(`${category.name} - 专栏`)}
description: ${yamlString(category.describe || category.name)}
---

import { RedirectPage } from '../../theme/blog/RedirectPage';

<RedirectPage to=${yamlString(`/special/${category.slug}`)} />
`,
    );
  }

  write(
    path.join(docsRoot, '404.mdx'),
    `---
pageType: 'blank'
title: ${yamlString('404')}
description: ${yamlString('页面走失了')}
---

import { BlogShell } from '../theme/blog/BlogShell';

<BlogShell title="404" noindex={true}>
  <main className="kite-main">
    <div className="not-found-page">
      <img src="/404.png" alt="页面走失了" />
      <p>页面走失了</p>
      <a className="primary-link" href="/">回到首页</a>
    </div>
  </main>
</BlogShell>
`,
  );

  console.log(
    `Content built locally: ${articles.length} articles, ${site.categories.length} categories, ${site.tags.length} tags.`,
  );
}

build();
