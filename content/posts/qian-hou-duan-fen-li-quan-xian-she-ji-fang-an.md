---
title: "前后端分离权限设计方案"
slug: "qian-hou-duan-fen-li-quan-xian-she-ji-fang-an"
description: "项目的基础框架 一些实现细节方案 api 动态权限， token 过期刷新，前后端交互等等实现的细节 1. 权限控制 基本方案 - 菜单（针对前端菜单展示） - 按钮 or 功能（针对后端接口，每一个接口都可以视为一个功能） 设计详解 - 前端权限的通用的解决方案：用户登录获取的用户信息中携带用户角色、可查看功能（按钮…"
date: "2024-04-09T08:45:00.000Z"
published: "2024-04-09T08:46:01.172Z"
updated: "2024-04-09T08:45:00.000Z"
category: "php"
tags: ["PHP"]
author: "JacyLi"
views: 50
featured: false
legacyId: 14
cover: "https://images.lizhixu.cn/i/2023/07/05/md04si-2.png"
---

## 项目的基础框架

![基础框架设计](https://images.lizhixu.cn/i/2023/07/05/md04si-2.png)

## 一些实现细节方案

`api` 动态权限，`token` 过期刷新，前后端交互等等实现的细节

### 1. 权限控制

#### 基本方案

- 菜单（针对前端菜单展示）
- 按钮 or 功能（针对后端接口，每一个接口都可以视为一个功能）

#### 设计详解

- 前端权限的通用的解决方案：用户登录获取的用户信息中携带用户角色、可查看功能（按钮），系统根据角色区分要显示菜单、功能。eg：

```json
{
    userInfo: {
        username: 'admin',
        name: 'wxuns',
        avatar: 'https://portrait.gitee.com/uploads/avatars/user/493/1481349_wxuns_1578952510.png',
    },
    roles: 'admin',
    permission: [
        'sys_crud_btn_add',
        'sys_crud_btn_export',
        'sys_menu_btn_add',
        'sys_menu_btn_edit',
        'sys_menu_btn_del',
        'sys_role_btn1',
        'sys_role_btn2',
        'sys_role_btn3',
        'sys_role_btn4',
        'sys_role_btn5',
        'sys_role_btn6',
    ]
}
```

- 后端方案（初步）
  -

### 2. 鉴权

> 推荐方案：JWT

- JWT 优势
  
  - 简洁：JWT Token数据量小，传输速度也很快
  - 因为JWT Token是以JSON加密形式保存在客户端的，所以JWT是跨语言的，原则上任何web形式都支持
  - 单点登录友好：使用Session进行身份认证的话，由于cookie无法跨域，难以实现单点登录。但是，使用token进行认证的话， token可以被保存在客户端的任意位置的内存中，不一定是cookie，所以不依赖cookie，不会存在这些问题
  - 适合移动端应用：使用Session进行身份认证的话，需要保存一份信息在服务器端，而且这种方式会依赖到Cookie（需要 Cookie 保存 SessionId），所以不适合移动端
  - 适合前后端分离项目：减少跨域带来的问题
- JWT 组成

```php
xxxxx.yyyyy.zzzzz
JWTString=Base64(Header).Base64(Payload).HMACSHA256(base64UrlEncode(header)+"."+base64UrlEncode(payload),secret)
```

- Payload 内容

```json
'exp' (Expiration Time) Claim
'nbf' (Not Before Time) Claim
'iss' (Issuer) Claim
'aud' (Audience) Claim
'jti' (JWT ID) Claim
'iat' (Issued At) Claim
'sub' (Subject) Claim
'data'(id,name)
```

- JWT续签【可选】
  - 用户登录签发 `token` 返回前端（token失效1小时），然后将 `token` 作为键值记录至 `redis` ,当有续签请求时从 `redis` 读取，成功则签发新的 `token`，记录新的续签
  - 续签方式：在前端接口 `request` 时主动解析JWT，读取 `token` 是否过期，过期主动续签，续签成功携带新的 `token` 请求，失败则重新登录
