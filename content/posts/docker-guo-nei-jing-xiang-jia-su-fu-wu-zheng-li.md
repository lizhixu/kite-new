---
title: "docker 国内镜像加速服务整理"
slug: "docker-guo-nei-jing-xiang-jia-su-fu-wu-zheng-li"
description: "在云计算和云原生的环境下, 不可避免的会使用很多镜像创建容器. 在 Docker Hub 上有类似 mysql 这种 Docker 官方镜像 也有 portainer/portainer-ce 这种 已验证发布者 镜像 还有 mcr.microsoft.com/mssql/server 这种 赞助 OSS 镜像. 前两…"
date: "2024-07-04T03:40:00.000Z"
published: "2024-04-11T09:16:18.047Z"
updated: "2024-07-04T03:40:00.000Z"
category: "yun-wei"
tags: ["Linux","Docker"]
author: "JacyLi"
views: 183
featured: false
legacyId: 16
cover: "https://images.lizhixu.cn/i/2024/07/04/im3jwq-2.webp"
---

在云计算和云原生的环境下, 不可避免的会使用很多镜像创建容器. 在 [Docker Hub](https://hub.docker.com/) 上有类似 `mysql` 这种 `Docker 官方镜像` 也有 `portainer/portainer-ce` 这种`已验证发布者`镜像 还有 `mcr.microsoft.com/mssql/server`这种 `赞助 OSS` 镜像.

前两种镜像在拉取时都会向 docker.io 这个域名请求镜像目前个人使用感觉国内访问速度还可以不需要使用加速服务, 但是类似于`mcr.microsoft.com`,`gcr.io`,`k8s.gcr.io`,`quay.io` 等第三方提供存储服务的拉取镜像时会访问他们自己搭建的存储网站. 由于一些原因国内基本无法访问… 下面是我整理的一些面向这种 `赞助 OSS`镜像国内提供的加速服务, 持续更新.

## 镜像加速使用说明

`!!!`特别注意在使用Docker 尽量不要使用例如阿里云提供的这种镜像加速器添加`/etc/docker/daemon.json` 文件的方法如下所示:

```shell
sudo mkdir -p /etc/docker
sudo tee /etc/docker/daemon.json <<-'EOF'
{
  "registry-mirrors": ["https://xxxxxxx.mirror.aliyuncs.com"]
}
EOF
sudo systemctl daemon-reload
sudo systemctl restart docker
```

这种镜像添加之后你所使用的 Docker 实例在拉取镜像时无论是 `Docker 官方镜像` 还是 `已验证发布者` 都会只访问这个`mirror`所镜像的版本. 而镜像的同步往往是有延迟的. 这会带来一个问题如拉取`mysql`镜像无论是官方的提示代码`docker pull mysql`, 还是在`docker-compose.yml` 文件中编写 `image: mysql` 还是某些带`alpine`标签的它都会默认拉取 `latest`标签的镜像. 当你在官网上查询到比如 `mysql` 几天前才更新过, 但是如果你在镜像中拉取`latest`,`alpine` 等不带版本号的. 也许你会得到一个两年前的`latest`…

> 原因其实很简单, 解决办法就是每个镜像都添加一个版本号就可以了.但… 个人经验就是不要使用这种加速方式. 而且在拉取镜像时尽量填写每一个容器的版本号. 尽量少的使用`latest`,`alpine`等简化标签. 在容器部署时注意软件版本的统一性.

## 主流可用Docker镜像加速站列表汇总

以下是我自己整理的一些平时常用的镜像加速及所支持加速的仓库列表和使用说明的汇总, 不定时更新。

![上海交大通知](https://images.lizhixu.cn/i/2024/07/04/im3jwq-2.webp)

> 2024.6.6 国内镜像全军覆没，具体可以看 [Docker Hub 镜像加速器 github 汇总地址](https://gist.github.com/y0ngb1n/7e8f16af3242c7815e7ca2f0833d3ea6) 

2024.7.4更新

|                      DockerHub镜像仓库                       |         镜像加速器地址         |
| :----------------------------------------------------------: | :----------------------------: |
| [镜像使用说明](https://www.wangdu.site/?golink=aHR0cHM6Ly9kb2NrZXJodWIuaWN1Lw==) |    `https://dockerhub.icu`     |
|                                                              |      `https://docker.1panel.live`      |
|                                                              |         `https://hub.rat.dev`          |
| [DockerHub 镜像加速代理](https://www.wangdu.site/?golink=aHR0cHM6Ly9kb2NrZXIuYW55aHViLnVzLmtnLw==) | `https://docker.anyhub.us.kg`  |
| [Docker镜像加速站](https://www.wangdu.site/?golink=aHR0cHM6Ly9kb2NrZXIuY2t5bC5tZS8=) |    `https://docker.ckyl.me`    |
| [镜像使用说明](https://www.wangdu.site/?golink=aHR0cHM6Ly9kb2NrZXIuYXdzbDk1MjcuY24v) |  `https://docker.awsl9527.cn`  |
| [镜像使用说明](https://www.wangdu.site/?golink=aHR0cHM6Ly9kb2NrZXIuaHBjbG91ZC5jbG91ZC8=) | `https://docker.hpcloud.cloud` |
| [镜像使用说明](https://www.wangdu.site/?golink=aHR0cHM6Ly9kaXNsYWJhaW90Lnh5ei8=) |    `https://dislabaiot.xyz`    |
| [Docker Proxy 镜像加速](https://www.wangdu.site/?golink=aHR0cHM6Ly9kb2NrZXJwdWxsLmNvbS8=)（[来源地址](https://www.wangdu.site/?golink=aHR0cHM6Ly9saW51eC5kby90L3RvcGljLzExNDM0NQ==)） |    `https://dockerpull.com`    |
| [Docker Hub Container Image Library](https://www.wangdu.site/?golink=aHR0cHM6Ly9kb2NrZXIuZnh4ay5kZWR5bi5pby8=) | `https://docker.fxxk.dedyn.io` |
| [docker-registry-mirrors](https://www.wangdu.site/?golink=aHR0cHM6Ly9naXRodWIuY29tL2t1YmVzcmUvZG9ja2VyLXJlZ2lzdHJ5LW1pcnJvcnM=): 支持 Docker Hub, GitHub, Google, k8s, Quay, Microsoft 等镜像仓库. |       `dhub.kubesre.xyz`       |
| [AtomHub 可信镜像仓库平台 ](https://www.wangdu.site/?golink=aHR0cHM6Ly9hdG9taHViLm9wZW5hdG9tLmNuLw==)（只包含基础镜像，共336个） | `https://atomhub.openatom.cn`  |
| [DaoCloud 镜像站](https://www.wangdu.site/?golink=aHR0cHM6Ly9naXRodWIuY29tL0Rhb0Nsb3VkL3B1YmxpYy1pbWFnZS1taXJyb3I=) | `https://docker.m.daocloud.io` |

### ~~DaoCloud（失效）~~

[DaoCloud Mirror 官网](https://docs.daocloud.io/community/mirror.html) | [DaoCloud Mirror 仓库](https://github.com/DaoCloud/public-image-mirror)

#### 使用方法

- 增加前缀 (推荐方式). 比如：

```shell
k8s.gcr.io/coredns/coredns => m.daocloud.io/k8s.gcr.io/coredns/coredns 
```

- 支持镜像仓库的前缀替换. 比如：

```shell
k8s.gcr.io/coredns/coredns => k8s-gcr.m.daocloud.io/coredns/coredns
```

| 源站                    | 替换为                        |
| ----------------------- | ----------------------------- |
| cr.l5d.io               | l5d.m.daocloud.io             |
| docker.elastic.co       | elastic.m.daocloud.io         |
| docker.io               | docker.m.daocloud.io          |
| gcr.io                  | gcr.m.daocloud.io             |
| ghcr.io                 | ghcr.m.daocloud.io            |
| k8s.gcr.io              | k8s-gcr.m.daocloud.io         |
| registry.k8s.io         | k8s.m.daocloud.io             |
| mcr.microsoft.com       | mcr.m.daocloud.io             |
| nvcr.io                 | nvcr.m.daocloud.io            |
| quay.io                 | quay.m.daocloud.io            |
| registry.jujucharms.com | jujucharms.m.daocloud.io      |
| rocks.canonical.com     | rocks-canonical.m.daocloud.io |

`DaoCloud` 个人更推荐第一种添加前缀的方法

### ~~南京大学镜像（失效）~~

[南京大学镜像 官网](https://mirrors.nju.edu.cn/) | [南京大学镜像 GCR 文档](https://doc.nju.edu.cn/books/35f4a/page/gcr)| [通知文章 2022-03-25](https://sci.nju.edu.cn/9e/05/c30384a564741/page.htm)

镜像仓库的前缀替换. 比如：

```shell
gcr.io/cadvisor/cadvisor:v0.39.3 => gcr.nju.edu.cn/cadvisor/cadvisor:v0.39.3
```

| 源站            | 替换为                           |
| --------------- | -------------------------------- |
| gcr.io          | gcr.nju.edu.cn                   |
| k8s.gcr.io      | gcr.nju.edu.cn/google-containers |
| ghcr.io         | ghcr.nju.edu.cn                  |
| nvcr.io         | nvcr.nju.edu.cn                  |
| quay.io         | quay.nju.edu.cn                  |
| registry.k8s.io | k8s.mirror.nju.edu.cn            |

## 总结

目前只使用找到了这些站点, 有些以前使用的, 貌似因为带宽的问题不提供对外使用了. 暂时只收集到这么多, 以后有使用再收集更新~
