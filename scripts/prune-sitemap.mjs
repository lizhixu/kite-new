import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sitemapPath = path.join(root, 'doc_build', 'sitemap.xml');

if (fs.existsSync(sitemapPath)) {
  const before = fs.readFileSync(sitemapPath, 'utf8');
  const after = before
    .replace(
      /<url><loc>(?:https:\/\/lizhixu\.cn)?\/article_detail\/[^<]*<\/loc>[\s\S]*?<\/url>/g,
      '',
    )
    .replace(
      /<url><loc>(?:https:\/\/lizhixu\.cn)?\/special\/\d+<\/loc>[\s\S]*?<\/url>/g,
      '',
    )
    .replace(
      /<url><loc>(?:https:\/\/lizhixu\.cn)?\/404<\/loc>[\s\S]*?<\/url>/g,
      '',
    );
  if (after !== before) fs.writeFileSync(sitemapPath, after, 'utf8');
  console.log('Removed legacy article and error routes from sitemap.xml');
}
