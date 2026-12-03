---
title: "Go 语言快速入门"
slug: "go-yu-yan-kuai-su-ru-men"
description: "1. Go 语言介绍 1.1 什么是 Go 语言 Go（又称 Golang）是由 Google 的 Robert Griesemer、Rob Pike 和 Ken Thompson 开发的一种 静态强类型、编译型、并发型 编程语言。Go 语言于 2007 年 9 月开始设计，2009 年 11 月正式开源，基于 Inf…"
date: "2025-06-25T05:14:00.000Z"
published: "2025-06-25T05:42:29.853Z"
updated: "2025-06-25T05:14:00.000Z"
category: "go"
tags: ["Go","编程语言"]
author: "JacyLi"
views: 36
featured: false
legacyId: 47
cover: "https://images.lizhixu.cn/i/2025/06/25/mchvaz-2.webp"
---

## 1. Go 语言介绍

![BrandImg](https://images.lizhixu.cn/i/2025/06/25/mchvaz-2.webp)

### 1.1 什么是 Go 语言

Go（又称 Golang）是由 Google 的 Robert Griesemer、Rob Pike 和 Ken Thompson 开发的一种**静态强类型、编译型、并发型**编程语言。Go 语言于 2007 年 9 月开始设计，2009 年 11 月正式开源，基于 Inferno 操作系统开发。其主要特点包括：

- **语法简洁**：与 C 语言语法相近，易于学习。
- **内存安全**：内置垃圾回收（GC）机制。
- **并发支持**：基于 CSP（Communicating Sequential Processes）模型，支持高效并发计算。
- **跨平台编译**：支持简单的交叉编译，仅需调整环境变量。

### 1.2 Go 与 Golang

- **Go** 是语言的正式名称。
- **Golang** 是 Go 语言官网域名（[http://golang.org](http://golang.org)）的简称，常用于社区交流。
- 特点总结：
  - 自带垃圾回收（GC）。
  - 静态编译，编译后生成可直接运行的二进制文件。
  - 简洁设计，无继承、多态、类等复杂概念。
  - 提供丰富的标准库和详细的开发文档。
  - 语法层支持并发，通过 `channel` 实现同步并发。
  - 简洁语法提升开发效率，增强代码可读性和可维护性。
  - 支持简单交叉编译。

## 2. 安装 Go 语言环境

### 2.1 下载与安装

从官方下载页面获取 Go 安装包：[https://go.dev/dl/](https://go.dev/dl/)

#### Linux 安装步骤
1. 下载二进制包，例如：`go1.15.2.linux-amd64.tar.gz`。
2. 解压至 `/usr/local` 目录：
   ```bash
   tar -C /usr/local -zxvf go1.15.2.linux-amd64.tar.gz
   ```
3. 添加 Go 的 `bin` 目录到 `PATH` 环境变量：
   ```bash
   export PATH=$PATH:/usr/local/go/bin
   ```
4. 验证安装：
   ```bash
   go version
   ```

#### Windows 安装
- 下载 `.msi` 安装包，双击运行即可完成安装。
- 安装后，Go 的 `bin` 目录会自动添加到系统环境变量。

### 2.2 测试安装

创建一个简单的 Go 程序 `hello.go`：
```go
package main
import "fmt"

func main() {
    var name string = "go"
    fmt.Println("hello world ", name)
}
```
运行程序：
```bash
go run hello.go
```
预期输出：
```
hello world go
```

## 3. Go 工作目录与关键字

### 3.1 工作目录结构

Go 项目的典型目录结构如下：
```
go
├── bin        # 编译生成的可执行文件
├── pkg        # 编译生成的包文件
└── src        # 源代码目录
    └── github.com  # 按项目名或域名组织
```
- 所有 Go 源文件以 `.go` 结尾。
- `src` 目录下通常按域名或项目名组织代码。

### 3.2 关键字

Go 语言的关键字如下：
```
break    case      chan     const    continue
default  defer     else     fallthrough  for
func     go        goto     if       import
interface map       package  range    return
select   struct    switch   type     var
```

## 4. Go 语言基本组成

### 4.1 包声明
每个 Go 文件需在首行声明所属包：
```go
package main
```
- `main` 包表示可独立执行的程序，包含 `main` 函数。
- 非 `main` 包通常用于定义库。

### 4.2 引入包
使用 `import` 关键字引入外部包：
```go
import "fmt"
```
- `fmt` 包提供格式化输入/输出功能。

### 4.3 函数
`main` 函数是程序的入口：
```go
func main() {
    fmt.Println("hello world! go and golang")
}
```
- 如果存在 `init` 函数，会在 `main` 函数之前执行。

### 4.4 变量
变量使用 `var` 关键字声明，需指定类型：
```go
var name string = "go"
```

## 5. Go 基础数据类型

参考文档：[Go 数据类型详解](https://www.cnblogs.com/itbsl/p/9854681.html)

### 5.1 常见数据类型

| 类型       | 描述                                                                 |
|------------|----------------------------------------------------------------------|
| uint       | 32 位或 64 位无符号整数                                             |
| uint8      | 无符号 8 位整数 (0 到 255)                                          |
| uint16     | 无符号 16 位整数 (0 到 65535)                                       |
| uint32     | 无符号 32 位整数 (0 到 4294967295)                                  |
| uint64     | 无符号 64 位整数 (0 到 18446744073709551615)                        |
| int        | 32 位或 64 位有符号整数                                             |
| int8       | 有符号 8 位整数 (-128 到 127)                                       |
| int16      | 有符号 16 位整数 (-32768 到 32767)                                  |
| int32      | 有符号 32 位整数 (-2147483648 到 2147483647)                        |
| int64      | 有符号 64 位整数 (-9223372036854775808 到 9223372036854775807)      |
| byte       | `uint8` 的别名，通常用于存储字符                                     |
| rune       | `int32` 的别名，表示 Unicode 码点                                   |
| uintptr    | 无符号整数，用于存储指针地址                                         |
| float32    | IEEE-754 32 位浮点数                                                |
| float64    | IEEE-754 64 位浮点数                                                |
| complex64  | 32 位实部和虚部的复数                                               |
| complex128 | 64 位实部和虚部的复数                                               |

#### 5.1.1 整型
- **有符号**：`int`, `int8`, `int16`, `int32`, `int64`
- **无符号**：`uint`, `uint8`, `uint16`, `uint32`, `uint64`, `byte`
- 选择原则：根据需求选择占用空间最小的类型以优化性能。
- 使用 `fmt.Printf("%T", var_name)` 查看变量类型，`unsafe.Sizeof(var_name)` 查看占用字节。

#### 5.1.2 浮点型
- **类型**：`float32` 和 `float64`。
- **特点**：
  - 浮点数由符号位、指数位和尾数位组成，存储时可能丢失精度。
  - 默认使用 `float64`，精度高于 `float32`。
  - 支持科学计数法（如 `5.1234e2` 表示 `512.34`）。
- 示例：
  ```go
  package main
  import "fmt"
  
  func main() {
      var num1 float32 = -123.0000901
      var num2 float64 = -123.0000901
      fmt.Println("num1 =", num1, "num2 =", num2)
  }
  ```
  输出：
  ```
  num1 = -123.00009 num2 = -123.0000901
  ```

#### 5.1.3 字符与字符串
##### 字符
- Go 无专用字符类型，使用 `byte`（存储 ASCII 字符）或 `rune`（存储 Unicode 字符）。
- 字符使用单引号 `''` 包裹，字符串使用双引号 `""`。
- 字符本质是整数，表示 UTF-8 编码的码值。
- 示例：
  ```go
  var c1 byte = 'a'
  var c2 byte = '0'
  fmt.Println(c1, "--", c2) // 输出：97 -- 48
  fmt.Printf("c1 = %c, c2 = %c", c1, c2) // 输出：c1 = a, c2 = 0
  ```

##### 字符串
- 字符串是由字节序列组成的，采用 UTF-8 编码。
- 字符串不可变，赋值后无法修改。
- 表示形式：
  - 双引号 `""`：识别转义字符（如 `\n`）。
  - 反引号 `` ` ``：原样输出，不解析转义字符。
- 拼接：使用 `+` 或多行拼接：
  ```go
  var str = "hello " + "world"
  str += "!"
  // 多行拼接
  str := "hello" +
      " world!"
  ```

### 5.2 类型转换
- Go 不支持隐式类型转换，所有转换需显式声明。
- 格式：`valueOfTypeB = typeB(valueOfTypeA)`
- 示例：
  ```go
  var a int = 100
  var b int8 = int8(a)
  ```
- **字符串与整数转换**：
  - `int` 转 `string`：
    ```go
    var a int = 100
    b := fmt.Sprintf("%d", a) // 方法 1
    c := strconv.Itoa(a) // 方法 2
    d := strconv.FormatInt(int64(a), 10) // 方法 3（最高效）
    ```
  - `string` 转 `int`：
    ```go
    var a string = "100"
    b, _ := strconv.Atoi(a) // 转 int
    c, _ := strconv.ParseInt(a, 10, 64) // 转 int64
    ```
- **Parse 系列函数**：用于将字符串转换为指定类型（如 `ParseBool`, `ParseFloat`, `ParseInt`, `ParseUint`）。
- **Format 系列函数**：将指定类型格式化为字符串。
- **Append 系列函数**：将类型转换为字符串后追加到切片。

## 6. Go 语言声明与作用域

### 6.1 作用域
- 函数内部声明：局部变量，类似 `private`。
- 函数外部声明：包内可见，类似 `protected`。
- 函数外部且首字母大写：跨包可见，类似 `public`。

### 6.2 声明方式
Go 支持以下声明方式：
- `var`：变量声明。
- `const`：常量声明。
- `type`：类型声明。
- `func`：函数声明。

#### 变量
```go
var a int = 0
var c = 0 // 自动推导类型
b := 0 // 短声明，仅限函数内部
// 批量声明
var (
    v_a int = 201
    v_b int = 202
)
```

#### 常量
```go
const GNAME = "sixstar"
const (
    a = 1
    b = 2
)
```
- 使用 `iota` 简化枚举定义：
  ```go
  const (
      a = iota // 0
      b        // 1
      c        // 2
  )
  ```

#### 函数
- 支持多返回值、不定参数、命名返回参数、匿名函数和闭包。
- 示例：
  ```go
  func test(x, y int, s string) (int, string) {
      n := x + y
      return n, s
  }
  ```

#### 结构体
```go
type go_class struct {
    class_name  string
    class_stage int
}
```

## 7. `init` 与 `main` 函数

### 7.1 `main` 函数
- Go 程序的入口，位于 `main` 包中。
- 语法：
  ```go
  func main() {
      // 程序入口
  }
  ```

### 7.2 `init` 函数
- 用于包初始化，自动在 `main` 函数前执行。
- 特点：
  - 每个包/文件可有多个 `init` 函数。
  - 同一文件中 `init` 函数按定义顺序执行。
  - 不同包的 `init` 函数按导入依赖顺序执行。
- 示例：
  ```go
  var name string
  func init() {
      name = "shineyork"
  }
  func main() {
      fmt.Println(name) // 输出：shineyork
  }
  ```

## 8. `import` 与 `package` 的使用

### 8.1 `package` 定义
- 包名通常与目录名一致，存放在 `$GOPATH/src` 下。
- 示例：
  ```
  $GOPATH/src/foo/bar/baz
  ```
  - 包名为 `baz`，导入路径为 `foo/bar/baz`。

### 8.2 `import` 导入
- 普通导入：
  ```go
  import (
      "shineyork/01/util"
      "shineyork/01/util/sms"
  )
  ```
- 别名导入（解决包名冲突）：
  ```go
  import (
      utilSms "shineyork/01/util/sms"
      "shineyork/sms"
  )
  ```

## 9. 下划线 `_` 的使用

### 9.1 在包导入中
- 使用 `import _ "package"` 只执行包的 `init` 函数，不引用包内其他内容。
- 示例：
  ```go
  import _ "database/sql"
  ```

### 9.2 在代码中
- 下划线用于忽略变量，优化编译。
- 示例：
  ```go
  a, _ := compare(1) // 忽略 error 返回值
  ```

## 10. Go 常用命令

| 命令            | 功能描述                                                                 |
|-----------------|--------------------------------------------------------------------------|
| `go env`        | 打印 Go 环境信息。                                                      |
| `go run`        | 编译并运行 Go 源文件。                                                  |
| `go get`        | 下载并安装指定的代码包及其依赖。                                        |
| `go build`      | 编译源文件及其依赖包。                                                  |
| `go install`    | 编译并安装代码包及其依赖。                                              |
| `go clean`      | 删除编译生成的文件和目录。                                              |
| `go doc`        | 查看指定程序实体的文档。                                                |
| `go test`       | 执行 Go 程序的测试。                                                    |
| `go list`       | 列出指定代码包的信息。                                                  |
| `go fix`        | 将旧版本代码修正为新版本。                                              |
| `go vet`        | 检查 Go 源代码中的静态错误。                                            |
| `go tool pprof` | 交互式访问性能概要文件。                                                |
