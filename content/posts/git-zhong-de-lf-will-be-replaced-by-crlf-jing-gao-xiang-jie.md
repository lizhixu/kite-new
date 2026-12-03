---
title: "Git中的“LF will be replaced by CRLF”警告详解"
slug: "git-zhong-de-lf-will-be-replaced-by-crlf-jing-gao-xiang-jie"
description: "我们都知道，在Windows中使用CRLF标识一行的结束，而在 Linux/UNIX 系统中只使用 LF 标识一行的结束。CRLF即 Carriage-Return Line-Feed 的缩写。 通常情况下，Git 库不会自动修改文件内容，但是默认会将入库的文件的行尾符设置为LF，会将检出的文件的行尾符设置为CRLF。…"
date: "2023-11-07T15:30:00.000Z"
published: "2023-11-07T15:53:55.707Z"
updated: "2023-11-07T15:30:00.000Z"
category: "yun-wei"
tags: ["Git","Linux","cmd","环境配置"]
author: "JacyLi"
views: 110
featured: false
legacyId: 9
cover: "https://images.lizhixu.cn/i/2023/11/07/12u3v6c-2.png"
---

我们都知道，在Windows中使用CRLF标识一行的结束，而在 Linux/UNIX 系统中只使用 LF 标识一行的结束。CRLF即 `Carriage-Return Line-Feed` 的缩写。

通常情况下，Git 库不会自动修改文件内容，但是默认会将入库的文件的行尾符设置为LF，会将检出的文件的行尾符设置为CRLF。但是在执行如下操作时出现如下警告：

![crlf](https://images.lizhixu.cn/i/2023/11/07/12u3v6c-2.png)

```bash
C:\Sam\works\bba-master>git add mywebdav.conf
warning: LF will be replaced by CRLF in mywebdav.conf.
The file will have its original line endings in your working directory.
```

> 说明：工作目录中的 mywebdav.conf 文件的行尾是 LF ，但是这里在即将入 Git 库之前，却将 LF 转换为 CRLF 。所以给出警告。该警告无伤大雅，因为在 Git 库中的该文件仍然以 LF 为行尾。

但是如何去除该警告呢？Git的CRLF相关特性与gitattributes文件中的设置相关。

在工作目录中，我们可以通过设置eol属性控制一个文件的行尾为 CRLF 或 LF 。我们也可以通过设置 core.eol 属性控制当前 Git 库中的所有文件的行尾为 CRLF 或 LF 。我们还可以设置 core.autocrlf 属性以覆盖 core.eol 属性的设置。如果要设置工作目录中的文件的行尾总是CRLF，而 Git 库中的文件的行尾总是 LF ，可以 `core.autocrlf=true`。

### 查看 core.autocrlf 属性

默认 core.autocrlf 属性设置如下。

```bash
C:\Sam\works\bba-master>git config --global --get core.autocrlf

C:\Sam\works\bba-master>git config --get core.autocrlf
true
```

### 设置core.autocrlf属性
设置core.autocrlf属性为false，去除警告如下（只是眼不见心不烦罢了）。

```bash
git config core.autocrlf false
git config --get core.autocrlf
false
```
