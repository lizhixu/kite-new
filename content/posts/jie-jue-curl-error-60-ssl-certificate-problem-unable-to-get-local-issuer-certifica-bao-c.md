---
title: "解决 cURL error 60: SSL certificate problem: unable to get local issuer certifica 报错"
slug: "jie-jue-curl-error-60-ssl-certificate-problem-unable-to-get-local-issuer-certifica-bao-c"
description: "今天在做本地环境开发阿里云短信验证时报错：cURL error 60: SSL certificate problem: unable to get local issuer certificate (see https://curl.haxx.se/libcurl/c/libcurl-errors.html) 解决办…"
date: "2024-08-20T08:19:00.000Z"
published: "2024-08-20T08:20:23.737Z"
updated: "2024-08-20T08:19:00.000Z"
category: "php"
tags: ["PHP","环境配置"]
author: "JacyLi"
views: 25
featured: false
legacyId: 37
cover: "https://images.lizhixu.cn/i/2024/08/20/qpsnnc-2.png"
---

今天在做本地环境开发阿里云短信验证时报错：cURL error 60: SSL certificate problem: unable to get local issuer certificate (see https://curl.haxx.se/libcurl/c/libcurl-errors.html)

解决办法

进入：[https://curl.se/docs/caextract.html](https://curl.se/docs/caextract.html)

![image-20240820161544596](https://images.lizhixu.cn/i/2024/08/20/qpsnnc-2.png)

下载最新版 Cacert.pem
复制这个文件到php的安装目录下，如下图所示

![image-20240820161648245](https://images.lizhixu.cn/i/2024/08/20/qqepwp-2.png)

打开php.ini文件，搜索curl.cainfo 去掉前面的 # 注释 填上该文件的绝对路径，如下图所示： 

![image-20240820161446826](https://images.lizhixu.cn/i/2024/08/20/qp7l6f-2.png)

*注意*：如果按照上面这个方式还报错的可能就是 openssl 没有开启，php的 openssl 扩展需要开启 

![img](https://images.lizhixu.cn/i/2024/08/22/ibfov3-2.png)
