---
title: "如何实现 jsonp 及其原理"
slug: "ru-he-shi-xian-jsonp-ji-qi-yuan-li"
description: "JSONP（JSON with Padding）是一种跨域数据交互协议，它的主要用途是在网页中请求来自不同域名下的数据。由于浏览器的同源策略限制，普通的AJAX请求不能直接从一个域名向另一个不同的域名发起请求。但是，HTML中的 标签却没有这个限制，可以加载任意来源的脚本文件，这就为JSONP提供了可能性。 原理 JS…"
date: "2024-09-11T02:35:00.000Z"
published: "2024-09-11T02:36:08.163Z"
updated: "2024-09-11T02:35:00.000Z"
category: "qian-duan"
tags: ["html","javascript","jsonp"]
author: "JacyLi"
views: 128
featured: false
legacyId: 38
---

JSONP（JSON with Padding）是一种跨域数据交互协议，它的主要用途是在网页中请求来自不同域名下的数据。由于浏览器的同源策略限制，普通的AJAX请求不能直接从一个域名向另一个不同的域名发起请求。但是，HTML中的`<script>`标签却没有这个限制，可以加载任意来源的脚本文件，这就为JSONP提供了可能性。

### 原理

JSONP的基本原理是动态创建一个`<script>`标签，并将请求的URL作为该标签的`src`属性。服务器端需要配合客户端的请求，返回一个有效的JavaScript代码，通常是定义了一个函数并以参数的形式传入所请求的数据。数据会被包装成JSON格式，并且作为这个函数的一个参数。

例如，客户端可能会这样请求数据：
```
<script src="http://example.com/data?callback=handleData"></script>
```

然后服务器端响应如下：
```
handleData({"name": "John", "age": 30});
```

这里`handleData`是客户端预先定义好的函数名称，服务器将其作为回调函数名的一部分返回给客户端。当脚本加载后，`handleData`函数就会被调用，并且会把服务器端返回的数据作为参数传递进去。

### 使用

在客户端，你需要做的是：
1. 定义一个回调函数，用来处理服务器返回的数据。
2. 创建一个`<script>`标签，并且设置它的`src`属性为目标服务器提供的URL加上回调函数名作为查询参数。

在服务器端，你需要：
1. 获取到请求中携带的回调函数名。
2. 将数据按照JSON格式序列化。
3. 使用回调函数名包裹序列化后的JSON数据，并且返回给客户端。

### 实现JSONP

下面是一个简单的示例来展示如何在客户端和服务器端实现JSONP。

#### 客户端实现

```javascript
function handleData(data) {
    console.log('Received data:', data);
}

// 动态创建script标签
var script = document.createElement('script');
script.src = 'http://example.com/data?callback=handleData';
document.head.appendChild(script);
```

#### 服务器端实现

假设你使用Node.js和Express框架来搭建服务器端，你可以这样做：

```javascript
const express = require('express');
const app = express();

app.get('/data', function(req, res) {
    const callback = req.query.callback;
    const data = { name: "John", age: 30 };
    const jsonp = `${callback}(${JSON.stringify(data)})`;
    res.type('application/javascript');
    res.send(jsonp);
});

app.listen(3000, function() {
    console.log('Example app listening on port 3000!');
});
```
> 注意：接口 `herder-type` 必须是 `application/javascript` ，否则还是会跨域拦截

在这个例子中，服务器接收到了客户端通过查询字符串发送过来的回调函数名，并且将数据用JSON格式序列化后，包裹在回调函数内返回给客户端。客户端定义了`handleData`函数来处理这些数据。
