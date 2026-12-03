---
title: "git-bash终端配置"
slug: "git-bash-zhong-duan-pei-zhi"
description: "在开发的过程中, 我们可能需要使用大量的命令行工具, 或者远程连接到服务器进行操作. 然而, 由于 Window 自带的 CMD 和 PowerShell 都不太好用, 而且在 Window 下的命令又与 Linux 和 MacOS 的命令不太一样, 如果需要经常跨平台操作, 学习 Window 的命令行命令无疑是增加了学习成本, 因此十分需要配置通用命令的工具。"
date: "2023-11-02T12:30:00.000Z"
published: "2023-11-02T15:10:45.306Z"
updated: "2023-11-02T12:30:00.000Z"
category: "yun-wei"
tags: ["Git","cmd","环境配置"]
author: "JacyLi"
views: 83
featured: false
legacyId: 8
cover: "https://images.lizhixu.cn/i/2023/11/02/10zxlfs-2.png"
---

## WIN终端配置

直接添加新配置文件，命令行选中 bash 安装位置即可。

![WIN终端配置Git-bash](https://images.lizhixu.cn/i/2023/11/02/10zxlfs-2.png)

需要注意的是配置 bash win11可能会出现记不住历史命令的情况，需要手动配置：

编辑 Git 安装目录下的 etc 目录中的 `bash.bashrc` 文件

结尾或者任意处，添加一行

```bash
PROMPT_COMMAND='history -a' 
```

![屏幕截图 2023-11-02 224931](https://images.lizhixu.cn/i/2023/11/02/118cm1x-2.png)

如果终端中中文有问题可在 `bash.bashrc` 文件中添加中文支持

```bash
# support chinese
export LANG="zh_CN.UTF-8"
export LC_ALL="zh_CN.UTF-8"
```



## JetBrains 配置（以 PhpStorm 为例）

设置中 `Tools -> Terminal`

![Tools -> Terminal](https://images.lizhixu.cn/i/2023/11/02/11d0pne-2.png)

## VSCODE 配置

设置中搜素 `bash` 配置即可

![VSCODE 配置](https://images.lizhixu.cn/i/2023/11/02/12576gs-2.png)
