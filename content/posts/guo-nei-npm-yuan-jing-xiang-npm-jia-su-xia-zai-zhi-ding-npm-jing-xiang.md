---
title: "国内npm源镜像（npm加速下载）指定npm镜像"
slug: "guo-nei-npm-yuan-jing-xiang-npm-jia-su-xia-zai-zhi-ding-npm-jing-xiang"
description: "指定npm镜像 常用镜像源地址 - npm 官方原始镜像网址：https://registry.npmjs.org/ - 淘宝 NPM 镜像：http://registry.npmmirror.com - 阿里云 NPM 镜像：https://npm.aliyun.com - 腾讯云 NPM 镜像：https://mi…"
date: "2025-12-23T16:00:00.000Z"
published: "2025-12-24T16:50:43.762Z"
updated: "2025-12-23T16:00:00.000Z"
category: "qian-duan"
tags: ["javascript"]
author: "JacyLi"
views: 26
featured: false
legacyId: 53
---

## 指定npm镜像

### 常用镜像源地址

- npm 官方原始镜像网址：https://registry.npmjs.org/
- **淘宝** NPM 镜像：http://registry.npmmirror.com
- **阿里云** NPM 镜像：https://npm.aliyun.com
- **腾讯云** NPM 镜像：https://mirrors.cloud.tencent.com/npm/
- **华为云** NPM 镜像：https://mirrors.huaweicloud.com/repository/npm/
- 网易 NPM 镜像：https://mirrors.163.com/npm/
- 中国科学技术大学开源镜像站：http://mirrors.ustc.edu.cn/
- 清华大学开源镜像站：https://mirrors.tuna.tsinghua.edu.cn/

**注：腾讯、华为、阿里的镜像站基本上比较全**

### 配置方法

**使用淘宝镜像源加速 NPM（最新）**
```bash
npm config set registry https://registry.npmmirror.com
```

**使用淘宝镜像源（之前的）**
```bash
npm config set registry https://registry.npm.taobao.org
```

**使用阿里云镜像源加速 NPM**
```bash
npm config set registry https://npm.aliyun.com
```

**使用腾讯云镜像源加速 NPM**
```bash
npm config set registry http://mirrors.cloud.tencent.com/npm/
```

**使用华为云镜像源加速 NPM**
```bash
npm config set registry https://mirrors.huaweicloud.com/repository/npm/
```

**返回npm官方原始镜像**
```bash
npm config set registry https://registry.npmjs.org/
```

**通用配置格式**
```bash
npm config set registry <镜像网址>
```

**查看当前的镜像源**
```bash
npm config get registry
```

## 使用nrm管理npm镜像（推荐方式）

### 什么是nrm

nrm 是一个 npm 源管理器，允许你快速地在 npm 源间切换。

### 安装nrm

```bash
npm install -g nrm
```

### 使用方法

**查看可选的源**
```bash
nrm ls
```

**切换源**

如果要切换到taobao源，执行命令：
```bash
nrm use taobao
```

**测试速度**
```bash
nrm test
```

---
