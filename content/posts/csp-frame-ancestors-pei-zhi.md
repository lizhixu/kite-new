---
title: "CSP：frame-ancestors 配置"
slug: "csp-frame-ancestors-pei-zhi"
description: "frame-ancestors 是一个 HTTP 响应头，它被用来定义一个页面可以被哪些 URL 嵌入到 , , 或 标签中。这个头可以帮助防止点击劫持攻击（clickjacking）。 1. CSP 配置 frame-ancestors 规则中应该包括： 1. 嵌入地址 2. 被嵌入地址 3. 'self' 4. 嵌…"
date: "2024-07-10T03:45:00.000Z"
published: "2024-07-10T03:45:38.205Z"
updated: "2024-07-10T03:45:00.000Z"
category: "qian-duan"
tags: ["javascript","html"]
author: "JacyLi"
views: 60
featured: false
legacyId: 34
---

`frame-ancestors` 是一个 HTTP 响应头，它被用来定义一个页面可以被哪些 URL 嵌入到 `<frame>`, `<iframe>`, `<embed>` 或 `<object>` 标签中。这个头可以帮助防止点击劫持攻击（clickjacking）。

## 1. CSP 配置

`frame-ancestors` 规则中应该包括：

1. 嵌入地址
2. 被嵌入地址
3. 'self'
4. 嵌入协议

## 2. 示例配置

假设您需要允许以下源嵌入页面内容：

- 嵌入地址：HTTP 协议的 `117.146.223.166` 任意端口
- 被嵌入地址：HTTPS 协议的 `appapi.yjdp.komect.com` 任意端口

以下是一个完整的配置示例：

### Nginx 配置

```nginx
server {
    listen 80;
    server_name example.com;

    location / {
        add_header Content-Security-Policy "frame-ancestors 'self' http: https: 117.146.223.166:* appapi.yjdp.komect.com";
        # 其他配置
    }
}
```

### Apache 配置

```shell
<IfModule mod_headers.c>
    Header set Content-Security-Policy "frame-ancestors 'self' http://117.146.223.166:* https://appapi.yjdp.komect.com"
</IfModule>

# 其他配置
```

### 注意事项

1. **明确端口**：必须明确指定每个允许的端口。
2. **安全性**：确保只允许可信的源和端口。
3. **测试**：在生产环境部署前，确保在测试环境中验证 CSP 配置的正确性。

通过这种方式，你可以确保你的 `frame-ancestors` 配置能够覆盖所有需要的源和端口。

> 参考地址：[CSP：frame-ancestors](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Content-Security-Policy/frame-ancestors)

## 3. IP段

在 `Content-Security-Policy` (CSP) 中，`frame-ancestors` 指令不支持通配符规则（例如 `10.255.*.*`）直接使用。你不能使用通配符来匹配 IP 地址段。必须明确地列出所有允许的源。

不过，你可以使用 CIDR 表示法来指定 IP 地址范围。这种表示法使用一个 IP 地址和一个斜杠加上一个数字来表示子网。例如，`10.255.0.0/16` 表示从 `10.255.0.0` 到 `10.255.255.255` 的范围。
