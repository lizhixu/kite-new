---
title: "不同比例图片居中缩放显示的三种方法"
slug: "bu-tong-bi-li-tu-pian-ju-zhong-suo-fang-xian-shi-de-san-zhong-fang-fa"
description: "效果 方法一 动态给 img 标签 src 属性赋值来达到传入不同比例的图片时始终等比例缩放显示，兼容性最好 HTML代码 CSS代码 方法二 动态设置图片展示区域的背景图 background-image 来达到不同比例图片时始终等比例缩放显示 HTML代码 CSS代码 方法三 直接赋值 img 标签的 src 属性…"
date: "2024-04-17T10:45:00.000Z"
published: "2024-04-17T10:45:21.725Z"
updated: "2024-04-17T10:45:00.000Z"
category: "css"
tags: ["css"]
author: "JacyLi"
views: 55
featured: false
legacyId: 18
cover: "https://images.lizhixu.cn/i/2024/04/17/uexi5z-2.awebp"
---

**效果**

![img](https://images.lizhixu.cn/i/2024/04/17/uexi5z-2.awebp)

## 方法一

> **动态给 img 标签 src 属性赋值来达到传入不同比例的图片时始终等比例缩放显示，兼容性最好**

HTML代码

```html
<div class="img-box">
    <img src="..."/>
</div>
```

CSS代码

```css
.img-box{
    /*限定图片盒子宽高*/
    width:500px;
    height:500px;
}
img{
    width:auto;
    height:auto;
    max-width:100%;
    max-height:100%;
    /*不定宽高的图片居中显示*/
    position: relative;
    top:50%;
    left:50%;
    transform:translate(-50%,-50%)
}
```

## 方法二

> **动态设置图片展示区域的背景图 background-image 来达到不同比例图片时始终等比例缩放显示**

HTML代码

```html
复制代码<div class="img-box"></div>
```
CSS代码

```css
.img-box{
    /*限定宽高*/
    width: 500px;
    height: 500px;
    background-image: url('...');
    /*水平垂直居中*/
    background-repeat: no-repeat;
    background-size: contain;
    background-position: center;
}
```

## 方法三

> **直接赋值 img 标签的 src 属性即可，最简单但低版本兼容性差，现代浏览器基本都支持**

HTML代码

```html
<img src="..."/>
```

CSS代码

```css
img{
    /*限定宽高*/
    width:500px
    height:500px;
    object-fit:contain
}
```

object-fit 这个属性决定了像 img 、 video 等替换元素的内容应该如何使用他的宽度和高度来填充其容器。

参考地址：

- [MDN]( https://developer.mozilla.org/zh-CN/docs/Web/CSS/object-fit "object-fit")

- [Can I Use](https://caniuse.com/?search=%20%20%20%20object-fit%3Acontain "CSS property: object-fit: contain")
