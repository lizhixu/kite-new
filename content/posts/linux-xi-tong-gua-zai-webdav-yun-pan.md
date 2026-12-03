---
title: "Linux系统挂载WebDAV云盘"
slug: "linux-xi-tong-gua-zai-webdav-yun-pan"
description: "最近发现国内有很多野鸡云盘，特别是在群里经常看见有人宣传自己的云盘，容量大概几G到一两T不等。云盘系统部署难度不高，只要第三方免费空间来对接，配合开源网盘系统即可搭建，目前主流的网盘系统都支持 WebDAV 连接方式，在 windows 系统下链接 WebDAV 以及是很常见的事情，如果能在 Linux 下链接 Web…"
date: "2024-05-23T07:45:00.000Z"
published: "2024-05-23T07:41:37.646Z"
updated: "2024-05-23T07:45:00.000Z"
category: "yun-wei"
tags: ["Linux","cmd"]
author: "JacyLi"
views: 150
featured: false
legacyId: 21
cover: "https://images.lizhixu.cn/i/2024/05/23/pf5ayc-2.jpg"
---

![maxresdefault](https://images.lizhixu.cn/i/2024/05/23/pf5ayc-2.jpg)

最近发现国内有很多野鸡云盘，特别是在群里经常看见有人宣传自己的云盘，容量大概几G到一两T不等。云盘系统部署难度不高，只要第三方免费空间来对接，配合开源网盘系统即可搭建，目前主流的网盘系统都支持 WebDAV 连接方式，在 windows 系统下链接 WebDAV 以及是很常见的事情，如果能在 Linux 下链接 WebDAV变成本地磁盘，那么可以把部分文件放置在 WebDAV 空间，甚至还可以通过网页转成外链链接。

## 安装davfs2工具

```shell
# CentOS
yum install davfs2

# Ubuntu/Debian
apt install davfs2
```

## 挂载 WebDAV 磁盘

如果不使用 root 用户挂载，可能经常会出现文件在其他地方修改之后普通用户无法读写，所有建议 root 用户挂载。

先在 Linux 系统上创建个要挂载的文件目录，再挂WebDAV到本地目录，和平时挂载U盘形式一样

```shell
mkdir /cloud
mount -t davfs https://pan.cloud.com/dav /cloud
```

然后输入账号密码即可。

安装完成后即可使用，但是如果不加设置，可能会出现以下问题：

```shell
/sbin/mount.davfs: mounting failed; the server does not support WebDAV
```

需要设置配置文件：

```bash
sudo vim /etc/davfs2/davfs2.conf
```

找到 `ignore_dav_header` 这一行（可能是被注释的）（可以在命令模式下使用 `/ignore_dav_header` 快速定位，找到后按 ESC），去掉其注释符号，并且将后面的 0 改为 1，结果如下：

```bash
ignore_dav_header 1
```

这是因为 WebDAV 服务器不支持 Class 1，修改之后可以使 davfs 跳过 Class 1 的验证，之后再进行挂载就不会有问题了。

## 开机自动挂载

普通挂载后，重启就会发现通过 WebDAV 挂载的磁盘没有了，也就意味着你每次重启 Linux 系统，都需要重新挂载，这时候需要更改几个设置来实现开机自动挂载。

**第一步、编辑 davfs2.conf 配置文件，将 use_locks 的1改为0**

```shell
vim /etc/davfs2/davfs2.conf 
```

![image-20211012153936525](https://images.lizhixu.cn/i/2024/05/23/pftxkm-2.jpg)

**第二步、修改secrets文件，添加账号信息**

```shell
vim /etc/davfs2/secrets
```

在底部添加账号信息，如

```shell
https://pan.cloud.com/dav user password
```

**第三步、添加开机挂载命令**

```shell
vim /etc/rc.local
```

末尾添加挂载命令，和挂在U盘一样

```shell
mount -t davfs https://pan.cloud.com/dav /cloud
```

重启即可自动挂载。

**最后一步、测试**

输入` df -h` 查看是否成功

![检查是否成功](https://images.lizhixu.cn/i/2024/05/23/pmkkej-2.jpg)

不错，1.3T空间，手到擒来。

**值得注意的是，如果开机没有自动挂载，有可能是rc.local文件没有权限，需要先执行`chmod +x /etc/rc.local`再重启系统。WebDAV服务商网络连接质量好的话，使用将非常顺滑，而且不占用本地磁盘空间。国外的VPS可以使用国外的知名的云盘运营商，他们的链路质量相对比较优秀，国内的大部分野鸡云也会提供该选项，但是有跑路的风险，无论如何，这羊毛是可以试试的**

## 卸载挂载

```bash
cd /
fusermount -u /cloud
```
