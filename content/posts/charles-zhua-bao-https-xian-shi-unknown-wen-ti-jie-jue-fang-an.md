---
title: "Charles 抓包 HTTPS 显示 Unknown 问题解决方案"
slug: "charles-zhua-bao-https-xian-shi-unknown-wen-ti-jie-jue-fang-an"
description: "问题描述 抓包时遇到问题： HTTP 协议接口可以正常抓取，但 HTTPS 一直显示 unknown 问题原因 默认情况下，Charles 只能抓取 HTTP 的包。手机访问 APP 接口时出现 unknown，是因为 HTTPS 接口需要证书信任。 --- 解决步骤 第一步：安装并信任 Charles 根证书（电脑端…"
date: "2026-03-12T04:45:00.000Z"
published: "2026-03-12T04:50:29.823Z"
updated: "2026-03-12T04:45:00.000Z"
category: "yun-wei"
tags: ["运维","Charles","抓包","测试"]
author: "JacyLi"
views: 26
featured: false
legacyId: 55
cover: "https://images.lizhixu.cn/i/2026/03/12/ibzux6-2.png"
---

## 问题描述

抓包时遇到问题：**HTTP 协议接口可以正常抓取，但 HTTPS 一直显示 unknown**

![问题截图](https://images.lizhixu.cn/i/2026/03/12/ibzux6-2.png)

### 问题原因

默认情况下，Charles 只能抓取 HTTP 的包。手机访问 APP 接口时出现 unknown，是因为 HTTPS 接口需要证书信任。

---

## 解决步骤

### 第一步：安装并信任 Charles 根证书（电脑端）

#### 1.1 安装证书

打开 Charles，依次点击：**Help → SSL Proxying → Install Charles Root Certificate**

![证书安装入口](https://images.lizhixu.cn/i/2026/03/12/icbp17-2.png)

点击安装证书：

![安装证书](https://images.lizhixu.cn/i/2026/03/12/iciqsq-2.png)

#### 1.2 选择存储位置

根据个人情况选择"当前用户"或"本地计算机"均可：

![选择存储位置](https://img2020.cnblogs.com/blog/2139929/202010/2139929-20201014201928208-1075889500.png)

#### 1.3 选择证书存储区（重要⚠️）

**必须选择"受信任的根证书颁发机构"**，否则仅安装但未信任证书仍会出现 unknown 问题。

![选择证书存储](https://images.lizhixu.cn/i/2026/03/12/icjpn4-2.png)

点击"下一步"完成证书安装。

---

### 第二步：安装并信任 Charles 证书（手机端）

#### 2.1 获取证书下载地址

打开 Charles，依次点击：**Help → SSL Proxying → Install Charles Root Certificate on a Mobile Device or Remote Browser**

![手机证书安装指引](https://images.lizhixu.cn/i/2026/03/12/icl981-2.png)

#### 2.2 手机下载并安装证书

在手机浏览器中访问：[chls.pro/ssl](http://chls.pro/ssl) 下载证书

> **备注**：如果上述地址无法下载，可使用备用地址：
> https://www.charlesproxy.com/assets/legacy-ssl/charles.crt

**iOS 设备**：打开 **设置 → 通用 → 描述文件与设备管理**，安装 Charles 证书

#### 2.3 信任证书（关键步骤⚠️）

![证书信任设置](https://images.lizhixu.cn/i/2026/03/12/icy8n0-2.png)

**iOS 设备**：前往 **设置 → 通用 → 关于本机 → 证书信任设置**，开启对 Charles 证书的完全信任

> **注意**：很多人遗漏这一步，导致 HTTPS 接口仍显示 unknown（红色）

---

### 第三步：配置 SSL Proxy Settings

打开 Charles，依次点击：**Proxy → SSL Proxying Settings**

![SSL 代理设置](https://images.lizhixu.cn/i/2026/03/12/id09i3-2.png)

在 **SSL Proxying** 选项卡中添加规则：

- **Host（主机）**：`*`（允许所有域名）
- **Port（端口）**：`443`（HTTPS 默认端口）

或者直接填写 `*:*` 允许所有域名和端口。

---

### 第四步：配置手机代理

![手机代理配置](https://images.lizhixu.cn/i/2026/03/12/id1esu-2.png)

**iOS 设备**：

1. 打开 **设置 → 无线局域网**
2. 点击已连接的 Wi-Fi 右侧的 **ⓘ** 图标
3. 滚动到底部，选择 **配置代理 → 手动**
4. 填写：
   - **服务器**：电脑的 IP 地址（Charles 中查看）
   - **端口**：`8888`（Charles 默认端口）
5. 点击"存储"

**Android 设备**：操作类似，在 Wi-Fi 高级设置中配置代理。

---

## 常见问题排查

如果完成上述操作仍无法抓包，请检查以下几点：

### ✓ 检查清单

1. **电脑浏览器代理是否关闭**
   确保浏览器未开启代理，否则会影响 Charles 工作

2. **尝试更换端口号**
   如果 8888 端口无法使用，可在 Charles 中修改为其他端口（如 8889）

3. **重新安装证书**
   如果之前可以正常使用，突然出现问题，可删除证书后重新下载安装

4. **确认电脑和手机在同一网络**
   两者必须连接到同一个 Wi-Fi 网络

5. **检查防火墙设置**
   确保防火墙未阻止 Charles 的端口

---

## 验证成功

完成以上所有配置后，在 Charles 中应该能够正常看到 HTTPS 数据包的详细内容，不再显示 unknown。
