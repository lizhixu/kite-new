---
title: "Git 解决 would clobber existing tag 问题"
slug: "git-jie-jue-would-clobber-existing-tag-wen-ti"
description: "在用Git去更新代码的时候有遇到下面的问题： 原因 原因是删了原有的一个 tag ，然后重新创建了一个相同名字的 tag 与本地冲突。 解决方案 强制刷新一下本地的 tags 参考：https://stackoverflow.com/questions/58031165/how-to-get-rid-of-would-…"
date: "2023-12-11T03:38:00.000Z"
published: "2023-12-11T03:39:27.608Z"
updated: "2023-12-11T03:38:00.000Z"
category: "yun-wei"
tags: ["Git"]
author: "JacyLi"
views: 58
featured: false
legacyId: 10
---

在用Git去更新代码的时候有遇到下面的问题：

```bash
> git pull --tags origin master 
From https://github.com/MY/REPO 
 * branch            master     -> FETCH_HEAD 
 ! [rejected]        latest     -> latest  (would clobber existing tag) 
  9428765..935da94  master     -> origin/master 
```

## 原因

原因是删了原有的一个 `tag` ，然后重新创建了一个相同名字的 `tag` 与本地冲突。

## 解决方案

```shell
git fetch --tags -f 
```

强制刷新一下本地的 `tags`

[参考：https://stackoverflow.com/questions/58031165/how-to-get-rid-of-would-clobber-existing-tag](https://stackoverflow.com/questions/58031165/how-to-get-rid-of-would-clobber-existing-tag)
