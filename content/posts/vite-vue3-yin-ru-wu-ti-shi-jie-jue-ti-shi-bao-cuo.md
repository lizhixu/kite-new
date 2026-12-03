---
title: "vite+vue3@引入无提示解决提示报错"
slug: "vite-vue3-yin-ru-wu-ti-shi-jie-jue-ti-shi-bao-cuo"
description: "在使用 Vite 、Vue3 和 WebStorm 开发环境中，如果遇到 @ 符号引入时无代码提示或出现报错的问题，这可能是由于WebStorm未能正确识别项目中的模块路径所致。以下是一些建议来解决这个问题： tsconfig.json webstorm 新版本可以直接新建 以@开头代表src目录下 vite.conf…"
date: "2024-04-09T15:30:00.000Z"
published: "2024-04-09T15:31:19.999Z"
updated: "2024-04-09T15:30:00.000Z"
category: "vue"
tags: ["Vue.js","javascript"]
author: "JacyLi"
views: 53
featured: false
legacyId: 15
cover: "https://images.lizhixu.cn/i/2024/04/09/12gyaig.png"
---

在使用 Vite 、Vue3 和 WebStorm 开发环境中，如果遇到 @ 符号引入时无代码提示或出现报错的问题，这可能是由于WebStorm未能正确识别项目中的模块路径所致。以下是一些建议来解决这个问题：

##  tsconfig.json 

`webstorm` 新版本可以直接新建

```json
{
  "compilerOptions": {
    "target": "es2016",
    "module": "commonjs",
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "skipLibCheck": true,
    "paths": {
      "@/*": [
        "src/*"
      ]
    }
  }
}
```

以@开头代表src目录下

## vite.config.ts

配置好后 重新引入 没有红色波浪线但是 `vite` 不认识 @符号 运行项目还是会报错

![vite报错](https://images.lizhixu.cn/i/2024/04/09/12gyaig.png)

 这时候就需要在vite.config.ts中添加配置

```javascript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": path.join(__dirname, 'src')
    }
  }
})
```

如果path会报错 需要下载一下@types/node

```shell
npm i -D @types/node
```
