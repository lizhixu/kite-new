---
title: "serv00 中 MySQL 代理到公网访问"
slug: "serv00-zhong-mysql-dai-li-dao-gong-wang-fang-wen"
description: "介绍 Serv00 是一个提供免费虚拟主机的平台，其托管平台使用的是 FreeBSD 系统，而不是 Linux。每个账号有效期为 10年 ，超过三个月不登录 Panel 以及 SSH 则会被删除账号。以下是 Serv00 提供的服务概览： - 存储空间：3 GB - 每月流量：无限制 - 网站数量：100 - MySQ…"
date: "2024-10-31T10:28:00.000Z"
published: "2024-10-31T10:29:44.544Z"
updated: "2024-10-31T10:28:00.000Z"
category: "mysql"
tags: ["MySQL","工具","serv00"]
author: "JacyLi"
views: 63
featured: false
legacyId: 42
cover: "https://images.lizhixu.cn/i/2024/10/31/t2dxlh-2.png"
---

## 介绍

**Serv00** 是一个提供免费虚拟主机的平台，其托管平台使用的是 **FreeBSD** 系统，而不是 Linux。每个账号有效期为 **10年**，超过三个月不登录 Panel 以及 SSH 则会被删除账号。以下是 Serv00 提供的服务概览：

- 存储空间：3 GB
- 每月流量：无限制
- 网站数量：100
- MySQL 数据库：10 个
- PostgreSQL 数据库：3 个
- MongoDB 数据库：3 个
- GIT/SVN/HG 仓库：3 个
- TCP/UDP 端口：3 个
- PHP 解释器：3 个
- 系统进程：20 个
- RAM：512MB
- 备份：7 天
- 服务器放置：欧盟
- 免费子域名：`username.serv00.net`
- 技术支持：只有论坛 SLA，不支持现代技术
- SSH 访问：支持
- SSH 隧道：不支持
- 远程数据库访问：不支持
- 固态硬盘：支持
- 没有广告：支持

## 设置 haproxy 代理

### 前置条件

1. 新增两个端口，建议随机生成

   ![image-20241031175749914](https://images.lizhixu.cn/i/2024/10/31/t2dxlh-2.png)

2. SSH

   ![image-20241031181355735](https://images.lizhixu.cn/i/2024/10/31/tzr792-2.png)

   ![image-20241031181439269](https://images.lizhixu.cn/i/2024/10/31/u08t65-2.png)

   3. 设置可以运行自己的业务

      ![image-20241031182126645](https://images.lizhixu.cn/i/2024/10/31/u4c761-2.png)

### 具体流程

使用 SSH工具登录链接到serv00，根目录创建文件

```bash
mkdir  haproxy
```

执行下面这个命令（其它版本未测试请选择一样的版本以免出问题）

```bash
wget http://www.haproxy.org/download/3.0/src/haproxy-3.0.3.tar.gz
```

代理为啥不选用 nginx 那是因为没 root 权限且虚拟机上已经有 nginx（然鹅不能手动更修改配置脑壳痛）
下载完解压：

```bash
tar xzf /haproxy-3.0.3.tar.gz
```

然后进入解压文件夹：

```bash
cd haproxy-3.0.3
```

编译： 

```txt
gmake TARGET=freebsd
```

安装：

```bash
gmake PREFIX=~/haproxy install
```

然后到目录下 ：

```bash
cd  ~/haproxy
```

创建文件夹 ：

```bash
mkdir etc
```

进入文件夹创建配置文件 haproxy.cfg 内容如下：

```txt
vim haproxy.cfg
```

```shell
global
    log 127.0.0.1 local0
    daemon
    maxconn 736

defaults
    log     global
    mode    tcp
    option  tcplog
    option  dontlognull
    retries 3
    timeout connect 5000ms
    timeout client  50000ms
    timeout server  50000ms
    timeout queue   1000ms
    timeout check   5000ms
    maxconn 736

frontend db-proxy
    bind *:6532 #数据库公网对外暴露端口需到serv00面板放行的端口号自行创建定义
    default_backend db-servers

backend db-servers
    mode tcp
    balance roundrobin
    server db1 mysqlX.serv00.com:3306 check #创建mysql服务后自行到面板上看（X代表你服务序列号）

listen stats
    mode http
    bind *:4567 #haproxy监控页面端口需到serv00面板放行的端口号自行创建定义
    stats enable
    log global
    stats uri /haproxy-status #登录链接自定义我的反正就这么写的
    stats auth 登录账号自定义:登录密码自定义
```

> 如果报错 `sbin/haproxy.main()] Cannot raise FD limit to 1512, limit is 1500.` maxconn 两个往下调整

**都准备完毕启动 haproxy：**

```ruby
~/haproxy/sbin/haproxy -f ~/haproxy/etc/haproxy.cfg
```

![image-20241031173713055](https://images.lizhixu.cn/i/2024/10/31/sv91nx-2.png)

### 访问

访问 haproxy 监控页面：`自己账号.serv00.net:4567/haproxy-status`

![image-20241031182523314](https://images.lizhixu.cn/i/2024/10/31/u6p5wj-2.png)

**连接mysql服务：**

> 主机名：自己账号.serv00.net
> 端口号：6532

![image-20241031182708756](https://images.lizhixu.cn/i/2024/10/31/u7sz7n-2.png)

[^参考地址]: https://linux.do/t/topic/181096

### 重启任务

```shell
killall -9 haproxy && ~/haproxy/sbin/haproxy -f ~/haproxy/etc/haproxy.cfg
```
