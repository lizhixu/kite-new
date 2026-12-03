---
title: "lrzsz 说明文档"
slug: "lrzsz-shuo-ming-wen-dang"
description: "1. lrzsz简介 lrzsz是一款功能强大、使用便捷的Linux/Unix系统下的文件传输工具。它基于Zmodem协议，可以实现与Windows等不同操作系统之间的文件传输。lrzsz主要由两个命令组成： - rz: 用于将本地文件上传到远程服务器。 - sz: 用于将远程服务器上的文件下载到本地。 2. lrzs…"
date: "2024-11-08T05:56:00.000Z"
published: "2024-11-08T05:56:39.453Z"
updated: "2024-11-08T05:56:00.000Z"
category: "yun-wei"
tags: ["Linux","命令"]
author: "JacyLi"
views: 60
featured: false
legacyId: 43
---

### 1. lrzsz简介

lrzsz是一款功能强大、使用便捷的Linux/Unix系统下的文件传输工具。它基于Zmodem协议，可以实现与Windows等不同操作系统之间的文件传输。lrzsz主要由两个命令组成：

- **rz:** 用于将本地文件上传到远程服务器。
- **sz:** 用于将远程服务器上的文件下载到本地。

### 2. lrzsz安装

#### 2.1 包管理器安装

大多数Linux发行版都提供了lrzsz的安装包。您可以使用相应的包管理器进行安装：

- Debian/Ubuntu:

  ```bash
  sudo apt install lrzsz
  ```

- CentOS/RHEL:

  ```bash
  sudo yum install lrzsz
  ```

#### 2.2 源码编译安装

如果您需要安装特定版本的lrzsz，或者无法通过包管理器找到，可以从官网下载源码进行编译安装。

1. 下载源码：

   ```bash
   wget https://www.ohse.de/uwe/releases/lrzsz-0.12.20.tar.gz  # 请替换为最新版本
   ```
   > 地址：https://www.ohse.de/uwe/software/lrzsz.html

2. 解压并编译：

   ```bash
   tar zxvf lrzsz-0.12.20.tar.gz
   cd lrzsz-0.12.20
   ./configure
   make
   sudo make install
   ```

### 3. lrzsz使用

#### 3.1 上传文件

- 打开终端，连接到远程服务器。

- 执行 `rz` 命令：

  ```bash
  rz
  ```
  
  系统会提示您选择要上传的文件。

#### 3.2 下载文件

- 打开终端，连接到远程服务器。

- 执行 `sz` 命令，后跟要下载的文件名：

  ```bash
  sz filename
  ```

  系统会将指定文件下载到您的本地目录。

#### 3.3 常用选项

- **-b, --binary:** 以二进制方式传输。
- **-a, --ascii:** 以文本方式传输。
- **-y:** 自动确认所有提示。
- **-e:** 强制转义控制字符。
- **-c, --with-crc:** 使用16位CRC。

**示例：**

```bash
# 上传文件，以二进制方式传输，并自动确认所有提示
rz -by

# 下载文件，以文本方式传输
sz -a filename
```

### 4. 常见问题

- **无法找到命令：** 确保lrzsz已经安装并且在PATH环境变量中。
- **传输速度慢：** 可以尝试调整网络设置或使用更快的传输协议。
- **传输失败：** 检查文件权限、网络连接以及Zmodem配置。

### 5. 其他

- **SecureCRT配置：** 在SecureCRT中，可以配置上传和下载的目录。
- **与其他工具比较：** lrzsz相比于scp、sftp等工具，操作更加简单，适合新手使用。

### 总结

lrzsz是一款功能强大、易于使用的文件传输工具。通过本文的介绍，您应该已经掌握了lrzsz的基本使用方法。在实际应用中，您可以根据自己的需求灵活运用lrzsz提供的各种选项。

**注意：** 本文档仅提供基本的使用说明，更多高级功能和配置选项请参考lrzsz的官方文档。

**希望这份文档对您有所帮助！**

**如果您还有其他问题，欢迎随时提出。**

**想了解更多关于lrzsz的详细信息，可以参考以下链接：**

- **Linux上传下载神器之lrzsz:** https://www.cnblogs.com/wanng/p/lrzsz-tools.html
