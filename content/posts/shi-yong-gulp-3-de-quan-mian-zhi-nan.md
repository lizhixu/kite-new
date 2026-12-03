---
title: "使用Gulp 3的全面指南"
slug: "shi-yong-gulp-3-de-quan-mian-zhi-nan"
description: "Gulp是一个基于Node.js的前端构建工具，可以自动化很多重复的任务，比如代码压缩、编译预处理器（如Sass、Less）、实时重载浏览器等。Gulp 3是其一个常用版本，尽管Gulp 5已经发布，但很多项目依旧使用Gulp 3，而我也建议使用Gulp 3，毕竟Gulp是一个时代的产物，有很多插件都已经停止更新，新版本没必要折腾，Gulp 3现有成熟方案拿来直接用就行。本指南将从安装、核心API和实战三个方面详细介绍Gulp 3的使用。"
date: "2024-06-13T03:03:00.000Z"
published: "2024-06-13T03:37:40.104Z"
updated: "2024-06-13T03:03:00.000Z"
category: "qian-duan"
tags: ["javascript","环境配置","css"]
author: "JacyLi"
views: 134
featured: false
legacyId: 22
---

## 一、安装

### 1. 安装Node.js和npm
Gulp是基于Node.js的，因此需要先安装Node.js。安装Node.js会同时安装npm（Node Package Manager），这是Node.js的包管理工具。

> node版本10

### 2. 全局安装Gulp
在命令行中运行以下命令，将Gulp安装到全局环境中：

```bash
npm install -g gulp
```

### 3. 在项目中安装Gulp
在你的项目目录中，运行以下命令安装Gulp到项目依赖中：

```bash
npm install -D gulp
```

### 4. 创建gulpfile.js
在项目的根目录创建一个名为`gulpfile.js`的文件，这是Gulp的配置文件，用来定义任务。

```js
const gulp = require('gulp');

// 一个简单的示例任务
gulp.task('hello', function() {
  console.log('Hello Gulp!');
});
```

运行以下命令来执行这个任务：

```bash
gulp hello
```

你会在控制台中看到输出`Hello Gulp!`。

## 二、核心API

Gulp 3的核心API包括以下几个主要部分：

### 1. gulp.task()
定义一个任务。第一个参数是任务名，第二个参数是一个函数，该函数定义了任务的具体操作。

```js
gulp.task('task-name', function() {
  // 任务代码
});
```

### 2. gulp.src()
指定需要处理的文件源。

```js
gulp.src('src/*.js')
```

### 3. gulp.dest()
指定处理后的文件输出的目的地。

```js
gulp.src('src/*.js')
  .pipe(gulp.dest('dist'));
```

### 4. gulp.watch()
监听文件的变化，当文件发生变化时，执行相应的任务。

```js
gulp.watch('src/*.js', ['task-name']);
```

### 5. gulp.pipe()
连接多个任务操作，将一个任务的输出作为下一个任务的输入。

```js
gulp.src('src/*.js')
  .pipe(task1())
  .pipe(task2())
  .pipe(gulp.dest('dist'));
```

### 6. gulp.start()

手动启动一个或多个任务。一般用于脚本或其他任务管理逻辑中。

```js
gulp.start('task-name');
```

## 三、实战

下面是一个实际项目中常见的Gulp配置示例，包括代码压缩、编译、Proxy、自动刷新浏览器等功能。

### 1. 安装插件
首先，需要安装一些常用的Gulp插件：

```shell
npm install -D gulp gulp-connect opn gulp-watch gulp-clean gulp-less gulp-clean-css gulp-imagemin gulp-cache gulp-notify gulp-uglify gulp-file-include gulp-htmlmin gulp-babel gulp-replace gulp-style-inject gulp-preprocess http-proxy-middleware
```

### 2. 构建 package.json

不再一一介绍每个包，可以通过字意判断，后面也有相关介绍

```json
{
  "name": "gulp-cli",
  "version": "1.0.0",
  "description": "gulp cli",
  "main": "n",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "cross-env NODE_ENV=development gulp dev",
    "product": "cross-env NODE_ENV=development gulp product",
    "build": "cross-env NODE_ENV=production gulp build"
  },
  "author": "",
  "license": "ISC",
  "devDependencies": {
    "@babel/core": "^7.24.6",
    "@babel/preset-env": "^7.24.6",
    "@babel/runtime": "^7.24.6",
    "core-js": "^3.37.1",
    "cross-env": "^7.0.3",
    "gulp": "^3.9.1",
    "gulp-babel": "^8.0.0",
    "gulp-cache": "^1.0.2",
    "gulp-clean": "^0.4.0",
    "gulp-clean-css": "^3.10.0",
    "gulp-concat": "^2.6.1",
    "gulp-connect": "^5.7.0",
    "gulp-file-include": "^2.0.1",
    "gulp-html": "^0.5.0",
    "gulp-htmlmin": "^5.0.1",
    "gulp-imagemin": "^4.1.0",
    "gulp-less": "^4.0.1",
    "gulp-notify": "^3.2.0",
    "gulp-preprocess": "^3.0.0",
    "gulp-replace": "^1.1.3",
    "gulp-style-inject": "^1.0.0",
    "gulp-uglify": "^3.0.1",
    "gulp-watch": "^5.0.1",
    "http-proxy-middleware": "^1.0.0",
    "opn": "^6.0.0",
    "through2": "^4.0.2"
  }
}
```

### 3. 创建Gulp任务

在`gulpfile.js`中定义任务(详细配置见代码)：

```js
const gulp = require('gulp'),
    connect = require('gulp-connect'),//创建开发服务器
    opn = require('opn'),//启动服务自动打开浏览器
    watch = require('gulp-watch'),//监听文件
    clean = require('gulp-clean'),//清空编译目录
    less = require('gulp-less'),//less编译
    cleanCSS = require('gulp-clean-css'),//压缩css
    imagemin = require('gulp-imagemin'),//压缩图片
    cache = require('gulp-cache'), //解决缓存的图片不在加载
    notify = require("gulp-notify"),//提示信息
    uglify = require('gulp-uglify'),//压缩js
    fileinclude = require('gulp-file-include'), // 模板文件嵌入
    htmlmin = require('gulp-htmlmin'),//html压缩
    babel = require('gulp-babel'),//es6转es5
    replace = require('gulp-replace'),//替换
    styleInject = require("gulp-style-inject"),//注入css
    preprocess = require('gulp-preprocess');//预处理文件

const paths = {
    images: 'src/assets/images/**/*.{jpg,jpeg,png,svg,gif}',
    html: 'src/**/*.html',
    js: 'src/**/*.js',
    css: 'src/assets/css/**/*.css',
    less: 'src/assets/css/**/*.less',
    dist: 'dist',
    build: 'build',
};
const build_path = process.env.NODE_ENV === 'development' ? paths.build : paths.dist;//避免打包和开发时的冲突

const port = 2222;
const {createProxyMiddleware} = require('http-proxy-middleware');
//代理请求
const proxyMiddleware = createProxyMiddleware('/api', {
    target: 'http://10.36.0.73:33200/', // Replace with your API server
    changeOrigin: true,
    pathRewrite: {
        ['/api/']: '',
    },
    onProxyReq: (proxyReq, req, res) => {
        proxyReq.setHeader('Cookie', 'JSESSIONID=04EQE9K5TL0WQOYUAHV4ODZ4W3FTE20R');
    }
});
//开发服务器
gulp.task('webserver', function () {
    connect.server({
        port: port,
        root: 'dist/',
        livereload: true,
        middleware: function (connect, opt) {
            return [
                proxyMiddleware // Use the proxy middleware
            ];
        }
    });
});

// 定义自动打开浏览器任务
gulp.task('open', function () {
    opn('http://localhost:2222/pages/index/index.html');
});

//编译less
gulp.task('less', function () {
    return gulp.src('src/assets/css/**/*.less')
        .pipe(less())
        .pipe(gulp.dest(build_path + '/css'))
        .pipe(connect.reload())
});
//编译css
gulp.task('css', function () {
    return gulp.src(paths.css)
        .pipe(gulp.dest(build_path + '/assets/css'))
        .pipe(connect.reload())
});
//编译image
gulp.task('image', function () {
    return gulp.src(paths.images)
        .pipe(gulp.dest(build_path + '/assets/images'))
        .pipe(connect.reload())
});

//编译js
gulp.task('js', function () {
    return gulp.src(paths.js)
        .pipe(replace('@/', '../../'))
        .pipe(preprocess({
            context: {
                // 此处可接受来自调用命令的 NODE_ENV 参数，默认为 development 开发测试环境
                NODE_ENV: process.env.NODE_ENV || 'development',
            },
        }))
        .pipe(gulp.dest(build_path))
        .pipe(connect.reload())
});
// 启动监视
gulp.task('watch', function () {
    watch(paths.html, function () {
        gulp.start(['fileinclude']);
    });
    watch(paths.less, function () {
        gulp.start(['less']);
    });
    watch(paths.css, function () {
        gulp.start(['css']);
    });
    watch(paths.js, function () {
        gulp.start(['js']);
    });
    watch(paths.images, function () {
        gulp.start(['image']);
    });
});

//配置任务流
function swallowError(error) {
    // If you want details of the error in the console
    console.error(error.toString())
    notify.onError({
        title: 'Gulp',
        subtitle: 'Failure!',
        message: 'Error: <%= error.message %>',
        sound: 'Beep'
    })(error);
    this.emit('end')
}

//文件内嵌
gulp.task('fileinclude', function () {
    gulp.src(['src/pages/**/*.html', '!src/componet/*.html'])
        .pipe(fileinclude({
            prefix: '@@',
            basepath: '@file'
        }))
        .pipe(replace('@/', '../../'))
        .pipe(styleInject())
        .on('error', swallowError)
        .pipe(htmlmin({
            collapseWhitespace: true,
            removeComments: true,
            removeCommentsFromCDATA: true
        }))
        .pipe(gulp.dest(build_path + '/pages'))
        .pipe(connect.reload())
});

//编译css
gulp.task('fonts', function () {
    return gulp.src('src/assets/fonts/*.*')
        .pipe(gulp.dest(build_path + '/assets/fonts'))
        .pipe(connect.reload())
});
// 清空dist
gulp.task('clean', function () {
    return gulp.src(build_path + '/')
        .pipe(clean());
});
gulp.task('dev', function () {
    gulp.start(['webserver', 'open', 'js', 'image', 'css', 'fonts',
        'less', 'watch',
        'fileinclude']);
});
//***********************************************************************
// gulp product 压缩css/js/图片等文件，进行减少文件大小，但也会大大减弱文件可读性
//编译压缩less
gulp.task('less_min', function () {
    return gulp.src(paths.less)
        .pipe(less())
        .pipe(cleanCSS())
        .pipe(gulp.dest(build_path + '/css'))
        .pipe(connect.reload())

});

//编译压缩image
gulp.task('image_min', function () {
    return gulp.src(paths.images)
        .pipe(cache(imagemin({
            optimizationLevel: 5, //类型：Number  默认：3  取值范围：0-7（优化等级）
            progressive: true, //类型：Boolean 默认：false 无损压缩jpg图片
            interlaced: true, //类型：Boolean 默认：false 隔行扫描gif进行渲染
            multipass: true //类型：Boolean 默认：false 多次优化svg直到完全优化
        })))
        .on('error', swallowError)
        .pipe(gulp.dest(build_path + '/assets/images'))
        .pipe(connect.reload())
});
//编译压缩js
gulp.task('js_min', function () {
    return gulp.src(paths.js)
        .pipe(replace('@/', '../../'))
        .pipe(preprocess({
            context: {
                // 此处可接受来自调用命令的 NODE_ENV 参数，默认为 development 开发测试环境
                NODE_ENV: process.env.NODE_ENV || 'development',
            },
        }))
        .pipe(babel({
            presets: [
                ['@babel/preset-env']
            ]
        }))
        .pipe(uglify())
        .pipe(gulp.dest(build_path + '/'))
        .pipe(connect.reload())
});
//编译压缩css
gulp.task('css_min', function () {
    return gulp.src(paths.css)
        .pipe(cleanCSS())
        .pipe(gulp.dest(build_path + '/assets/css'))
        .pipe(connect.reload())
});
// 启动监视
gulp.task('watch_min', function () {
    watch(paths.html, function () {
        gulp.start(['fileinclude']);
    });
    watch(paths.less, function () {
        gulp.start(['less_min']);
    });
    watch(paths.css, function () {
        gulp.start(['css_min']);
    });
    watch(paths.js, function () {
        gulp.start(['js_min']);
    });
    watch(paths.images, function () {
        gulp.start(['image_min']);
    });
});
gulp.task('product', ['clean'], function () {//压缩了css/js/图片
    gulp.start(['webserver', 'open', 'fileinclude', 'image', 'less_min', 'css_min', 'fonts',
        'js_min', 'watch_min']);
});
gulp.task('build', ['clean'], function () {//压缩了css/js/图片
    gulp.start(['fileinclude', 'image_min', 'less_min', 'css_min', 'fonts',
        'js_min', 'watch_min']);
});
```

### 4. 运行Gulp任务
在项目根目录下运行以下命令，启动Gulp任务：

```shell
npm run dev //启动开发服务器，代码不会编译
npm run product //启动开发服务器，代码会编译，速度偏慢
npm run build //编译代码
```

## 总结

Gulp 3是一个强大的前端自动化构建工具，通过安装和配置相关插件，可以轻松实现代码压缩、预处理器编译、文件监听等功能。虽然Gulp 5已经发布并带来了更强大的功能，但Gulp 3依然在许多项目中被广泛使用。希望通过本指南，你能快速上手Gulp 3，提高开发效率。
