---
title: "在Vercel上部署Laravel应用程序"
slug: "zai-vercel-shang-bu-shu-laravel-ying-yong-cheng-xu"
description: "创建一个新的Laravel应用 Vercel配置 添加我们 api/index.php 入口点 vercel.json 文件 在项目的根目录下创建一个新的 vercel.json 文件，并包含以下内容： Serverless 首次访问速度慢问题 为了节省资源，需要常驻内存的 Serverless 都有一个冷却时间，大概…"
date: "2024-10-15T02:41:00.000Z"
published: "2024-08-20T02:54:22.327Z"
updated: "2024-10-15T02:41:00.000Z"
category: "php"
tags: ["PHP","Laravel","工具","Vercel"]
author: "JacyLi"
views: 97
featured: false
legacyId: 36
cover: "https://images.lizhixu.cn/i/2024/08/20/h1vg27-2.png"
---

## 创建一个新的Laravel应用

```shell
composer create-project laravel/laravel laravel-vercel-example
```

![image-20240820103101119](https://images.lizhixu.cn/i/2024/08/20/h1vg27-2.png)

## Vercel配置

### 添加我们`api/index.php`入口点

```php
// api/index.php
<?php

require __DIR__ . '/../public/index.php';
```

### `vercel.json`文件

在项目的根目录下创建一个新的`vercel.json`文件，并包含以下内容：

```json
// vercel.json
{
    "version": 2,
    "framework": null,
    //我们的应用程序本质上是一个单一的无服务器函数，我们将在接下来创建它。我们使用社区 vercel-php 运行时来设置环境，并自动安装Composer的依赖项。
    "functions": {
        "api/index.php": { "runtime": "vercel-php@0.7.1" }
    },
    //Vercel通过运行npm run build来构建我们的应用程序，但默认情况下，它会查找dist目录。然而，我们的资产实际上保存在public/build中，因此我们需要指示Vercel在哪里找到它们。
    "outputDirectory": "public",
    //第一个路由拦截对CSS和JS资产的请求，并将它们定向到适当的文件。所有其他请求都由我们的Laravel无服务器函数管理，如第二个路由所指定的。
    "routes": [
        {
            "src": "/build/(.*)",
            "dest": "/build/$1"
        },
        {
            "src": "/(.*)",
            "dest": "/api/index.php"
        }
    ],
    "env": {
        "APP_ENV": "production",
        "APP_DEBUG": "true",
        "APP_URL": "YOUR APP URL",

        "APP_CONFIG_CACHE": "/tmp/config.php",
        "APP_EVENTS_CACHE": "/tmp/events.php",
        "APP_PACKAGES_CACHE": "/tmp/packages.php",
        "APP_ROUTES_CACHE": "/tmp/routes.php",
        "APP_SERVICES_CACHE": "/tmp/services.php",
        "VIEW_COMPILED_PATH": "/tmp",

        "CACHE_DRIVER": "array",
        "LOG_CHANNEL": "stderr",
        "SESSION_DRIVER": "cookie"
    }
}
```

## Serverless 首次访问速度慢问题

为了节省资源，需要常驻内存的 Serverless 都有一个冷却时间，大概30分钟没有访问的服务将被停止，下次访问重新启动加载，这就产生初次访问或闲置一段时间后访问较慢的现象。此时需要在 `vercel.json` 中添加一个定时任务，每10分钟去访问一次

```json
{
  "crons": [{
    "path": "/",
    "schedule": "0 0/10 * * * ?"
  }]
}
```

> but 免费版不支持一天多次定时任务，需要自己去设定时任务
