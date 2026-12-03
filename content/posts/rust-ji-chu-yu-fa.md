---
title: "Rust 基础语法"
slug: "rust-ji-chu-yu-fa"
description: "变量和可变性 关键词 let , let mut 隐藏变量 常量 关键词 const 数据类型 Rust编程语言中的数据类型可以分为以下几个主要类别： 标量类型（Scalar Types） - 整数类型（Integer Types） ： - 有符号整数： i8 , i16 , i32 , i64 , i128 ，以及平…"
date: "2024-01-04T05:15:00.000Z"
published: "2024-01-04T05:10:30.094Z"
updated: "2024-01-04T05:15:00.000Z"
category: "rust"
tags: ["Rust语言","编程语言"]
author: "JacyLi"
views: 143
featured: false
legacyId: 11
cover: "https://images.lizhixu.cn/i/2024/01/15/tz3uxp.png"
---

![rust](https://images.lizhixu.cn/i/2024/01/15/tz3uxp.png)

# 变量和可变性

关键词 `let` , `let mut`

隐藏变量

```rust
fn main() {
    let x = 5;
    let x = x + 1;
    {
        let x = x * 2;
        println!("The value of x in the inner scope is: {x}");
    }
    println!("The value of x is: {x}");
}

// The value of x in the inner scope is: 12
// The value of x is: 6
```

常量

关键词 `const`

# 数据类型

Rust编程语言中的数据类型可以分为以下几个主要类别：

## 标量类型（Scalar Types）

- **整数类型（Integer Types）**：
  - 有符号整数：`i8`, `i16`, `i32`, `i64`, `i128`，以及平台相关的 isize，其大小与机器的指针宽度相同。
  - 无符号整数：`u8`, `u16`, `u32`, `u64`, `u128`，以及平台相关的 usize。

- **浮点数类型（Floating-Point Types）**：
  - 单精度浮点数：`f32`
  - 双精度浮点数：`f64`

- **布尔类型（Boolean Type）**：`bool`，只有两个可能的值，`true` 和 `false`。

- **字符类型（Character Type）**：`char`，代表单个Unicode标量值。

## 复合类型（Compound Types）
   - **数组（Arrays）**：固定长度的同类型元素集合，如 `[i32; 5]` 表示一个包含5个i32类型的数组。
   - **元组（Tuples）**：固定数量、不同类型元素的集合，如 `(i32, bool, String)`。

   - **字符串类型（String）**：可变长度的UTF-8编码文本序列，不同于固定长度的字节数组。

## 自定义复合类型（Custom Compound Types）

### 结构体

在 Rust 编程语言中，结构体（Structures）是一种用户自定义的数据类型，用于将多个相关的值组合在一起。结构体允许你创建和管理复杂的数据结构，并且可以定义它们自己的方法。

**结构体的定义：**

```rust
struct StructName {
    field1: Type1,
    field2: Type2,
    // 更多字段...
}

// 示例：
struct Person {
    name: String,
    age: u32,
    address: String,
}
```
在这个例子中，`Person` 是一个结构体，它有三个字段：`name`、`age` 和 `address`，分别对应字符串类型（String）、无符号32位整数类型（u32）和另一个字符串类型。

**创建结构体实例：**
```rust
fn main() {
    let mut person = Person {
        name: String::from("Alice"),
        age: 30,
        address: String::from("Wonderland"),
    };

    // 更新字段值
    person.age = 31;
    
    println!("Name: {}", person.name);
    println!("Age: {}", person.age);
    println!("Address: {}", person.address);
}
```

**结构体方法：**
在 Rust 编程语言中，结构体（struct）可以拥有关联的函数，这些函数被称为结构体方法。结构体方法允许你定义操作结构体实例的行为，通常包括获取和修改结构体内部状态。

以下是一个结构体 `Person` 及其相关方法的示例：

```rust
struct Person {
    name: String,
    age: u32,
}

impl Person {
    // 构造函数
    fn new(name: String, age: u32) -> Self {
        Self { name, age }
    }

    // 获取姓名的方法
    fn get_name(&self) -> &str {
        &self.name
    }

    // 设置年龄的方法
    fn set_age(&mut self, new_age: u32) {
        self.age = new_age;
    }

    // 展示个人信息的方法
    fn introduce(&self) {
        println!("Hello, my name is {} and I am {} years old.", self.get_name(), self.age);
    }
}

fn main() {
    let mut person = Person::new(String::from("Alice"), 30);

    // 使用方法
    person.set_age(31);
    person.introduce(); // 输出 "Hello, my name is Alice and I am 31 years old."
}
```

在这个例子中：
- `new` 是一个构造函数，用于创建新的 `Person` 实例。
- `get_name` 和 `set_age` 分别是获取和设置结构体字段的方法。
- `introduce` 方法展示了如何组合使用结构体内的数据来实现更复杂的逻辑。

结构体方法的签名中，`&self` 表示方法接收对调用它的结构体实例的一个不可变引用，而 `&mut self` 则表示接收一个可变引用，允许方法修改结构体的内容。

### 枚举

在 Rust 编程语言中，枚举（Enums）是一种定义一组可能值的数据类型。枚举允许你以一种类型安全的方式来表示和处理一组离散的、相关的值。

**基本枚举定义：**
```rust
enum Color {
    Red,
    Green,
    Blue,
}
```
在这个例子中，`Color` 是一个枚举类型，它有三个成员（variant）：`Red`、`Green` 和 `Blue`。这些成员没有关联任何数据。

**带数据的枚举（枚举变体带有元组结构体）：**

```rust
enum Direction {
    Up(isize, isize),
    Down(isize, isize),
    Left(isize, isize),
    Right(isize, isize),
}
```
这里的 `Direction` 枚举每个变体都包含一对整数，代表不同方向上的偏移量。

**匿名结构体（使用字段名）：**

```rust
enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(Color),
}
```
`Message` 枚举中的 `Move` 变体包含两个字段（x 和 y），并且它们都有自己的名称和类型；`Write` 变体则包含一个字符串值；`ChangeColor` 变体接受一个 `Color` 类型的参数。

**枚举方法：**
枚举也可以拥有与之相关联的方法，通过 `impl` 关键字来实现：

```rust
impl Color {
    fn is_dark(&self) -> bool {
        match self {
            Color::Red => false,
            Color::Green => true,
            Color::Blue => true,
        }
    }
}

fn main() {
    let color = Color::Blue;
    println!("Is dark: {}", color.is_dark()); // 输出 "Is dark: true"
}
```

通过枚举，Rust 程序员可以创建更加灵活且具有表达力的数据类型，并利用模式匹配等特性进行高效的错误处理、状态管理以及其他复杂的逻辑操作。

## 引用和智能指针类型

   - 引用（References）：`&T` 和 `&mut T` 分别表示不可变引用和可变引用。
   - 智能指针：如 `Box<T>`、`Rc<T>`、`Arc<T>` 等，用于在堆上分配内存并管理所有权和生命周期。

## 函数和闭包类型
   - 函数指针：`fn()` 类型的变量可以存储指向函数的引用。
   - 闭包（Closures）：匿名函数，可以捕获其周围环境的状态。

## 其他类型

   - 类型别名（Type Aliases）：通过 `type` 关键字定义的新名称来引用已存在的类型。
   - 空类型（Unit Type）：`()`，表示没有有意义值的数据类型，通常用于不返回任何内容的函数。

Rust 的类型系统设计着重于安全性、性能和编译时的错误检查。此外，它还引入了所有权（Ownership）和生命周期（Lifetime）的概念，以确保内存安全。

# 函数

在Rust编程语言中，函数（functions）是程序的基本组成单元，用于封装可重用的代码逻辑。以下是Rust中函数的一些基本特点和使用方法：

## 定义函数

```rust
fn function_name(param1: Type1, param2: Type2) -> ReturnType {
    // 函数体
    code_block;
    return_value; // 可选，如果需要显式返回值
}
```

例如，一个简单的加法函数：
```rust
fn add_numbers(a: i32, b: i32) -> i32 {
    a + b
}
```
在这个例子中，`add_numbers`函数接受两个i32类型的参数a和b，并返回它们相加的结果，类型为i32。

## 调用函数

```rust
let result = add_numbers(3, 4);
println!("The sum is: {}", result); // 输出 "The sum is: 7"
```

## 函数特性
- **无参数函数**：函数可以不带参数。
- **无返回值函数**：如果函数没有返回值，其返回类型应设为`()`，称为单位类型或者空元组。
- **默认参数值**：Rust不直接支持函数参数的默认值，但可以通过重载函数或使用Option类型实现类似效果。
- **尾递归优化**：Rust支持尾递归优化，使得递归函数能够更有效地运行。
- **匿名函数（闭包）**：Rust支持创建匿名函数，也被称为闭包，它们可以在表达式的位置被定义并立即使用。
- **泛型函数**：通过使用泛型参数，函数可以处理多种不同类型的输入和输出。
- **生命周期注解**：当函数涉及引用时，可能需要添加生命周期注解以确保引用安全规则得到遵守。

**示例：**

```rust
// 无参数、无返回值函数
fn print_hello() {
    println!("Hello!");
}

// 匿名函数（闭包）
let add_one_closure = |x: i32| x + 1;

// 泛型函数
fn identity<T>(value: T) -> T {
    value
}
```

# 控制流

Rust 中的控制流主要包括：

## 条件语句
  - `if`：根据条件执行代码块。
  ```rust
  if condition {
      // 条件为真时执行这里
  }
  ```
  - `if-else`：提供两个分支，分别对应条件真假时执行。
  ```rust
  if condition {
      // 真时执行
  } else {
      // 假时执行
  }
  ```

## 循环结构
  - `loop`：无限循环，通过 `break` 结束。
  ```rust
  loop {
      // 一直执行，直到 break
  }
  ```
  - `while`：当给定条件为真时持续循环。
  ```rust
  while condition {
      // 条件满足时执行
  }
  ```
  - `for`：迭代集合元素。
  ```rust
  for element in collection {
      // 对每个元素执行
  }
  ```

##  匹配表达式（match）

  - 根据值匹配多个模式并执行相应的代码块。
  ```rust
  match value {
      pattern1 => code_block1,
      pattern2 => code_block2,
      _ => default_code_block, // 默认情况
  }
  ```

## if let

在Rust中，`if let` 是一种特殊的语法结构，用于在匹配成功时执行一段代码，否则就跳过它。它是 `match` 语句的一种更简洁的替代方案，特别适用于只需要处理一种匹配情况而其他情况都被忽略的场景。

`if let` 的基本语法如下：

```rust
if let pattern = expression {  
    // 代码块在 pattern 与 expression 匹配成功时执行  
} else {  
    // 可选的 else 代码块，在 pattern 与 expression 匹配失败时执行  
}
```

这里，`pattern` 是一个模式，`expression` 是一个表达式。如果 `expression` 的值与 `pattern` 匹配，那么 `if let` 后的代码块会被执行。如果匹配失败，且提供了 `else` 代码块，那么 `else` 代码块会被执行。

下面是一个简单的例子，展示了如何使用 `if let` 来处理一个 `Option<i32>` 类型的值：

```rust
fn main() {  
    let num: Option<i32> = Some(42);  
  
    if let Some(n) = num {  
        println!("The number is: {}", n);  
    } else {  
        println!("No number present");  
    }  
}
```

在这个例子中，`num` 是一个 `Option<i32>` 类型的值，它包含一个 `i32` 类型的值或者没有值（`None`）。`if let` 语句尝试将 `num` 与 `Some(n)` 模式匹配。如果匹配成功，它会将 `n` 绑定到 `42`，并执行 `println!("The number is: {}", n);`。如果 `num` 是 `None`，那么匹配会失败，并执行 `else` 代码块中的 `println!("No number present");`。

使用 `if let` 可以让代码更加简洁和易读，特别是当你只需要处理一种匹配情况时。如果你需要处理多种匹配情况，那么使用完整的 `match` 语句可能更合适。

# 包管理

## 包（crate）

在Rust编程语言中，crate是一个重要的概念，代表了一个二进制项或库。它是Rust代码编译的基本单元，可以包含模块（module）和函数（function）等。每个Rust程序至少包含一个crate，也就是根crate，它负责协调整个程序的构建。

Rust中有两种类型的crate：

1. **库crate**（Library crate）：这种crate会被其他程序或库用作依赖。它们通常包含可以在多个项目中重用的功能，并且不含有 `main` 函数。库crate可以发布到包管理器（如crates.io）上，供其他人使用。
2. **二进制crate**（Binary crate）：这种crate是一个可执行的程序，包含一个`main`函数作为程序的入口点。它们通常不会被其他项目直接引用，而是作为独立的程序运行。

每个crate都有一个与之关联的 `Cargo.toml` 文件，这是一个TOML（Tom's Obvious, Minimal Language）格式的配置文件，用于描述crate的元数据，如名称、版本、作者、依赖项等。Cargo是Rust的官方构建工具和包管理器，它使用 `Cargo.toml` 文件来管理构建过程、解析依赖关系、下载和编译第三方库等。

例如，一个简单的 `Cargo.toml` 文件可能如下所示：

```toml
[package]  
name = "hello_world"  
version = "0.1.0"  
authors = ["Your Name <you@example.com>"]  
edition = "2018"  
  
# See more keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html  
  
[dependencies]  
# List your crate's dependencies and specify their versions.  
# For example:  
# rand = "0.8"
```

在Rust项目中，你可以使用 `cargo new` 命令来创建一个新的crate，该命令会自动生成一个包含基本结构的目录和 `Cargo.toml` 文件。然后，你可以在这个crate中添加你的Rust代码，并使用 `cargo build` 、 `cargo run` 等Cargo命令来编译和运行你的程序。

## 模块（Modules）

在 Rust 中，模块（Modules）是组织和管理代码的重要组成部分。以下是关于 Rust 模块系统的详细说明：

1. **定义模块**：
   使用 `mod` 关键字可以创建一个新的模块。例如，在 `src/lib.rs` 或 `src/main.rs` 文件中，你可以这样定义一个名为 `foo` 的模块：

   ```rust
   // 在 lib.rs 或 main.rs 文件中
   mod foo; 
   
   // 然后在单独的文件中实现模块内容
   // 创建一个名为 foo.rs 的文件，并添加以下内容：
   pub struct Bar {
       value: i32,
   }
   
   impl Bar {
       pub fn new(value: i32) -> Self {
           Self { value }
       }
   }
   ```

2. **作用域与可见性**：
   
   - 模块为其中定义的项（如函数、结构体、枚举等）提供了作用域。
   - 默认情况下，模块内部定义的任何项目对其他模块都是不可见的，除非显式地使用 `pub` 关键字进行公开。
   
3. **嵌套模块**：
   Rust 支持嵌套模块，这使得代码组织更加灵活且层次分明。例如：

   ```rust
   mod foo {
       pub mod bar {
           pub struct Baz;
       }
   }
   ```

4. **路径（Path）与命名空间**：
   - 通过模块路径可以访问模块内的项目。如要从外部访问上面定义的 `Baz` 结构体，需要使用如下路径：`crate::foo::bar::Baz`。
   - 这种层级化的模块系统创建了一个类似命名空间的效果，允许在同一程序内多次使用相同的标识符而不会冲突。

5. **导入与导出**：
   - 导入其他模块的项到当前作用域，使用 `use` 关键字：
     ```rust
     use crate::foo::bar::Baz;
     
     fn main() {
         let baz = Baz; // 直接使用导入的名称
     }
     ```
   - 可以使用通配符 `*` 导入整个模块的内容：`use crate::foo::bar::*;`
   - 默认导入（Prelude）：Rust 提供了预设的一组导入，当导入 `std` 模块时会自动引入这些内容。

6. **别名导入**：
   使用 `as` 关键字为导入的项提供别名：
   
   ```rust
   use crate::foo::bar::Baz as MyBaz;
   ```

通过模块系统，Rust 开发者能够构建大型软件项目，保持代码整洁并提高可读性和可维护性，同时利用其严格的作用域和可见性规则来确保类型安全和资源的有效管理。

# 重要概念

## 所有权

Rust 的所有权（Ownership）是其内存安全模型的核心部分，它是一种在编译时确保内存安全和资源管理的有效机制。通俗地讲：

**所有权概念：**
在 Rust 中，每个值都有一个且只有一个所有者。这个所有者通常是某个变量或者数据结构。当这个所有者（即变量）离开其作用域时，其所拥有的值（占用的内存）就会被自动释放，避免了内存泄漏。

**三条基本规则：**
1. **单一所有权原则**：任何时候，值只能有一个所有者。
2. **转移所有权**：当你将一个值赋给另一个变量时，所有权从原所有者转移到新所有者，原所有者不再拥有该值，也就无法再访问。
3. **作用域结束时自动清理**：当所有者（变量）超出其作用域时，Rust 编译器会确保所拥有的值（内存）被正确地销毁或回收。

**借用（Borrowing）与引用：**

- 为了能够同时访问同一个值而不转移所有权，Rust 提供了两种类型的引用：不可变引用 `&T` 和可变引用 `&mut T`。
- 不可变引用允许查看但不修改原值，多个不可变引用可以同时存在。
- 可变引用允许修改原值，同一时间只能存在一个可变引用或任意数量的不可变引用。

通过这些规则，Rust 避免了数据竞争、空指针异常等常见的内存错误，并且不需要像 C++ 或 C 那样手动进行内存分配和释放，也不像 Java、Python 等语言那样使用垃圾回收机制，从而实现了运行时无额外开销的安全内存管理。

### 引用与借用

在 Rust 编程语言中，引用（References）和借用（Borrowing）是其所有权系统中的核心概念，它们用于安全地访问数据而无需转移所有权。

**引用（References）：**
- 引用是对值的非拥有、可读或可写指针。它允许你在不移动值的情况下使用该值。
  - 不可变引用：`&T` 类型的引用只能用来读取 T 类型的数据，不能修改。
    ```rust
    let s = String::from("hello");
    let ref_to_s: &str = &s;
    ```
  - 可变引用：`&mut T` 类型的引用可以用来读取和修改 T 类型的数据，同一时间一个变量只能有一个可变引用。
    ```rust
    let mut x = 5;
    let mut_ref_to_x: &mut i32 = &mut x;
    *mut_ref_to_x = 10; // 通过解引用来修改
    ```

**借用（Borrowing）：**

- 当你将一个变量作为引用传递给函数或其他作用域时，这个过程称为“借用”。
- 引用必须始终有效，这意味着：
  - 如果借用的是不可变引用，则在引用存在的期间，原始数据不能被改变或者移除。
  - 如果借用的是可变引用，则在该引用存在期间，其他任何对原始数据的引用（包括不可变和可变）都不能同时存在。

```rust
fn print_length(s: &String) {
    println!("The length of the string is: {}", s.len());
}

let my_string = String::from("Rust programming");
print_length(&my_string); // 这里就是借用 `my_string` 到函数 `print_length`
```

Rust 的编译器会确保这些规则在编译期就被遵守，从而避免运行时出现悬垂引用（dangling references）和其他内存错误。通过严格的借用检查，Rust 能够提供一种静态保证内存安全的方法。

### 切片（Slice）

在 Rust 中，切片（Slice）是对数组或 Vec（动态数组）的一部分的引用。它并不拥有数据，而是指向内存中的一段连续区域，并且不包含长度信息，所以通常会与一个长度一起使用。

创建和使用切片的基本操作：

1. **从数组创建切片**：
   
   ```rust
   let array = [1, 2, 3, 4, 5];
   // 创建一个从索引0开始、长度为3的切片
   let slice: &[i32] = &array[0..3];
   ```
   
2. **从 Vec 创建切片**：
   ```rust
   let vec = vec![6, 7, 8, 9, 10];
   // 创建一个从索引1开始、到末尾的切片
   let slice: &[i32] = &vec[1..];
   ```

3. **切片的语法**：
   - `&array[start..end]` 或 `&vec[start..end]` 表示从 start 索引（包含）到 end 索引（不包含）的切片。
   - 可以省略 start 或 end 来表示从开始到指定位置或者从指定位置到结束的所有元素。

4. **方法和属性**：
   
   - 切片具有 `.len()` 方法来获取其长度。
   - 可以通过 `[index]` 访问切片中的元素，但不会进行边界检查。
   - 使用 `get(index)` 方法可以安全地访问元素，返回的是 `Option<&T>`，当索引越界时返回 `None`。

例如：

```rust
let slice = &[1, 2, 3];
assert_eq!(slice.len(), 3);
if let Some(value) = slice.get(1) {
    println!("The second element is {}", value);
}
```

通过切片，Rust 提供了一种高效而灵活的方式来处理连续的数据集合，同时保持了对原始数据的安全访问。
