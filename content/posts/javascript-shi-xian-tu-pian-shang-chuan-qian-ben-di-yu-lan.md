---
title: "JavaScript 实现图片上传前本地预览"
slug: "javascript-shi-xian-tu-pian-shang-chuan-qian-ben-di-yu-lan"
description: "图片上传前预览，应该算是一个普遍的需求，很多时候可能选中的图片并不是想要的那张，所以需要上传前预览下。 JS（浏览器中）是一门特殊的语言，它没有直接读写磁盘文件的权限，想要操作文件还得配合 标签，而且通过这个标签获得的 File 对象是只读的，同时也无法获取到此文件所在的路径。那么，该如何显示预览呢？ 思路 直接显示路…"
date: "2024-04-09T03:47:00.000Z"
published: "2024-04-09T03:47:42.749Z"
updated: "2024-04-09T03:47:00.000Z"
category: "qian-duan"
tags: ["javascript"]
author: "JacyLi"
views: 37
featured: false
legacyId: 13
---

图片上传前预览，应该算是一个普遍的需求，很多时候可能选中的图片并不是想要的那张，所以需要上传前预览下。

JS（浏览器中）是一门特殊的语言，它没有直接读写磁盘文件的权限，想要操作文件还得配合 `<input type="file"/>` 标签，而且通过这个标签获得的 `File` 对象是只读的，同时也无法获取到此文件所在的路径。那么，该如何显示预览呢？

## 思路

直接显示路径不行，那就利用 [FileReader](https://developer.mozilla.org/zh-CN/docs/Web/API/FileReader) **将图片转化成 [data URL](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Basics_of_HTTP/Data_URLs) 或者说 `Base64`**

## 代码实现

1. 以下示例使用 `Vue`

html 部分示例：

```html
<input type="file" @change="fileChange"/>
<img v-if="imgUrl" :src="imgUrl" alt=""/>
```

script 部分示例：

```vue
fileChange(e) {
    // 选中的文件列表，如果设置了多选，length 可能会大于 1
    const fileList = e.target.files;
    if (fileList.length === 0) {
        this.imgUrl = '';
        return;
    }
    const file = fileList[0];
    // 使用 FileReader 读取文件对象
    const reader = new FileReader();
    // 读取完毕后获取结果
    reader.onload = event => {
        this.imgUrl = event.target.result;
    };
    // 把文件对象作为一个 dataURL 读入
    reader.readAsDataURL(file);
}
```

2. 以下示例使用 `html`

```html
<!DOCTYPE html>
<html>
<body>

<h2>图片上传和预览</h2>

<input type="file" id="imageInput" accept="image/*">
<div>
  <img id="previewImage" style="max-width: 300px;">
</div>

<script>
  // 获取文件上传框和图片预览元素
  const imageInput = document.getElementById('imageInput');
  const previewImage = document.getElementById('previewImage');

  // 监听文件上传框的 change 事件
  imageInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    // 读取文件数据
    reader.onload = (e) => {
      const imageDataUrl = e.target.result;
      previewImage.src = imageDataUrl;
    };

    // 以数据 URL 格式读取文件数据
    reader.readAsDataURL(file);
  });
</script>

</body>
</html>
```
