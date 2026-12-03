---
title: "Navicat 无限试用脚本"
slug: "navicat-wu-xian-shi-yong-jiao-ben"
description: "说明 - 本脚本为网络收集而来，免费使用，只供个人学习使用，使用需严格遵守开源许可协议。严禁用于商业用途，禁止进行任何盈利活动。对一切非法使用所产生的后果，概不负责！ - 脚本不会破解程序，仅仅是删除了Navicat试用期相关的文件数据，以达到无限试用的目的，因此大家最好在官网下载Navicat才最安全，且后续升级方便…"
date: "2024-10-19T16:20:00.000Z"
published: "2024-10-20T16:19:54.556Z"
updated: "2024-10-19T16:20:00.000Z"
category: "mysql"
tags: ["MySQL","Navicat","工具"]
author: "JacyLi"
views: 56
featured: false
legacyId: 41
---

## 说明

- 本脚本为网络收集而来，免费使用，只供个人学习使用，使用需严格遵守开源许可协议。严禁用于商业用途，禁止进行任何盈利活动。对一切非法使用所产生的后果，概不负责！

- 脚本不会破解程序，仅仅是删除了Navicat试用期相关的文件数据，以达到无限试用的目的，因此大家最好在[官网](http://www.navicat.com.cn/download/navicat-premium)下载Navicat才最安全，且后续升级方便

## 脚本内容

无限试用脚本

```shell
@echo off
set dn=Info
set dn2=ShellFolder
set rp=HKEY_CURRENT_USER\Software\Classes\CLSID
:: reg delete HKEY_CURRENT_USER\Software\PremiumSoft\NavicatPremium\Registration14XCS /f  %针对<strong><font color="#FF0000">navicat</font></strong>15%
reg delete HKEY_CURRENT_USER\Software\PremiumSoft\NavicatPremium\Registration17XCS /f
reg delete HKEY_CURRENT_USER\Software\PremiumSoft\NavicatPremium\Update /f
echo finding.....
for /f "tokens=*" %%a in ('reg query "%rp%"') do (
 echo %%a
for /f "tokens=*" %%l in ('reg query "%%a" /f "%dn%" /s /e ^|findstr /i "%dn%"') do (
  echo deleteing: %%a
  reg delete %%a /f
)
for /f "tokens=*" %%l in ('reg query "%%a" /f "%dn2%" /s /e ^|findstr /i "%dn2%"') do (
  echo deleteing: %%a
  reg delete %%a /f
)
)
echo re trial done!
  
pause
exit
```

[参考地址：https://linux.do/t/topic/170061/32](https://linux.do/t/topic/170061/32)

[下载地址：https://b.mtw.so/6px18H](http://b.mtw.so/6px18H)
