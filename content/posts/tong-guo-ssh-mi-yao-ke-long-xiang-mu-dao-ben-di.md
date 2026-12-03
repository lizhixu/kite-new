---
title: "通过ssh密钥克隆项目到本地"
slug: "tong-guo-ssh-mi-yao-ke-long-xiang-mu-dao-ben-di"
description: "生成 public key 1. 输入命令 2. 查看你生成的 ssh public key - 文件绝对路径为 C:\\Users\\xx\\.ssh\\id rsa.pub - 用记事本打开 id rsa.pub 并复制所有 添加 ssh 公钥 点击个人头像→【Settings】→【SSH and GPG keys】→【N…"
date: "2024-07-16T04:25:00.000Z"
published: "2024-07-16T04:25:45.660Z"
updated: "2024-07-16T04:25:00.000Z"
category: "yun-wei"
tags: ["Git","cmd","Linux","工具"]
author: "JacyLi"
views: 70
featured: false
legacyId: 35
cover: "https://images.lizhixu.cn/i/2024/07/16/k3lqe1-2.png"
---

## 生成 public key

### 1. 输入命令

```shell
ssh-keygen -t rsa -C "你的邮箱"
```

### 2. 查看你生成的 ssh public key

- 文件绝对路径为`C:\Users\xx\.ssh\id_rsa.pub`
- 用记事本打开`id_rsa.pub`并复制所有

## 添加 ssh 公钥

点击个人头像→【Settings】→【SSH and GPG keys】→【New SSH key】→为你的公钥取个名称→将刚刚复制的公钥代码粘贴到此处

![image-20240716121530307](https://images.lizhixu.cn/i/2024/07/16/k3lqe1-2.png)

### 本地验证

```shell
ssh -T git@github.com
```

### SourceTree添加ssh密钥

![image-20240716122055586](https://images.lizhixu.cn/i/2024/07/16/k6otax-2.png)

### 克隆项目

![image-20240716122236779](https://images.lizhixu.cn/i/2024/07/16/k7rk54-2.png)

命令 clone 也不再需要密码

![image-20240716122413689](https://images.lizhixu.cn/i/2024/07/16/k8tfeb-2.png)
