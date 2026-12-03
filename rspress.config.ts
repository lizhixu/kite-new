import * as path from 'node:path';
import { defineConfig } from '@rspress/core';

export default defineConfig({
  root: path.join(__dirname, 'docs'),
  lang: 'zh-CN',
  title: '爱的飞行日记',
  description: '爱的飞行日记：一个分享技术知识的博客',
  siteUrl: 'https://lizhixu.cn',
  sitemap: {
    siteUrl: 'https://lizhixu.cn',
  },
  icon: '/logo.png',
  logo: {
    light: '/logo.png',
    dark: '/logo.png',
  },
  globalUIComponents: [
    path.join(__dirname, 'components', 'StarLinkBackground.tsx'),
    path.join(__dirname, 'components', 'BackToTop.tsx'),
  ],
  themeConfig: {
    darkMode: 'light',
    outline: false,
    search: false,
  },
});
